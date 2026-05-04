/**
 * Gera um intervalo de Slide{N}.jsx a partir de src/about/about.md
 * Uso: node scripts/generate-slide-range.mjs 49 100
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const aboutPath = path.join(root, 'src', 'about', 'about.md');
const slidesDir = path.join(root, 'src', 'slides');

const SECTION_ICONS = [
  'ShoppingCart',
  'MessageSquare',
  'TrendingUp',
  'Brain',
  'Users',
  'HeartHandshake',
  'Zap',
  'Target',
  'Award',
  'PlayCircle',
  'Flag',
];

function parseAbout(md) {
  const normalized = md.replace(/\r\n/g, '\n');
  const re = /^Slide(\d+)[:.]\s*$/gm;
  const hits = [];
  let m;
  while ((m = re.exec(normalized)) !== null) {
    hits.push({
      num: parseInt(m[1], 10),
      index: m.index,
      headerEnd: m.index + m[0].length,
    });
  }
  const slides = [];
  for (let i = 0; i < hits.length; i++) {
    const { num, headerEnd } = hits[i];
    const chunkStart = normalized[headerEnd] === '\n' ? headerEnd + 1 : headerEnd;
    const chunkEnd = i + 1 < hits.length ? hits[i + 1].index : normalized.length;
    let body = normalized.slice(chunkStart, chunkEnd);
    body = body.replace(/\n---\s*(\n)*$/g, '').trimEnd();
    slides.push({ num, body: body.trimEnd() });
  }
  slides.sort((a, b) => a.num - b.num);
  return slides;
}

function bodyLines(body) {
  return body
    .split('\n')
    .map((l) => l.replace(/\r$/, ''))
    .map((l) => l.trimEnd())
    .filter((l) => l.length > 0);
}

function escapeJsxText(s) {
  return JSON.stringify(s);
}

function sectionSlide(num, titleLine, iconName, iconClass) {
  return `import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import FadeIn from '../styles/animations/FadeIn';
import { ${iconName} } from 'lucide-react';

const Slide${num} = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="flex-1 flex flex-col items-center justify-center overflow-y-auto py-4 md:py-0">
        <FadeIn duration={800} className="w-full max-w-5xl px-4 flex flex-col items-center gap-8">
          <${iconName} size={80} className="${iconClass} mb-2" />
          <TitleHeader title={${escapeJsxText(titleLine)}} hasBg={false} className="scale-110" />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide${num};
`;
}

function contentSlide(num, lines) {
  const title = lines[0];
  const rest = lines.slice(1);
  const paras = rest
    .map(
      (line) => `            <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed">
              {${escapeJsxText(line)}}
            </p>`
    )
    .join('\n');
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
      <TitleHeader title={${escapeJsxText(title)}} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BigBox className="p-6 md:p-10 space-y-3 md:space-y-4">
${paras}
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide${num};
`;
}

function contentSlideTitleOnly(num, title) {
  return `import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import FadeIn from '../styles/animations/FadeIn';

const Slide${num} = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="flex-1 flex flex-col items-center justify-center overflow-y-auto py-4 md:py-0">
        <FadeIn duration={800} className="w-full max-w-5xl px-4">
          <TitleHeader title={${escapeJsxText(title)}} hasBg={true} />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide${num};
`;
}

const from = parseInt(process.argv[2], 10);
const to = parseInt(process.argv[3], 10);
if (!Number.isFinite(from) || !Number.isFinite(to) || from < 1 || to < from) {
  console.error('Uso: node scripts/generate-slide-range.mjs <de> <até>');
  process.exit(1);
}

const md = fs.readFileSync(aboutPath, 'utf8');
const slides = parseAbout(md);
const byNum = new Map(slides.map((s) => [s.num, s]));

const missing = [];
for (let i = from; i <= to; i++) {
  if (!byNum.has(i)) missing.push(i);
}
if (missing.length) {
  console.error('Slides ausentes no about.md:', missing.join(', '));
  process.exit(1);
}

if (!fs.existsSync(slidesDir)) fs.mkdirSync(slidesDir, { recursive: true });

for (let n = from; n <= to; n++) {
  const { body } = byNum.get(n);
  const lines = bodyLines(body);
  let code;

  if (lines.length === 0) {
    code = contentSlideTitleOnly(n, '');
  } else if (lines.length === 1) {
    const icon = SECTION_ICONS[(n - 1) % SECTION_ICONS.length];
    const color =
      [53, 68, 83, 97].includes(n)
        ? n <= 68
          ? 'text-blue-400'
          : n <= 83
            ? 'text-purple-400'
            : 'text-green-400'
        : 'text-blue-500';
    code = sectionSlide(n, lines[0], icon, color);
  } else {
    code = contentSlide(n, lines);
  }

  const out = path.join(slidesDir, `Slide${n}.jsx`);
  fs.writeFileSync(out, code, 'utf8');
}

console.log(`Gerados slides ${from}–${to} em`, slidesDir);
