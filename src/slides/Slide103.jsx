import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { CheckCircle, XCircle, UserCheck, HelpCircle, Lightbulb, MousePointer2 } from 'lucide-react';

const Slide103 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"FOCO EM VENDA ATIVA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col md:flex-row gap-8">
          
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <CheckCircle size={28} />
              <h3 className="font-bold uppercase tracking-widest text-lg">Comportamento Correto</h3>
            </div>
            {[
              { text: "Aborda cliente", icon: UserCheck },
              { text: "Faz perguntas", icon: HelpCircle },
              { text: "Oferece soluções", icon: Lightbulb },
              { text: "Conduz a venda", icon: MousePointer2 }
            ].map((item, i) => (
              <BigBox key={i} className="p-5 border-emerald-500/30 bg-emerald-900/10 flex items-center gap-4">
                <item.icon className="text-emerald-400" size={24} />
                <p className="text-lg font-medium text-gray-100">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="hidden md:flex items-center justify-center">
            <div className="w-px h-full bg-white/10 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 p-2 rounded-full border border-white/10">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">VS</span>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-4 opacity-70">
            <div className="flex items-center gap-3 text-red-400 mb-2">
              <XCircle size={28} />
              <h3 className="font-bold uppercase tracking-widest text-lg">Comportamento Errado</h3>
            </div>
            {[
              "Espera cliente chamar",
              "Responde só o básico",
              "Não se envolve"
            ].map((text, i) => (
              <BigBox key={i} className="p-5 border-red-500/20 bg-red-900/5 flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-red-500/40" />
                <p className="text-lg font-light text-gray-400 italic">{text}</p>
              </BigBox>
            ))}
            <div className="mt-auto p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-center">
              <p className="text-blue-100 font-light italic">"Vendedor produtivo não espera — ele age"</p>
            </div>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide103;
