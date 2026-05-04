import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Heart, ShieldCheck, ShoppingCart, UserCheck } from 'lucide-react';

const Slide89 = () => {
  const objetivos = [
    { text: "Mostrar cuidado", icon: Heart, color: "text-rose-400" },
    { text: "Reduzir insegurança", icon: ShieldCheck, color: "text-blue-400" },
    { text: "Abrir nova venda", icon: ShoppingCart, color: "text-emerald-400" }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"OBJETIVO DO ACOMPANHAMENTO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {objetivos.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-500/5">
                <item.icon className={item.color} size={48} />
                <p className="text-xl font-bold text-gray-100 uppercase tracking-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-8 border-blue-500/30 bg-blue-900/10 flex items-center justify-center gap-6">
            <UserCheck className="text-blue-400 shrink-0" size={40} />
            <p className="text-2xl md:text-3xl font-light text-gray-100 text-center leading-tight italic">
              O cliente pensa: <span className="text-blue-400 font-bold uppercase tracking-tighter">"Esse vendedor se importa comigo"</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide89;
