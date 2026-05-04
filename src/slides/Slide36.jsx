import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { PlayCircle, UserX, Headphones, ListChecks } from 'lucide-react';

const Slide36 = () => {
  const papeis = [
    { text: 'Um cliente com objeção', icon: UserX },
    { text: 'Um vendedor respondendo', icon: Headphones },
  ];

  const treinar = ['ouvir', 'validar', 'responder', 'conduzir'];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="EXERCÍCIO PRÁTICO" hasBg={true} boxBgColor="bg-purple-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-6 md:gap-8">
          <div className="flex flex-col items-center gap-2">
            <PlayCircle className="text-purple-400" size={36} />
            <p className="text-center text-sm md:text-base font-semibold text-purple-100 uppercase tracking-widest">
              Simulação em dupla:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {papeis.map((papel, i) => (
              <BigBox
                key={i}
                className="p-6 border-purple-500/30 bg-purple-900/15 flex flex-col items-center gap-4 text-center"
              >
                <papel.icon className="text-purple-400" size={32} />
                <p className="text-lg md:text-xl font-medium text-gray-100">{papel.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 md:p-8 border-purple-500/30 bg-purple-900/20 w-full flex flex-col md:flex-row items-start gap-4">
            <ListChecks className="text-purple-400 shrink-0 mt-0.5" size={28} />
            <div>
              <p className="text-sm font-bold text-purple-200 uppercase tracking-wide mb-2">Treinar:</p>
              <p className="text-base md:text-lg text-gray-100 leading-relaxed">
                {treinar.join(', ')}
              </p>
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide36;
