import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { PlusSquare, Lightbulb, Droplets, PaintBucket } from 'lucide-react';

const Slide39 = () => {
  const exemplos = [
    { text: 'Comprou lâmpada → oferecer soquete', icon: Lightbulb },
    { text: 'Comprou chuveiro → oferecer resistência', icon: Droplets },
    { text: 'Comprou tinta → oferecer rolo e bandeja', icon: PaintBucket },
  ];

  const frases = [
    '“Você já vai precisar disso aqui também…”',
    '“Pra instalar corretamente, precisa desse item…”',
    '“Isso aqui completa sua compra”',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="VENDA COMPLEMENTAR — CROSS SELL" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-6 md:gap-8">
          <BoxIconTitle
            icon={PlusSquare}
            title="Itens que completam a compra"
            iconBgColor="bg-blue-600"
            className="w-full md:w-2/3"
          />


          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {exemplos.map((ex, i) => (
              <BigBox
                key={i}
                className="p-5 border-blue-500/30 bg-blue-900/15 flex flex-col items-center gap-3 text-center"
              >
                <ex.icon className="text-blue-400" size={32} />
                <p className="text-sm md:text-base font-medium text-gray-100 leading-snug">{ex.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="w-full space-y-3">
            {frases.map((f, i) => (
              <BigBox
                key={i}
                className="p-4 md:p-5 border-blue-500/25 bg-blue-500/10 flex items-center justify-center text-center"
              >
                <p className="text-base md:text-lg font-light text-white italic leading-relaxed">{f}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide39;
