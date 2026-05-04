import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxTopIcon from '../styles/structure/BoxTopIcon';
import { BarChart3, Users, TrendingUp } from 'lucide-react';

const Slide38d = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="O QUE É TICKET MÉDIO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BoxTopIcon 
            icon={BarChart3}
            iconBgColor="bg-blue-500"
            boxBgColor="bg-blue-500/20"
            title="Métrica de Crescimento"
            description={
              <div className="space-y-8 py-4">
                <div className="flex items-center justify-center gap-6 bg-white/5 p-6 rounded-2xl border border-white/10">
                  <Users className="text-blue-500" size={40} />
                  <p className="text-xl md:text-2xl font-light text-gray-200 text-left">
                    Valor médio que cada cliente compra
                  </p>
                </div>
                
                <div className="flex items-center justify-center gap-6 bg-blue-500/20 p-6 rounded-2xl border border-blue-500/30">
                  <TrendingUp className="text-blue-500 animate-bounce" size={40} />
                  <p className="text-xl md:text-2xl font-bold text-white text-left">
                    Se cada cliente compra mais → a empresa cresce
                  </p>
                </div>
              </div>
            }
          />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide38d;
