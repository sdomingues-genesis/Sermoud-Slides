import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Eye, Users, Package, ShieldAlert, CheckCircle2 } from 'lucide-react';

const Slide61 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"OLHAR COMERCIAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Eye} 
            title="Percepção de Oportunidades" 
            iconBgColor="bg-indigo-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { text: "Onde tem cliente parado", icon: Users },
              { text: "Onde tem produto parado", icon: Package },
              { text: "Onde tem venda perdida", icon: ShieldAlert }
            ].map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-indigo-500/20 bg-indigo-900/5">
                <item.icon className="text-indigo-400" size={32} />
                <p className="text-base font-light text-gray-200">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-emerald-500/30 bg-emerald-900/10 flex items-center justify-center gap-4">
            <CheckCircle2 className="text-emerald-400" size={32} />
            <p className="text-lg font-light text-gray-100">
              Loja cheia não garante venda. <span className="text-emerald-400 font-bold uppercase">Atendimento estratégico sim.</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide61;
