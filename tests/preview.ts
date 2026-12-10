import {execSync} from 'node:child_process';
import {preview} from 'vite';
import type {FullConfig} from '@playwright/test';

// Den Server im Testprozess halten, damit unter Windows keine Shell mit offenem Port zurückbleibt.
export default async function setup(config: FullConfig) {
  execSync('npm run build', {stdio: 'inherit'});
  const url = new URL(config.projects[0].use.baseURL!);
  const server = await preview({preview: {host: url.hostname, port: Number(url.port), strictPort: true}});
  return async () => { await server.close(); };
}
