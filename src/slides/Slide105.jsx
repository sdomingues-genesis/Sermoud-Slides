import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Zap, UserCheck, Heart, Sparkles, BatteryCharging } from 'lucide-react';

const Slide105 = () => {
  const pilares = [
    { text: "Mantém postura", icon: UserCheck },
    { text: "Tem energia", icon: Zap },
    { text: "Interesse real", icon: Heart },
    { text: "Cliente sente", icon: Sparkles }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"GESTÃO DE ENERGIA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={BatteryCharging} 
            title="Não é só tempo — É energia no atendimento" 
            iconBgColor="bg-yellow-600"
          />

          <div className="text-center mb-4">
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter">Vendedor de Alta Performance</h3>
            <div className="w-20 h-1 bg-yellow-500 mx-auto mt-2 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pilares.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-yellow-500/20 bg-yellow-900/5 hover:bg-yellow-900/10 transition-all">
                <item.icon className="text-yellow-400" size={40} />
                <p className="text-lg font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide105;
