import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { CheckCircle2, XCircle, TrendingUp, TrendingDown, Zap, Target } from 'lucide-react';

const Slide114 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"IMPORTÂNCIA DAS METAS"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Com Meta */}
            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col gap-6">
              <div className="flex items-center gap-3 text-emerald-400">
                <CheckCircle2 size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Com Meta</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Clareza", "Direcionamento", "Motivação", "Resultado", "Propósito", "Ação", "Crescimento"].map((text, i) => (
                  <span key={i} className="bg-emerald-500/20 px-3 py-1.5 rounded-full border border-emerald-500/30 text-xs font-bold text-emerald-100 uppercase tracking-tight">
                    {text}
                  </span>
                ))}
              </div>
              <div className="mt-auto p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20 flex items-center gap-3">
                <TrendingUp className="text-emerald-400 shrink-0" size={20} />
                <p className="text-sm font-light text-emerald-50 italic">"Se a meta é alta → ação aumenta"</p>
              </div>
            </BigBox>

            {/* Sem Meta */}
            <BigBox className="p-8 border-red-500/20 bg-red-900/5 flex flex-col gap-6 opacity-80">
              <div className="flex items-center gap-3 text-red-400">
                <XCircle size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Sem Meta</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Falta de foco", "Falta de compromisso", "Falta de evolução", "Trabalho no escuro", "Inércia"].map((text, i) => (
                  <span key={i} className="bg-red-500/10 px-3 py-1.5 rounded-full border border-red-500/20 text-xs font-bold text-red-200 uppercase tracking-tight">
                    {text}
                  </span>
                ))}
              </div>
              <div className="mt-auto p-4 bg-red-500/10 rounded-xl border border-red-500/20 flex items-center gap-3">
                <TrendingDown className="text-red-400 shrink-0" size={20} />
                <p className="text-sm font-light text-red-200 italic">"Se a meta é baixa → esforço baixo"</p>
              </div>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide114;
