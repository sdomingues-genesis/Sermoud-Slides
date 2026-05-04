import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { UserCheck, Eye, Search, CheckSquare, MousePointer2, MessageSquare } from 'lucide-react';

const Slide63 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"POSTURA PROFISSIONAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { text: "Observa", icon: Eye },
              { text: "Analisa", icon: Search },
              { text: "Decide", icon: CheckSquare },
              { text: "Age", icon: MousePointer2 }
            ].map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center gap-4 border-blue-500/20 bg-blue-900/10">
                <BoxIcon icon={item.icon} size={40} iconColor="text-blue-400" bgColor="bg-blue-500/10" rounded="full" />
                <p className="text-lg font-bold text-gray-100 uppercase tracking-widest">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {[
              "Deixa eu te orientar melhor…",
              "Tem uma opção que resolve melhor…",
              "Posso te mostrar uma alternativa?"
            ].map((text, i) => (
              <BigBox key={i} className="p-5 border-blue-500/20 bg-white/5 flex items-center gap-5 italic">
                <MessageSquare className="text-blue-500 shrink-0" size={24} />
                <p className="text-xl font-light text-gray-200">"{text}"</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide63;
