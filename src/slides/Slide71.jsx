import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Heart, Users, Star, MessageSquare, UserCheck, History, ShieldCheck } from 'lucide-react';

const Slide71 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"RELACIONAMENTO COM CLIENTES"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Heart} 
            title="Fidelização e Confiança" 
            iconBgColor="bg-rose-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { text: "Chamar pelo nome", icon: UserCheck },
              { text: "Lembrar do histórico", icon: History },
              { text: "Entender o perfil", icon: Users },
              { text: "Ser a referência", icon: ShieldCheck }
            ].map((item, i) => (
              <BigBox key={i} className="p-4 flex flex-col items-center text-center gap-3 border-rose-500/20 bg-rose-900/5">
                <item.icon className="text-rose-400" size={28} />
                <p className="text-sm font-medium text-gray-200">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {[
              "Você já comprou aqui antes, né?",
              "Da última vez você levou esse produto…",
              "Pode contar comigo sempre que precisar"
            ].map((text, i) => (
              <BigBox key={i} className="p-4 border-rose-500/10 bg-white/5 flex items-center gap-4 italic">
                <MessageSquare className="text-rose-400 shrink-0" size={20} />
                <p className="text-lg font-light text-gray-200">"{text}"</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide71;
