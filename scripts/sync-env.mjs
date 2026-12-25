import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const targetEnv = path.join(ROOT, '.env');
const sourceEnv = process.env.EVC_SHARED_ENV_SOURCE
  ? path.resolve(process.env.EVC_SHARED_ENV_SOURCE)
  : path.resolve(ROOT, '..', 'EVC Cloud', '.env');

if (!fs.existsSync(sourceEnv)) {
  console.error(`Shared .env source not found at: ${sourceEnv}`);
  console.error('Set EVC_SHARED_ENV_SOURCE=/path/to/shared/.env to sync from another location.');
  process.exit(1);
}

fs.copyFileSync(sourceEnv, targetEnv);
console.log(`Synced shared EVC .env into ${targetEnv}`);
