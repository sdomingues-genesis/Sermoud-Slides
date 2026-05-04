import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { UserCheck, ShoppingCart, Database, HeartHandshake, Smartphone, RefreshCcw, ArrowRight } from 'lucide-react';

const Slide80 = () => {
  const passos = [
    { text: "Atende bem", icon: UserCheck },
    { text: "Fecha venda", icon: ShoppingCart },
    { text: "Cadastra", icon: Database },
    { text: "Faz pós-venda", icon: HeartHandshake },
    { text: "Mantém contato", icon: Smartphone },
    { text: "Cliente volta", icon: RefreshCcw }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CICLO DA VENDA INTELIGENTE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-[98%] px-2">
          <div className="flex items-center justify-center gap-1 md:gap-4 overflow-x-auto pb-4">
            {passos.map((item, i) => (
              <React.Fragment key={i}>
                <BigBox className="flex-shrink-0 w-28 h-28 md:w-44 md:h-44 p-2 md:p-4 flex flex-col items-center justify-center text-center gap-2 md:gap-4 border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-all group">
                  <item.icon className="text-blue-500" size={32} />
                  <p className="text-[10px] md:text-sm font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
                </BigBox>
                {i < passos.length - 1 && (
                  <div className="flex-shrink-0">
                    <ArrowRight className="text-blue-500/30 w-4 h-4 md:w-8 md:h-8" />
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

export default Slide80;
