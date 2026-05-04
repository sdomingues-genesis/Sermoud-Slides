/**
 * Gera Slide1.jsx … Slide152.jsx a partir de src/about/about.md
 * Execução: node scripts/generate-slides-from-about.mjs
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

function slide1Cover(body) {
  const lines = body.split('\n').map((l) => l.trim());
  const map = {};
  for (const line of lines) {
    const m = line.match(/^(Título|Subtítulo|Descrição|Autor):\s*(.*)$/);
    if (m) map[m[1]] = m[2].trim();
  }
  const titulo = map['Título'] || '';
  const subtitulo = map['Subtítulo'] || '';
  const descricao = map['Descrição'] || '';
  const autor = map['Autor'] || '';
  return `import React from 'react';
import FadeIn from '../styles/animations/FadeIn';

const Slide1 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0">
        <FadeIn duration={1000} className="z-10 text-center w-full max-w-full px-2">
          <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-2 md:mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-blue-500 drop-shadow-lg">
            {${JSON.stringify(titulo)}}
          </h1>
          <FadeIn delay={500} duration={1000}>
            <h2 className="text-sm md:text-xl lg:text-2xl xl:text-3xl font-light tracking-widest uppercase text-gray-300 px-2 mb-6 md:mb-10">
              {${JSON.stringify(subtitulo)}}
            </h2>
            <p className="text-base md:text-lg text-gray-300 font-light max-w-3xl mx-auto mb-6 md:mb-8 px-2">
              {${JSON.stringify(descricao)}}
            </p>
            <p className="text-sm md:text-base text-gray-400 font-light">{${JSON.stringify(autor)}}</p>
          </FadeIn>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide1;
`;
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

function closing152Fixed(lines) {
  return `import React from 'react';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';

const Slide152 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BigBox className="p-8 md:p-12 space-y-6">
            <p className="text-xl md:text-3xl font-light text-gray-200 leading-relaxed text-center">
              {${escapeJsxText(lines[0] || '')}}
            </p>
            <p className="text-xl md:text-3xl font-light text-gray-200 leading-relaxed text-center">
              {${escapeJsxText(lines[1] || '')}}
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide152;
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
      <TitleHeader title={${escapeJsxText(title)}} />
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
          <TitleHeader title={${escapeJsxText(title)}} />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide${num};
`;
}

function main() {
  const md = fs.readFileSync(aboutPath, 'utf8');
  const slides = parseAbout(md);
  const byNum = new Map(slides.map((s) => [s.num, s]));

  if (slides.length !== 152) {
    console.warn('Expected 152 slides, got', slides.length);
  }

  const missing = [];
  for (let i = 1; i <= 152; i++) {
    if (!byNum.has(i)) missing.push(i);
  }
  if (missing.length) {
    console.error('Missing slide numbers:', missing);
    process.exit(1);
  }

  if (!fs.existsSync(slidesDir)) fs.mkdirSync(slidesDir, { recursive: true });

  for (let n = 1; n <= 152; n++) {
    const { body } = byNum.get(n);
    let code;

    if (n === 1) {
      code = slide1Cover(body);
    } else {
      const lines = bodyLines(body);
      if (n === 152) {
        code = closing152Fixed(lines);
      } else if (lines.length === 0) {
        code = contentSlideTitleOnly(n, '');
      } else if (lines.length === 1) {
        const icon = SECTION_ICONS[(n - 1) % SECTION_ICONS.length];
        const color =
          n === 151
            ? 'text-blue-500'
            : [2, 21, 38, 53, 68, 83, 97, 111, 122, 135].includes(n)
              ? n <= 21
                ? 'text-blue-500'
                : n <= 53
                  ? 'text-blue-400'
                  : n <= 83
                    ? 'text-purple-400'
                    : 'text-green-400'
              : 'text-blue-500';
        code = sectionSlide(n, lines[0], icon, color);
      } else {
        code = contentSlide(n, lines);
      }
    }

    const out = path.join(slidesDir, `Slide${n}.jsx`);
    fs.writeFileSync(out, code, 'utf8');
  }

  console.log('Wrote', 152, 'slides to', slidesDir);
}

main();
