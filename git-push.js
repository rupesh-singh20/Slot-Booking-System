const { execSync } = require('child_process');
const path = require('path');

const gitPath = '"C:\\Program Files\\Git\\cmd\\git.exe"';
const repoUrl = 'https://github.com/rupesh-singh20/Slot-Booking-System.git';

function run(cmd) {
  const fullCmd = `${gitPath} ${cmd}`;
  console.log(`> ${fullCmd}`);
  try {
    const out = execSync(fullCmd, { cwd: __dirname, encoding: 'utf8', stdio: 'inherit' });
  } catch (err) {
    console.error(`Error executing ${cmd}:`, err.message);
  }
}

run('init');
run('add .');
run('commit -m "Initial commit: Complete KineticAge MERN Slot Booking Application"');
run('branch -M main');
run('remote remove origin').catch ? null : null; // ignore error if origin doesn't exist
run(`remote add origin ${repoUrl}`);
run('push -u origin main');
