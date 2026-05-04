import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { XCircle, CheckCircle, Target, BarChart3, TrendingUp } from 'lucide-react';

const Slide113 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"MUDANÇA DE MENTALIDADE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-red-500/30 bg-red-900/10 flex items-center gap-4">
              <BoxIcon icon={XCircle} size={40} iconColor="text-red-400" bgColor="bg-red-500/10" />
              <p className="text-lg font-light text-gray-300 italic">"Se vender, vendeu" → <span className="text-red-400 font-bold uppercase">errado</span></p>
            </BigBox>

            <BigBox className="p-6 border-emerald-500/30 bg-emerald-900/10 flex items-center gap-4">
              <BoxIcon icon={CheckCircle} size={40} iconColor="text-emerald-400" bgColor="bg-emerald-500/10" />
              <p className="text-lg font-light text-gray-100 italic">"Tenho um objetivo claro e vou alcançar" → <span className="text-emerald-400 font-bold uppercase">correto</span></p>
            </BigBox>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold text-blue-500 uppercase tracking-widest text-center mb-2">Vendedor de Alta Performance:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { text: "Trabalha com foco", icon: Target },
                { text: "Acompanha resultado", icon: BarChart3 },
                { text: "Busca evolução constante", icon: TrendingUp }
              ].map((item, i) => (
                <BigBox key={i} className="p-6 flex flex-col items-center gap-3 text-center border-blue-500/20 bg-white/5">
                  <item.icon className="text-blue-500" size={32} />
                  <p className="text-sm font-medium text-gray-200 uppercase tracking-tight">{item.text}</p>
                </BigBox>
              ))}
            </div>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide113;
