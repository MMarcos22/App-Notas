#!/usr/bin/env node
const fs = require('fs');
const path = process.argv[2];
if (!path) {
  console.error('Usage: node scripts/check-size.cjs <image>');
  process.exit(1);
}
const file = fs.readFileSync(path);
if (file.slice(12, 16).toString() !== 'IHDR') {
  console.error('Not a PNG with IHDR chunk');
  process.exit(2);
}
const width = file.readUInt32BE(16);
const height = file.readUInt32BE(20);
console.log(`${width}x${height}`);
