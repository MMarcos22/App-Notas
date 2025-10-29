#!/usr/bin/env node

const { spawn } = require('child_process');

const env = {
  ...process.env,
  NODE_OPTIONS: '--experimental-sqlite',
};

const useShell = process.platform === 'win32';
const command = 'npx';
const args = ['nuxi', 'dev'];

const subprocess = spawn(command, args, {
  env,
  stdio: 'inherit',
  shell: useShell,
});

subprocess.on('exit', (code, signal) => {
  if (typeof code === 'number') {
    process.exit(code);
  }
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(0);
  }
});
