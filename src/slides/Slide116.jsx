import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Clock, Calendar, Zap, CheckCircle2, AlertCircle } from 'lucide-react';

const Slide116 = () => {
  const rotina = [
    { text: "Acompanhar diariamente", icon: Calendar },
    { text: "Ajustar comportamento", icon: Zap },
    { text: "Corrigir rápido", icon: CheckCircle2 }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ACOMPANHAMENTO DIÁRIO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Clock} 
            title="Não esperar o final do mês" 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rotina.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5">
                <item.icon className="text-blue-400" size={40} />
                <p className="text-lg font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-4">
              <Zap className="text-blue-500 shrink-0" size={32} />
              <p className="text-xl font-light text-blue-500">
                Pequenos ajustes → <span className="text-blue-500 font-bold uppercase">Grandes Resultados</span>
              </p>
            </BigBox>

            <BigBox className="p-6 border-red-500/30 bg-red-900/20 flex items-center justify-center gap-4 opacity-80">
              <AlertCircle className="text-red-400 shrink-0" size={32} />
              <p className="text-lg font-light text-red-100 italic">
                Olhar só no final do mês → <span className="text-red-400 font-bold uppercase">já é tarde</span>
              </p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide116;
