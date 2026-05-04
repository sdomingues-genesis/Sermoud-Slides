import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxTopIcon from '../styles/structure/BoxTopIcon';
import { BrainCircuit, XCircle, Search, ShieldQuestion, TrendingUp } from 'lucide-react';

const Slide23 = () => {
  const motivos = [
    { text: '“Não entendi”', icon: Search },
    { text: '“Não confiei ainda”', icon: ShieldQuestion },
    { text: '“Não vi valor suficiente”', icon: TrendingUp },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="MUDANÇA DE MENTALIDADE" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BoxTopIcon 
            icon={BrainCircuit}
            iconBgColor="bg-blue-600"
            boxBgColor="bg-blue-900/20"
            title="O que o cliente realmente diz"
            description={
              <div className="space-y-6 py-4">
                <div className="flex items-center justify-center gap-3 text-2xl font-light text-red-400 italic">
                  <XCircle size={24} />
                  <span>Cliente não diz “não”</span>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {motivos.map((motivo, index) => (
                    <div key={index} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                      <motivo.icon className="text-blue-400" size={20} />
                      <p className="text-xl font-light text-gray-200">{motivo.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            }
          />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide23;
