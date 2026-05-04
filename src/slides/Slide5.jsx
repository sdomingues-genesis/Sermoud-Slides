import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { MessageSquare, DollarSign, ShieldCheck, Calendar, Package } from 'lucide-react';

const Slide5 = () => {
  const sinais = [
    { text: '“Quanto custa?”', icon: DollarSign },
    { text: '“Tem garantia?”', icon: ShieldCheck },
    { text: '“Entrega quando?”', icon: Calendar },
    { text: '“Tem outro modelo?”', icon: Package },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="SINAIS DE COMPRA" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center gap-8">
          <BoxIconTitle 
            icon={MessageSquare} 
            title="SINAIS VERBAIS" 
            iconBgColor="bg-blue-500"
            className="w-full md:w-2/3"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {sinais.map((sinal, index) => (
              <BigBox key={index} className="p-4 flex items-center gap-4 border-blue-500/30 bg-white/5 hover:bg-blue-500/10 transition-colors">
                <sinal.icon className="text-blue-500" size={24} />
                <p className="text-lg md:text-xl font-light text-gray-200 italic">{sinal.text}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide5;
