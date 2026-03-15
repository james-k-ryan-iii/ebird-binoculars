#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { arch, platform } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const binariesDir = join(__dirname, "..", "binaries");

function getBinaryPath() {
  const ext = platform() === "win32" ? ".exe" : "";
  const binaryName = `ebird-mcp-${platform()}-${arch()}${ext}`;
  const binaryPath = join(binariesDir, binaryName);

  if (!existsSync(binaryPath)) {
    throw new Error(
      `No prebuilt binary found for ${platform()}-${arch()}.\n` +
      `Expected: ${binaryPath}\n\n` +
      `Supported platforms: darwin-arm64, darwin-x64, linux-arm64, linux-x64, windows-x64`
    );
  }

  return binaryPath;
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
