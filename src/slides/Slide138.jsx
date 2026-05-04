import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Dumbbell, Zap, ShieldCheck, MessageSquare, Heart, Sparkles } from 'lucide-react';

const Slide138 = () => {
  const exigencias = [
    { text: "Agilidade", icon: Zap },
    { text: "Segurança", icon: ShieldCheck },
    { text: "Resposta rápida", icon: MessageSquare },
    { text: "Controle emocional", icon: Heart }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"POR QUE FAZER SIMULAÇÕES"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Dumbbell} 
            title="Porque a venda real exige preparo" 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {exigencias.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5 hover:bg-blue-900/10 transition-all group">
                <item.icon className="text-blue-400 group-hover:scale-110 transition-transform" size={40} />
                <p className="text-lg font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex justify-center">
            <BigBox className="px-10 py-6 border-blue-500/30 bg-blue-500/20 flex items-center gap-6 group">
              <Sparkles className="text-blue-500 group-hover:animate-spin" size={40} />
              <p className="text-2xl font-bold text-blue-500 uppercase tracking-tighter">
                E isso <span className="text-blue-500 underline underline-offset-8">só vem com treino</span>
              </p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide138;
