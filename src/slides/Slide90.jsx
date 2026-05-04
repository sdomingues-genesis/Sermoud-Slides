import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Share2, Star, Megaphone, UserPlus, MessageSquare } from 'lucide-react';

const Slide90 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"TRANSFORMAR CLIENTE EM INDICAÇÃO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Share2} 
            title="O Nível Mais Alto da Venda" 
            iconBgColor="bg-emerald-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { text: "Indica espontaneamente", icon: Star },
              { text: "Fala bem da empresa", icon: Megaphone },
              { text: "Traz novos clientes", icon: UserPlus }
            ].map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-emerald-500/20 bg-white/5">
                <item.icon className="text-emerald-400" size={32} />
                <p className="text-base font-medium text-gray-100">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {[
              "Se conhecer alguém que precise, pode me indicar",
              "Fico à disposição pra atender seus conhecidos também"
            ].map((text, i) => (
              <BigBox key={i} className="p-4 border-emerald-500/10 bg-emerald-950/20 flex items-center gap-4 italic">
                <MessageSquare className="text-emerald-400 shrink-0" size={20} />
                <p className="text-lg font-light text-gray-200">"{text}"</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide90;
