import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ShieldCheck, Zap, TrendingUp, Sparkles, RefreshCcw, Rocket } from 'lucide-react';

const Slide148 = () => {
  const beneficios = [
    { text: "Mais confiança", icon: ShieldCheck },
    { text: "Menos insegurança", icon: Zap },
    { text: "Mais preparo", icon: Sparkles },
    { text: "Mais resultado", icon: TrendingUp }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"BENEFÍCIOS DIRETOS"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {beneficios.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-all group">
                <item.icon className="text-blue-500 group-hover:scale-110 transition-transform" size={40} />
                <p className="text-lg font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-blue-500/20 bg-blue-900/5 flex items-center gap-4">
              <RefreshCcw className="text-blue-400 shrink-0" size={32} />
              <p className="text-lg font-medium text-gray-200">Treinar sempre e repetir cenários</p>
            </BigBox>

            <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center gap-4">
              <Rocket className="text-blue-500 shrink-0" size={32} />
              <p className="text-xl font-bold text-blue-500 uppercase tracking-tighter">Evoluir constantemente</p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide148;
