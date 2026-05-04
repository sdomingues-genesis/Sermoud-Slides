import React from 'react';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { Rocket, Target, CheckCircle2 } from 'lucide-react';

const Slide152 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={1000} className="relative z-10 w-full max-w-4xl px-4">
          <BigBox className="p-16 border-blue-500/50 bg-blue-500/20 relative flex flex-col items-center gap-12 overflow-hidden">
            <div className="absolute -bottom-10 -left-10 opacity-10">
              <Rocket size={300} className="text-blue-500 rotate-45" />
            </div>

            <div className="flex items-center gap-8">
              <BoxIcon icon={Target} size={80} bgColor="bg-white/5" iconColor="text-gray-400" rounded="full" className="opacity-40" />
              <div className="h-px w-16 bg-blue-500/30" />
              <BoxIcon icon={CheckCircle2} size={100} bgColor="bg-blue-500/20" iconColor="text-blue-500" rounded="full" className="animate-bounce" />
            </div>

            <div className="space-y-6 text-center relative z-10">
              <p className="text-2xl md:text-4xl font-light text-gray-300">
                Agora não é mais sobre aprender
              </p>
              <p className="text-4xl md:text-7xl font-bold text-white uppercase tracking-tighter">
                É sobre <span className="text-blue-500">aplicar</span>
              </p>
            </div>

            <div className="mt-8 px-8 py-3 bg-blue-500 rounded-full text-white font-bold tracking-widest uppercase animate-pulse">
              Vamos às Vendas!
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide152;
