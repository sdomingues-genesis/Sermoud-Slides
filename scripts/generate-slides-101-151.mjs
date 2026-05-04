/**
 * Gera Slide101.jsx … Slide151.jsx no estilo de Slide100.jsx a partir de src/about/about.md
 * Execução: node scripts/generate-slides-101-151.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const mdPath = path.join(root, 'src', 'about', 'about.md');
const slidesDir = path.join(root, 'src', 'slides');

const md = fs.readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');
const blocks = md.split(/\n---\n/);

/** @type {Map<number, string[]>} */
const byNum = new Map();

for (const block of blocks) {
  const trimmed = block.trim();
  const m = trimmed.match(/^Slide(\d+):\s*\n([\s\S]*)$/);
  if (!m) continue;
  const num = parseInt(m[1], 10);
  if (num < 101 || num > 151) continue;
  const raw = m[2].replace(/\r\n/g, '\n');
  const lines = raw
    .split('\n')
    .map((l) => l.trimEnd())
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length === 0) continue;
  byNum.set(num, lines);
}

/** Capítulos só com título — mesmo layout que Slide2.jsx */
const CHAPTER_SLIDE_STYLE = {
  111: 'Target',
  122: 'Zap',
  135: 'Users',
};

function chapterIntroSlide(num, title) {
  const Icon = CHAPTER_SLIDE_STYLE[num];
  return `import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import FadeIn from '../styles/animations/FadeIn';
import { ${Icon} } from 'lucide-react';

const Slide${num} = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="flex-1 flex flex-col items-center justify-center overflow-y-auto py-4 md:py-0">
        <FadeIn duration={800} className="w-full max-w-5xl px-4 flex flex-col items-center gap-8">
          <${Icon} size={80} className="text-blue-500 mb-2 animate-pulse" />
          <TitleHeader title={${JSON.stringify(title)}} hasBg={false} className="scale-110" />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide${num};
`;
}

function slideComponent(num, lines) {
  const title = lines[0];
  const body = lines.slice(1);

  if (body.length === 0 && CHAPTER_SLIDE_STYLE[num]) {
    return chapterIntroSlide(num, title);
  }

  const titleJson = JSON.stringify(title);

  const bodyPs =
    body.length > 0
      ? body
          .map(
            (line) => `            <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed">
              {${JSON.stringify(line)}}
            </p>`
          )
          .join('\n')
      : '';

  const innerContent =
    body.length > 0
      ? `          <BigBox className="p-6 md:p-10 space-y-3 md:space-y-4">
${bodyPs}
          </BigBox>`
      : `          <BigBox className="p-8 md:p-12 flex flex-col items-center justify-center gap-6 border-blue-500/15 bg-white/[0.03]">
            <div className="h-1 w-20 md:w-28 rounded-full bg-blue-500/35" aria-hidden />
          </BigBox>`;

  return `import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';

const Slide${num} = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={${titleJson}} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
${innerContent}
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide${num};
`;
}

for (let n = 101; n <= 151; n++) {
  const lines = byNum.get(n);
  if (!lines) {
    console.warn('Missing content for Slide', n);
    continue;
  }
  const filePath = path.join(slidesDir, `Slide${n}.jsx`);
  fs.writeFileSync(filePath, slideComponent(n, lines), 'utf8');
  console.log('Wrote', path.relative(root, filePath));
}
