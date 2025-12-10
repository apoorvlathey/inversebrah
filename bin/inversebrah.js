#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

// Get the directory where this script is located
const scriptDir = __dirname;
// Get the parent directory (package root)
const packageRoot = path.resolve(scriptDir, "..");
// Path to ascii.md file
const asciiFilePath = path.join(packageRoot, "ascii.md");

try {
  // Read and display the ASCII art
  const asciiArt = fs.readFileSync(asciiFilePath, "utf8");
  console.log(asciiArt);
} catch (error) {
  console.error("Error reading ascii.md file:", error.message);
  process.exit(1);
}
