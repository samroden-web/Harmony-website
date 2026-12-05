// Runs every check in order and stops at the first failure.
import { execSync } from 'node:child_process';
const CHECKS = ['check:data', 'check', 'check:layout', 'check:mobile', 'check:fit', 'check:nav', 'check:final'];
for (const c of CHECKS) {
  try {
    execSync(`npm run -s ${c}`, { stdio: 'inherit' });
  } catch {
    console.error(`\nStopped: ${c} failed. Nothing has been deployed.`);
    process.exit(1);
  }
}
console.log('\nAll checks passed.');
