// 将 monaco-editor 从 node_modules 复制到 public 目录，作为静态资源提供
import { cp, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, '..', 'node_modules', 'monaco-editor', 'min', 'vs');
const dest = join(__dirname, '..', 'public', 'monaco-editor', 'min', 'vs');

if (!existsSync(src)) {
  console.error('monaco-editor not found in node_modules, skipping copy');
  process.exit(0);
}

if (existsSync(dest)) {
  // 已存在则跳过（避免每次 dev/build 都复制 13MB）
  console.log('monaco-editor already copied, skipping');
  process.exit(0);
}

console.log(`Copying monaco-editor to public/...`);
await mkdir(dirname(dest), { recursive: true });
await cp(src, dest, { recursive: true });
console.log('Done: monaco-editor copied to public/');
