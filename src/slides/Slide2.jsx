import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import SlideIn from '../styles/animations/SlideIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { Target, Cpu } from 'lucide-react';

const Slide2 = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

      <TitleHeader title="A missão dos dois grandes polos do Núcleo" />

      <div className="flex-1 flex flex-col items-center justify-center gap-6 md:gap-10 relative z-10 px-2 overflow-y-auto py-4 md:py-0">

        <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-center w-full max-w-5xl">
          <SlideIn direction="left" delay={200} className="flex-1 w-full">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 md:p-8 border border-white/10 hover:border-teal-500/50 transition-colors h-full flex flex-col">
              <BoxIcon icon={Target} size={48} bgColor="bg-teal-500/30" iconColor="text-teal-400" rounded="full" className="mb-3 md:mb-4" />
              <h3 className="text-teal-400 font-bold text-lg md:text-xl mb-3 md:mb-4 uppercase tracking-wider">1. Tráfego</h3>
              <p className="text-teal-400/90 font-medium text-sm md:text-base mb-2">Missão:</p>
              <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed">
                Trazer leads qualificados, aumentar a visibilidade da marca e sustentar os lançamentos e o desempenho comercial da empresa.
              </p>
            </div>
          </SlideIn>

          <SlideIn direction="right" delay={400} className="flex-1 w-full">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 md:p-8 border border-white/10 hover:border-teal-500/50 transition-colors h-full flex flex-col">
              <BoxIcon icon={Cpu} size={48} bgColor="bg-teal-500/30" iconColor="text-teal-400" rounded="full" className="mb-3 md:mb-4" />
              <h3 className="text-teal-400 font-bold text-lg md:text-xl mb-3 md:mb-4 uppercase tracking-wider">2. Tech</h3>
              <p className="text-teal-400/90 font-medium text-sm md:text-base mb-2">Missão:</p>
              <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed">
                Desenvolver ativos digitais (sistemas e processos) que sustentem o crescimento da empresa com produtividade, clareza e escalabilidade, reduzindo retrabalho e aumentando a velocidade operacional com mais eficiência e qualidade.
              </p>
            </div>
          </SlideIn>
        </div>

      </div>
    </div>
  );
};

export default Slide2;
