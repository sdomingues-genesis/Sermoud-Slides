import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { BarChart3, TrendingUp, Search, Target, MousePointer2 } from 'lucide-react';

const Slide58 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"PRIORIDADE: PRODUTOS COM MAIS MARGEM"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          <BoxIconTitle 
            icon={BarChart3} 
            title="Estratégia de Lucratividade" 
            iconBgColor="bg-emerald-600"
          />

          <BigBox className="p-6 border-emerald-500/20 bg-emerald-900/5 text-center">
            <p className="text-xl md:text-2xl font-light text-emerald-100">
              Nem todo produto gera o mesmo lucro para a loja.
            </p>
          </BigBox>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Conhecimento", text: "Conhece os produtos com melhor margem", icon: Search },
              { title: "Prioridade", text: "Prioriza esses produtos na venda", icon: Target },
              { title: "Direcionamento", text: "Direciona o cliente com estratégia", icon: MousePointer2 }
            ].map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-emerald-500/20 bg-white/5">
                <item.icon className="text-emerald-400" size={32} />
                <h4 className="font-bold text-emerald-500 uppercase tracking-widest text-xs">{item.title}</h4>
                <p className="text-sm font-light text-gray-200 leading-relaxed">{item.text}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide58;
