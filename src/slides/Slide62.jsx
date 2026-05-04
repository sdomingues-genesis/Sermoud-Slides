import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { MousePointer2, Zap, HelpCircle, Package, ArrowRightCircle, XCircle, CheckCircle2 } from 'lucide-react';

const Slide62 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"SAIR DO AUTOMÁTICO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col md:flex-row gap-6">
          
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-red-400 mb-2">
              <XCircle size={24} />
              <h3 className="font-bold uppercase tracking-widest text-sm">Comportamento Automático</h3>
            </div>
            {[
              "Espera cliente chamar",
              "Responde só o que perguntam",
              "Faz o básico"
            ].map((text, i) => (
              <BigBox key={i} className="p-4 border-red-500/20 bg-red-900/5 flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-red-500/40" />
                <p className="text-base font-light text-gray-300">{text}</p>
              </BigBox>
            ))}
          </div>

          <div className="hidden md:flex items-center justify-center">
            <ArrowRightCircle className="text-gray-600" size={40} />
          </div>

          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <CheckCircle2 size={24} />
              <h3 className="font-bold uppercase tracking-widest text-sm">Comportamento Estratégico</h3>
            </div>
            {[
              { text: "Se antecipa", icon: Zap },
              { text: "Faz perguntas", icon: HelpCircle },
              { text: "Sugere soluções", icon: Package },
              { text: "Conduz a venda", icon: MousePointer2 }
            ].map((item, i) => (
              <BigBox key={i} className="p-4 border-emerald-500/30 bg-emerald-900/10 flex items-center gap-4">
                <item.icon className="text-emerald-400" size={20} />
                <p className="text-base font-medium text-gray-100">{item.text}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide62;
