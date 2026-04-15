// Ensure WEB_CONCURRENCY is set based on available CPUs (at least 1), then run `vite preview`
const { spawn } = require('child_process');
const os = require('os');

const cpus = os.cpus() ? os.cpus().length : 1;
const concurrency = Math.max(1, cpus);

process.env.WEB_CONCURRENCY = process.env.WEB_CONCURRENCY || String(concurrency);

// Forward args to vite preview (e.g., --port)
const args = ['vite', 'preview', ...process.argv.slice(2)];

console.log('WEB_CONCURRENCY=', process.env.WEB_CONCURRENCY);

const child = spawn('npx', args, { stdio: 'inherit', env: process.env });

child.on('exit', (code) => process.exit(code));
child.on('error', (err) => {
  console.error('Failed to start vite preview:', err);
  process.exit(1);
});
