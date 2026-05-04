import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Zap, UserCheck, HelpCircle, Search, MessageSquare, Quote } from 'lucide-react';

const Slide126 = () => {
  const acoes = [
    { text: "Aborda cliente", icon: UserCheck },
    { text: "Oferece ajuda", icon: HelpCircle },
    { text: "Identifica oportunidades", icon: Search },
    { text: "Resolve problemas", icon: Zap }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"PROATIVIDADE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Zap} 
            title="Não espera — age" 
            iconBgColor="bg-yellow-600"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {acoes.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-yellow-500/20 bg-yellow-900/5 hover:bg-yellow-900/10 transition-all group">
                <div className="w-14 h-14 rounded-full bg-yellow-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-yellow-400" size={28} />
                </div>
                <p className="text-base font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            {[
              "\"Posso te ajudar?\"",
              "\"Deixa eu te orientar melhor…\""
            ].map((text, i) => (
              <BigBox key={i} className="p-6 border-blue-500/30 bg-blue-900/20 flex items-center gap-4 italic group">
                <MessageSquare className="text-blue-400 group-hover:animate-bounce" size={24} />
                <p className="text-xl font-light text-gray-100">{text}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide126;
