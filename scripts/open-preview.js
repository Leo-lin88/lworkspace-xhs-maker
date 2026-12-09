#!/usr/bin/env node
'use strict';

const { spawn } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const input = process.argv[2];
if (!input) {
  console.error('Usage: npm run preview -- <story.html>');
  process.exit(2);
}

const target = pathToFileURL(path.resolve(input)).href;
const commands = {
  darwin: ['open', [target]],
  win32: ['cmd.exe', ['/d', '/s', '/c', 'start', '""', target]],
  linux: ['xdg-open', [target]],
};
const [command, args] = commands[process.platform] || commands.linux;
const child = spawn(command, args, { stdio: 'ignore', detached: true, windowsHide: true });
child.once('error', error => {
  console.error(`Unable to open preview with ${command}: ${error.message}`);
  process.exitCode = 1;
});
child.unref();
