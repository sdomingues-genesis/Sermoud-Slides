import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Zap, Play, CheckCircle2, TrendingUp, RefreshCcw, ArrowRight } from 'lucide-react';

const Slide132 = () => {
  const ciclo = [
    { text: "Atitude", icon: Zap, color: "text-yellow-400" },
    { text: "Ação", icon: Play, color: "text-blue-400" },
    { text: "Resultado", icon: CheckCircle2, color: "text-emerald-400" },
    { text: "Evolução", icon: TrendingUp, color: "text-blue-500" }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CICLO DA ALTA PERFORMANCE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col gap-12">
          
          <div className="flex flex-wrap justify-center items-center gap-4">
            {ciclo.map((item, i) => (
              <React.Fragment key={i}>
                <BigBox className="w-48 h-48 flex flex-col items-center justify-center text-center gap-4 border-white/10 bg-white/5 hover:bg-white/10 transition-all group">
                  <item.icon className={item.color} size={48} />
                  <p className="text-lg font-bold text-gray-100 uppercase tracking-widest">{item.text}</p>
                </BigBox>
                {i < ciclo.length - 1 && (
                  <div className="hidden lg:flex items-center">
                    <ArrowRight className="text-white/20" size={32} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex justify-center">
            <BigBox className="px-10 py-6 border-blue-500/30 bg-blue-500/20 flex items-center gap-6 group">
              <RefreshCcw className="text-blue-500 group-hover:rotate-180 transition-transform duration-700" size={40} />
              <p className="text-2xl font-bold text-blue-500 uppercase tracking-tighter">
                Repete <span className="text-blue-500 underline underline-offset-8">todos os dias</span>
              </p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide132;
