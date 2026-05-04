/**
 * Junta scripts/about-raw-*.txt (saída com prefixos `  N|` do Read) e grava
 * src/about/about.md sem esses prefixos. UTF-8 LF.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outPath = path.join(root, 'src', 'about', 'about.md');

const parts = ['about-raw-1.txt', 'about-raw-2.txt', 'about-raw-3.txt'].map((f) =>
  fs.readFileSync(path.join(__dirname, f), 'utf8')
);

const raw = parts.join('\n');
const lines = raw.split(/\r?\n/);
const stripped = lines.map((l) => l.replace(/^\s*\d+\|/, '')).join('\n');
const normalized = stripped.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

fs.writeFileSync(outPath, normalized, 'utf8');

const slides = [...normalized.matchAll(/^Slide(\d+)[:.]\s*$/gm)];
console.log('Wrote', outPath, 'bytes', Buffer.byteLength(normalized, 'utf8'), 'slides', slides.length);
