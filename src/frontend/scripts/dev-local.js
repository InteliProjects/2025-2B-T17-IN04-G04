#!/usr/bin/env node

const { spawn } = require('node:child_process');

// Força modo local/mock sem depender de AWS.
process.env.MOCK_MODE = process.env.MOCK_MODE ?? 'true';
process.env.NEXT_PUBLIC_APP_MODE = process.env.NEXT_PUBLIC_APP_MODE ?? 'local';
process.env.NEXT_PUBLIC_MOCK_MODE = process.env.NEXT_PUBLIC_MOCK_MODE ?? process.env.MOCK_MODE;

const child = spawn('npx', ['next', 'dev'], {
  stdio: 'inherit',
  env: process.env,
  shell: process.platform === 'win32',
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
