import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ShoppingCart, UserMinus, MessageSquare, History, TrendingUp, ArrowRight } from 'lucide-react';

const Slide94 = () => {
  const passos = [
    { text: "Venda realizada", icon: ShoppingCart },
    { text: "Cliente sai", icon: UserMinus },
    { text: "Contato posterior", icon: MessageSquare },
    { text: "Acompanhamento", icon: History },
    { text: "Nova venda ou indicação", icon: TrendingUp }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"FLUXO SIMPLES DE PÓS-VENDA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {passos.map((item, i) => (
              <React.Fragment key={i}>
                <BigBox className="w-44 h-44 p-4 flex flex-col items-center justify-center text-center gap-4 border-blue-500/20 bg-blue-900/5 hover:bg-blue-900/10 transition-all group">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all">
                    <item.icon className="text-blue-400" size={24} />
                  </div>
                  <p className="text-xs font-bold text-gray-100 uppercase tracking-widest leading-tight">{item.text}</p>
                </BigBox>
                {i < passos.length - 1 && (
                  <div className="hidden xl:flex items-center">
                    <ArrowRight className="text-blue-500/30" size={24} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide94;
