#!/usr/bin/env node
'use strict';

const { exec } = require('node:child_process');
const path = require('node:path');

const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/open-preview.js <story.html>');
  process.exit(2);
}

const absolute = path.resolve(input);
let command;
if (process.platform === 'darwin') command = `open ${JSON.stringify(`file://${absolute}`)}`;
else if (process.platform === 'win32') command = `start ${JSON.stringify(`file://${absolute}`)}`;
else command = `xdg-open ${JSON.stringify(`file://${absolute}`)}`;

exec(command, error => {
  if (error) {
    console.error(`Unable to open preview: ${error.message}`);
    process.exit(1);
  }
});
