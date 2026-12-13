import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const commit = process.env.GITHUB_SHA ?? 'local';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('src', 'dist', { recursive: true });

const buildInfo = { name: pkg.name, version: pkg.version, commit };
writeFileSync('dist/build-info.json', JSON.stringify(buildInfo, null, 2) + '\n');

console.log(`Artefacto generado en dist/ -> ${pkg.name} v${pkg.version} (commit ${commit})`);
