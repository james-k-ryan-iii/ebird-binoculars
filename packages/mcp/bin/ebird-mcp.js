#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { arch, platform } from "node:os";
import { join } from "node:path";

const PLATFORMS = {
  darwin: {
    arm64: "@ebird-binoculars/mcp-darwin-arm64",
    x64: "@ebird-binoculars/mcp-darwin-x64",
  },
  linux: {
    arm64: "@ebird-binoculars/mcp-linux-arm64",
    x64: "@ebird-binoculars/mcp-linux-x64",
  },
  win32: {
    x64: "@ebird-binoculars/mcp-windows-x64",
  },
};

function getBinaryPath() {
  const platformPackages = PLATFORMS[platform()];
  if (!platformPackages) {
    throw new Error(`Unsupported platform: ${platform()}`);
  }

  const packageName = platformPackages[arch()];
  if (!packageName) {
    throw new Error(`Unsupported architecture: ${platform()}-${arch()}`);
  }

  const require = createRequire(import.meta.url);
  const binaryName = platform() === "win32" ? "ebird-mcp.exe" : "ebird-mcp";

  try {
    const packageDir = join(require.resolve(`${packageName}/package.json`), "..");
    const binaryPath = join(packageDir, "bin", binaryName);

    if (!existsSync(binaryPath)) {
      throw new Error(`Binary not found at ${binaryPath}`);
    }

    return binaryPath;
  } catch (e) {
    throw new Error(
      `Could not find the ebird-mcp binary for ${platform()}-${arch()}. ` +
      `Make sure ${packageName} is installed.\n\n` +
      `Try reinstalling: npm install -g @ebird-binoculars/mcp\n\n` +
      `Original error: ${e.message}`
    );
  }
}

try {
  execFileSync(getBinaryPath(), process.argv.slice(2), {
    stdio: "inherit",
  });
} catch (e) {
  if (e.status !== undefined) {
    process.exit(e.status);
  }
  console.error(e.message);
  process.exit(1);
}
