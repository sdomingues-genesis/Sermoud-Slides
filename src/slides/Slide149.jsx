import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Dumbbell, UserCheck, HelpCircle, Package, ShieldAlert, CheckCircle2, Rocket } from 'lucide-react';

const Slide149 = () => {
  const etapas = [
    { text: "Atender cliente simulado", icon: UserCheck },
    { text: "Identificar necessidade", icon: HelpCircle },
    { text: "Sugerir solução", icon: Package },
    { text: "Contornar objeção", icon: ShieldAlert },
    { text: "Fechar venda", icon: CheckCircle2 }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"DINÂMICA PRÁTICA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Dumbbell} 
            title="Desafio — Cada vendedor deve:" 
            iconBgColor="bg-orange-600"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {etapas.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-orange-500/20 bg-orange-900/5 hover:bg-orange-900/10 transition-all group">
                <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-orange-400" size={24} />
                </div>
                <p className="text-xs font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-4">
            <Rocket className="text-blue-500 animate-bounce" size={32} />
            <p className="text-xl font-bold text-blue-500 uppercase tracking-tighter">Avaliação Completa e Feedback</p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide149;
