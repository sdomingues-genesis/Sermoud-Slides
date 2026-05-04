import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxTopIcon from '../styles/structure/BoxTopIcon';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

const Slide4 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="O ERRO MAIS COMUM" hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BoxTopIcon 
            icon={AlertTriangle}
            iconBgColor="bg-red-600"
            boxBgColor="bg-red-900/20"
            title="O Vendedor Passivo"
            description={
              <div className="space-y-4">
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="px-4 py-2 bg-white/5 rounded-full border border-white/10">Explica tudo</span>
                  <span className="px-4 py-2 bg-white/5 rounded-full border border-white/10">Mostra opções</span>
                  <span className="px-4 py-2 bg-white/5 rounded-full border border-white/10">Atende bem</span>
                </div>
                <p className="text-xl font-bold text-red-400 mt-6">E espera o cliente decidir sozinho</p>
                <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-2xl flex items-center gap-4">
                  <CheckCircle2 className="text-blue-400 flex-shrink-0" size={24} />
                  <p className="text-lg text-blue-200 text-left">Cliente não decide por segurança — ele precisa de direção</p>
                </div>
              </div>
            }
          />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide4;
