import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Eye, Clock, Layers, HelpCircle, Search } from 'lucide-react';

const Slide6 = () => {
  const sinais = [
    { text: 'Fica mais tempo no produto', icon: Clock },
    { text: 'Compara opções', icon: Layers },
    { text: 'Repete perguntas', icon: HelpCircle },
    { text: 'Olha com mais atenção', icon: Eye },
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
            icon={Search} 
            title="SINAIS COMPORTAMENTAIS" 
            iconBgColor="bg-blue-600"
            className="w-full md:w-2/3"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {sinais.map((sinal, index) => (
              <BigBox key={index} className="p-4 flex items-center gap-4 border-blue-500/30 bg-white/5 hover:bg-blue-500/10 transition-colors">
                <sinal.icon className="text-blue-400" size={24} />
                <p className="text-lg md:text-xl font-light text-gray-200">{sinal.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 md:p-8 w-full border-blue-500/40 bg-blue-500/20 text-center">
            <p className="text-lg md:text-2xl font-medium text-blue-500 leading-relaxed">
              Quando o cliente começa a comparar → ele já quer comprar
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide6;
