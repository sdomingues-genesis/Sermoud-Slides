import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { XCircle, CheckCircle, TrendingUp, Zap, Target } from 'lucide-react';

const Slide137 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"MUDANÇA DE MENTALIDADE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-8 border-red-500/30 bg-red-900/10 flex flex-col items-center text-center gap-4 opacity-80">
              <XCircle className="text-red-400" size={48} />
              <p className="text-xl font-light text-gray-300 italic">"Eu entendi o conteúdo" → <span className="text-red-400 font-bold uppercase">insuficiente</span></p>
            </BigBox>

            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-4 group">
              <CheckCircle className="text-emerald-400 group-hover:scale-110 transition-transform" size={48} />
              <p className="text-xl font-light text-gray-100 italic">"Eu consigo executar na prática" → <span className="text-emerald-400 font-bold uppercase">objetivo</span></p>
            </BigBox>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-blue-500/20 bg-blue-900/5 flex items-center gap-4">
              <TrendingUp className="text-blue-400 shrink-0" size={32} />
              <p className="text-lg font-medium text-gray-200">Quem pratica evolui mais rápido</p>
            </BigBox>

            <BigBox className="p-6 border-blue-500/20 bg-blue-500/5 flex items-center gap-4">
              <Target className="text-blue-500 shrink-0" size={32} />
              <p className="text-lg font-medium text-gray-200">Treino é o que prepara para a venda real</p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide137;
