import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { XCircle, CheckCircle, UserCheck, ShieldCheck, Zap } from 'lucide-react';

const Slide124 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"MUDANÇA DE MENTALIDADE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-8 border-red-500/30 bg-red-900/10 flex flex-col items-center text-center gap-4 group">
              <XCircle className="text-red-400 group-hover:scale-110 transition-transform" size={48} />
              <p className="text-xl font-light text-gray-300 italic">"Depende do movimento da loja" → <span className="text-red-400 font-bold uppercase">errado</span></p>
            </BigBox>

            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-4 group">
              <CheckCircle className="text-emerald-400 group-hover:scale-110 transition-transform" size={48} />
              <p className="text-xl font-light text-gray-100 italic">"Depende de como eu me posiciono" → <span className="text-emerald-400 font-bold uppercase">correto</span></p>
            </BigBox>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { text: "Resultado começa no comportamento", icon: Zap },
              { text: "Você não controla o cliente", icon: UserCheck },
              { text: "Você controla sua atitude", icon: ShieldCheck }
            ].map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center gap-3 text-center border-blue-500/20 bg-white/5">
                <item.icon className="text-blue-400" size={32} />
                <p className="text-sm font-medium text-gray-200 uppercase tracking-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide124;
