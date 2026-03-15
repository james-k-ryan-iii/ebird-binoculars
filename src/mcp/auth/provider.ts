import crypto from 'node:crypto';

import type { Response } from 'express';
import type {
  OAuthClientInformationFull,
  OAuthTokenRevocationRequest,
  OAuthTokens,
} from '@modelcontextprotocol/sdk/shared/auth.js';
import type { OAuthRegisteredClientsStore } from '@modelcontextprotocol/sdk/server/auth/clients.js';
import type {
  AuthorizationParams,
  OAuthServerProvider,
} from '@modelcontextprotocol/sdk/server/auth/provider.js';
import type { AuthInfo } from '@modelcontextprotocol/sdk/server/auth/types.js';

const TOKEN_EXPIRY_SECONDS = 3600;

interface PendingAuthorization {
  client: OAuthClientInformationFull;
  params: AuthorizationParams;
  code: string;
  expiresAt: number;
}

interface StoredToken {
  token: string;
  clientId: string;
  scopes: string[];
  expiresAt: number;
  refreshToken?: string;
}

export interface ClientCredentials {
  clientId: string;
  clientSecret: string;
  redirectUris?: string[];
}

/**
 * In-memory OAuth provider implementing the authorization code flow with PKCE.
 * Uses pre-configured client credentials (no dynamic client registration).
 */
export class InMemoryOAuthProvider implements OAuthServerProvider {
  private clients = new Map<string, OAuthClientInformationFull>();
  private pendingAuthorizations = new Map<string, PendingAuthorization>();
  private accessTokens = new Map<string, StoredToken>();
  private refreshTokens = new Map<string, StoredToken>();

  constructor(clients: ClientCredentials[]) {
    for (const { clientId, clientSecret, redirectUris } of clients) {
      this.clients.set(clientId, {
        client_id: clientId,
        client_secret: clientSecret,
        client_id_issued_at: Math.floor(Date.now() / 1000),
        // The SDK's authorize handler uses Array.includes() with a string,
        // so redirect_uris must be stored as strings despite the URL[] type.
        redirect_uris: (redirectUris ?? ['http://localhost']) as unknown as URL[],
      });
    }
  }

  addRedirectUri(clientId: string, uri: string): void {
    const client = this.clients.get(clientId);
    if (client && !(client.redirect_uris as unknown as string[]).includes(uri)) {
      (client.redirect_uris as unknown as string[]).push(uri);
    }
  }

  hasRedirectUri(clientId: string, uri: string): boolean {
    const client = this.clients.get(clientId);
    return client
      ? (client.redirect_uris as unknown as string[]).includes(uri)
      : false;
  }

  get clientsStore(): OAuthRegisteredClientsStore {
    return {
      getClient: (clientId: string) => this.clients.get(clientId),
      registerClient: (client: OAuthClientInformationFull) => {
        this.clients.set(client.client_id, client);
        return client;
      },
    };
  }

  async authorize(
    client: OAuthClientInformationFull,
    params: AuthorizationParams,
    res: Response
  ): Promise<void> {
    const code = crypto.randomBytes(32).toString('hex');

    this.pendingAuthorizations.set(code, {
      client,
      params,
      code,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    // Auto-approve: redirect back with the authorization code immediately.
    // For a production server, you'd show a consent page here.
    const redirectUrl = new URL(params.redirectUri);
    redirectUrl.searchParams.set('code', code);
    if (params.state) {
      redirectUrl.searchParams.set('state', params.state);
    }

    res.redirect(redirectUrl.toString());
  }

  async challengeForAuthorizationCode(
    _client: OAuthClientInformationFull,
    authorizationCode: string
  ): Promise<string> {
    const pending = this.pendingAuthorizations.get(authorizationCode);
    if (!pending || pending.expiresAt < Date.now()) {
      throw new Error('Invalid or expired authorization code');
    }
    return pending.params.codeChallenge;
  }

  async exchangeAuthorizationCode(
    client: OAuthClientInformationFull,
    authorizationCode: string
  ): Promise<OAuthTokens> {
    const pending = this.pendingAuthorizations.get(authorizationCode);
    if (!pending || pending.expiresAt < Date.now()) {
      throw new Error('Invalid or expired authorization code');
    }

    this.pendingAuthorizations.delete(authorizationCode);

    const accessToken = crypto.randomBytes(32).toString('hex');
    const refreshToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = Math.floor(Date.now() / 1000) + TOKEN_EXPIRY_SECONDS;

    const storedToken: StoredToken = {
      token: accessToken,
      clientId: client.client_id,
      scopes: pending.params.scopes ?? [],
      expiresAt,
      refreshToken,
    };

    this.accessTokens.set(accessToken, storedToken);
    this.refreshTokens.set(refreshToken, storedToken);

    return {
      access_token: accessToken,
      token_type: 'Bearer',
      expires_in: TOKEN_EXPIRY_SECONDS,
      refresh_token: refreshToken,
    };
  }

  async exchangeRefreshToken(
    client: OAuthClientInformationFull,
    refreshToken: string,
    scopes?: string[]
  ): Promise<OAuthTokens> {
    const stored = this.refreshTokens.get(refreshToken);
    if (!stored || stored.clientId !== client.client_id) {
      throw new Error('Invalid refresh token');
    }

    // Revoke old tokens
    this.accessTokens.delete(stored.token);
    this.refreshTokens.delete(refreshToken);

    // Issue new tokens
    const newAccessToken = crypto.randomBytes(32).toString('hex');
    const newRefreshToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = Math.floor(Date.now() / 1000) + TOKEN_EXPIRY_SECONDS;

    const newStored: StoredToken = {
      token: newAccessToken,
      clientId: client.client_id,
      scopes: scopes ?? stored.scopes,
      expiresAt,
      refreshToken: newRefreshToken,
    };

    this.accessTokens.set(newAccessToken, newStored);
    this.refreshTokens.set(newRefreshToken, newStored);

    return {
      access_token: newAccessToken,
      token_type: 'Bearer',
      expires_in: TOKEN_EXPIRY_SECONDS,
      refresh_token: newRefreshToken,
    };
  }

  async verifyAccessToken(token: string): Promise<AuthInfo> {
    const stored = this.accessTokens.get(token);
    if (!stored) {
      throw new Error('Invalid access token');
    }

    return {
      token: stored.token,
      clientId: stored.clientId,
      scopes: stored.scopes,
      expiresAt: stored.expiresAt,
    };
  }

  async revokeToken(
    client: OAuthClientInformationFull,
    request: OAuthTokenRevocationRequest
  ): Promise<void> {
    const { token } = request;

    const accessStored = this.accessTokens.get(token);
    if (accessStored && accessStored.clientId === client.client_id) {
      this.accessTokens.delete(token);
      if (accessStored.refreshToken) {
        this.refreshTokens.delete(accessStored.refreshToken);
      }
      return;
    }

    const refreshStored = this.refreshTokens.get(token);
    if (refreshStored && refreshStored.clientId === client.client_id) {
      this.refreshTokens.delete(token);
      this.accessTokens.delete(refreshStored.token);
    }
  }
}
