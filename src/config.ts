import { secrets } from 'bun';

const APPLICATION_NAME = 'com.ebird.binoculars;';
const KEY_NAME = 'ebird.api.key';

const ENVIRONMENT_VAR = 'EBIRD_API_KEY';

export const getApiKey = async () => {
  const apiKey =
    (await secrets.get({
      service: APPLICATION_NAME,
      name: KEY_NAME,
    })) || process.env[ENVIRONMENT_VAR];

  if (!apiKey) {
    throw new Error(
      'Could not find eBird API key! Either provide the key via `EBIRD_API_KEY` or run `binocs auth` to configure local authentication'
    );
  }

  return apiKey;
};

export const setApiKey = async (apiKey: string) => {
  await secrets.set({
    service: APPLICATION_NAME,
    name: KEY_NAME,
    value: apiKey,
  });
};
