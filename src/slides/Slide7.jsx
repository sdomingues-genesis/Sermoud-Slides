import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import SlideIn from '../styles/animations/SlideIn';
import { HeartHandshake } from 'lucide-react';

const items = [
  'Transição do escopo financeiro do marketing para a Mayara (líder do núcleo de Planejamento), com treinamento e alinhamento.',
  'Alinhamento de expectativas com os núcleos de Planejamento, Social Media e Criação.',
  'Definição de limites, responsabilidades e forma de colaboração daqui para frente.',
];

const Slide7 = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 w-full max-w-3xl mx-auto overflow-y-auto py-4 md:py-0">
        <div className="w-full flex justify-center mb-6 md:mb-8">
          <TitleHeader title="Etapa 0" />
        </div>
        <SlideIn direction="up" className="w-full">
          <div className="flex justify-center mb-4 md:mb-6">
            <BoxIconTitle icon={HeartHandshake} title="Alinhamento com os líderes dos outros núcleos" iconColor="text-white" iconBgColor="bg-teal-600" iconSize={36} iconSizeMobile={30} />
          </div>
          <div className="space-y-4">
            {items.map((text, i) => (
              <SlideIn key={i} direction="left" delay={200 + i * 100} className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-2xl bg-white/5 border-l-4 border-l-teal-500 hover:bg-white/10 transition-colors">
                <span className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-teal-500/30 flex items-center justify-center text-teal-300 font-bold text-sm flex-shrink-0">{i + 1}</span>
                <p className="text-sm md:text-lg font-light text-gray-200">{text}</p>
              </SlideIn>
            ))}
          </div>
        </SlideIn>
      </div>
    </div>
  );
};

export default Slide7;
