import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ShieldAlert, Smartphone, MessageSquare, UserX, EyeOff, Quote } from 'lucide-react';

const Slide102 = () => {
  const viloes = [
    { text: "Celular", icon: Smartphone },
    { text: "Conversa paralela", icon: MessageSquare },
    { text: "Ficar parado", icon: UserX },
    { text: "Falta de atenção", icon: EyeOff }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"EVITAR DISPERSÃO"} hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <p className="text-xl md:text-2xl font-light text-red-200 uppercase tracking-widest mb-2">Distração é inimiga da venda</p>
            <h3 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tighter">Principais Vilões:</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {viloes.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-red-500/20 bg-red-900/5 group hover:bg-red-900/10 transition-all">
                <item.icon className="text-red-400 group-hover:scale-110 transition-transform" size={32} />
                <p className="text-sm font-bold text-gray-100 uppercase tracking-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-8 border-red-500/30 bg-red-900/20 flex flex-col items-center text-center gap-4 relative overflow-hidden">
            <ShieldAlert className="absolute -bottom-6 -right-6 text-red-500/10" size={120} />
            <p className="text-xl md:text-2xl font-light text-gray-200 z-10">
              Cliente entra e não é atendido → <span className="text-red-400 font-bold uppercase">venda é perdida</span>
            </p>
            <div className="flex items-center gap-3 text-red-400 z-10 italic">
              <Quote size={20} />
              <p className="text-lg">"Venda não perdida é venda que ninguém viu."</p>
            </div>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide102;
