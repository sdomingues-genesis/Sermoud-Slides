import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ClipboardCheck, CheckCircle2, Target, Zap, XCircle, AlertCircle, TrendingUp } from 'lucide-react';

const Slide125 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"DISCIPLINA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col gap-6">
          
          <div className="text-center mb-2">
            <p className="text-xl md:text-2xl font-light text-gray-300 italic">"Fazer o que precisa ser feito, <span className="text-blue-400 font-bold">todos os dias</span>"</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vendedor Disciplinado */}
            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col gap-6">
              <div className="flex items-center gap-3 text-emerald-400">
                <CheckCircle2 size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Vendedor Disciplinado</h3>
              </div>
              <div className="space-y-3">
                {[
                  { text: "Cumpre rotina", icon: ClipboardCheck },
                  { text: "Mantém padrão", icon: Target },
                  { text: "Não depende de motivação", icon: Zap },
                  { text: "Faz o básico bem feito", icon: TrendingUp }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-200">
                    <item.icon className="text-emerald-400 shrink-0" size={20} />
                    <p className="text-base font-medium">{item.text}</p>
                  </div>
                ))}
              </div>
            </BigBox>

            {/* Vendedor Indisciplinado */}
            <BigBox className="p-8 border-red-500/20 bg-red-900/5 flex flex-col gap-6 opacity-80">
              <div className="flex items-center gap-3 text-red-400">
                <XCircle size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Vendedor Indisciplinado</h3>
              </div>
              <div className="space-y-4">
                {[
                  "Oscila constantemente",
                  "Trabalha conforme o humor",
                  "Perde consistência"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-400 italic">
                    <AlertCircle className="text-red-400 shrink-0" size={20} />
                    <p className="text-base">{text}</p>
                  </div>
                ))}
              </div>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide125;
