import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { CheckCircle2, UserCheck, ShieldCheck, TrendingUp, Quote } from 'lucide-react';

const Slide118 = () => {
  const comportamentos = [
    { text: "Se prepara", icon: CheckCircle2 },
    { text: "Se cobra", icon: ShieldCheck },
    { text: "Se posiciona", icon: UserCheck },
    { text: "Se desenvolve", icon: TrendingUp }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"COMPORTAMENTO DE ALTA PERFORMANCE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center mb-4">
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter">Quem bate meta:</h3>
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-2 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {comportamentos.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-all">
                <item.icon className="text-blue-500" size={40} />
                <p className="text-lg font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-8 border-blue-500/30 bg-blue-900/10 flex flex-col items-center text-center gap-4 relative overflow-hidden">
            <Quote className="absolute -bottom-6 -right-6 text-blue-500/10" size={120} />
            <p className="text-xl md:text-2xl font-light text-gray-100 z-10 leading-relaxed">
              "Meta não é pressão. <span className="text-blue-400 font-bold block mt-1">É compromisso com seu crescimento."</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide118;
