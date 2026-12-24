// Checks that this computer can run the course. Prints PASS or FAIL.
import { execSync } from 'node:child_process';

const run = (command) => execSync(command, { stdio: 'pipe' });

const checks = [
  [
    'Node is 20.19 or later',
    'Install the LTS version from https://nodejs.org',
    () => {
      const [major, minor] = process.versions.node.split('.').map(Number);
      if (major < 20 || (major === 20 && minor < 19)) throw new Error(`found ${process.versions.node}`);
    },
  ],
  ['Git is installed', 'Install Git from https://git-scm.com', () => run('git --version')],
  [
    'Claude Code is installed',
    'Install it from https://claude.com/claude-code',
    () => run('claude --version'),
  ],
  ['The packages are installed', 'Run: npm install', () => run('npx --no-install tsc --version')],
  ['The types are correct', 'Run: npm run typecheck', () => run('npm run typecheck')],
  ['SQLite and the unit tests work', 'Run: npm install, then npm test', () => run('npm test')],
  [
    'The test browser works',
    'Run: npx playwright install chromium',
    () => run('npx --no-install playwright pdf about:blank node_modules/.verify-setup.pdf'),
  ],
];

let failed = false;
for (const [name, fix, check] of checks) {
  try {
    check();
    console.log(`ok    ${name}`);
  } catch (error) {
    failed = true;
    console.log(
      `FAIL  ${name}\n      ${
        String(error.stderr || error.message)
          .trim()
          .split('\n')[0]
      }\n      ${fix}`,
    );
  }
}

console.log(failed ? '\nFAIL: correct the points above and run this again.' : '\nPASS: you are ready.');
process.exitCode = failed ? 1 : 0;
