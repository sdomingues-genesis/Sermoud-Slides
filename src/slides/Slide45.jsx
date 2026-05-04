import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { ListChecks, Search, Package, PlusSquare, ArrowUpCircle, CheckCircle2 } from 'lucide-react';

const Slide45 = () => {
  const passos = [
    { text: 'Entender necessidade', icon: Search },
    { text: 'Indicar produto', icon: Package },
    { text: 'Sugerir complemento', icon: PlusSquare },
    { text: 'Apresentar upgrade', icon: ArrowUpCircle },
    { text: 'Fechar', icon: CheckCircle2 },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TÉCNICA PRÁTICA" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-8">
          <BoxIconTitle 
            icon={ListChecks} 
            title="FLUXO DE VENDA CONSULTIVA" 
            iconBgColor="bg-blue-500"
            className="w-full md:w-2/3"
          />
          
          <div className="flex flex-wrap justify-center gap-4 w-full">
            {passos.map((passo, index) => (
              <div key={index} className="flex flex-col items-center gap-4 w-40">
                <BigBox className="w-full aspect-square flex flex-col items-center justify-center gap-3 border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 transition-all group">
                  <passo.icon className="text-blue-500 group-hover:scale-110 transition-transform" size={32} />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500/60">Passo {index + 1}</span>
                </BigBox>
                <p className="text-sm font-medium text-gray-200 text-center">{passo.text}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide45;
