import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Clock, Users, Layout, BookOpen, Smartphone, Target } from 'lucide-react';

const Slide101 = () => {
  const atividades = [
    { text: "Atendimento ao cliente", icon: Users },
    { text: "Organização do setor", icon: Layout },
    { text: "Estudo de produtos", icon: BookOpen },
    { text: "Prospecção (WhatsApp)", icon: Smartphone }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ORGANIZAÇÃO DO TEMPO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Clock} 
            title="Vendedor produtivo sabe usar o tempo" 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {atividades.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5">
                <item.icon className="text-blue-400" size={32} />
                <p className="text-sm font-medium text-gray-200">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-4">
            <Target className="text-blue-500" size={32} />
            <p className="text-xl font-light text-blue-500 italic">
              Objetivo: <span className="text-blue-500 font-bold uppercase">Evitar tempo morto</span>, Aproveitar momentos sem cliente
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide101;
