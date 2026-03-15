#!/usr/bin/env node

import { execSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const mcpRoot = join(__dirname, "..");
const packagesRoot = join(mcpRoot, "..");
const entryPoint = join(mcpRoot, "src", "main.ts");

const targets = [
  { bunTarget: "bun-darwin-arm64", package: "mcp-darwin-arm64", binary: "ebird-mcp" },
  { bunTarget: "bun-darwin-x64", package: "mcp-darwin-x64", binary: "ebird-mcp" },
  { bunTarget: "bun-linux-arm64", package: "mcp-linux-arm64", binary: "ebird-mcp" },
  { bunTarget: "bun-linux-x64", package: "mcp-linux-x64", binary: "ebird-mcp" },
  { bunTarget: "bun-windows-x64", package: "mcp-windows-x64", binary: "ebird-mcp.exe" },
];

for (const { bunTarget, package: pkg, binary } of targets) {
  const outDir = join(packagesRoot, pkg, "bin");
  const outFile = join(outDir, binary);

  mkdirSync(outDir, { recursive: true });

  console.log(`Building ${bunTarget}...`);
  try {
    execSync(
      `bun build --compile --target=${bunTarget} --outfile=${outFile} ${entryPoint}`,
      { stdio: "inherit" }
    );
    console.log(`  -> ${outFile}`);
  } catch (e) {
    console.error(`Failed to build ${bunTarget}: ${e.message}`);
    process.exit(1);
  }
}

console.log("\nAll platform binaries built successfully.");
