import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Search, Users, MapPin, HelpCircle, Package, Zap } from 'lucide-react';

const Slide60 = () => {
  const oportunidades = [
    { text: "Cliente olhando e não sendo atendido", icon: Users },
    { text: "Cliente perdido na loja", icon: MapPin },
    { text: "Cliente com dúvida", icon: HelpCircle },
    { text: "Cliente comprando incompleto", icon: Package }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"IDENTIFICAR OPORTUNIDADES NA LOJA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Search} 
            title="Radar de Oportunidades" 
            iconBgColor="bg-blue-600"
          />

          <p className="text-center text-xl font-light text-blue-100/80 italic">
            "A oportunidade está acontecendo o tempo todo..."
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {oportunidades.map((item, i) => (
              <BigBox key={i} className="p-6 flex items-center gap-5 border-blue-500/20 bg-blue-900/5 hover:bg-blue-900/15 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all">
                  <item.icon className="text-blue-400" size={28} />
                </div>
                <p className="text-lg font-light text-gray-200 leading-snug">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-4">
            <Zap className="text-blue-500" size={32} />
            <p className="text-xl font-bold text-blue-500 uppercase tracking-tighter">
              Cada situação é uma venda possível
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide60;
