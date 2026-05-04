import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Heart, UserCheck, Compass, LifeBuoy, Zap, MessageSquare } from 'lucide-react';

const Slide86 = () => {
  const pilares = [
    { text: "Ser lembrado", icon: UserCheck },
    { text: "Ser bem orientado", icon: Compass },
    { text: "Suporte pós-compra", icon: LifeBuoy },
    { text: "Resolver rápido", icon: Zap }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"COMO FIDELIZAR DE VERDADE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <p className="text-xl md:text-2xl font-light text-rose-100 italic">
              Fidelizar não é só atender bem. <span className="text-rose-400 font-bold uppercase underline underline-offset-4 tracking-tighter">É marcar o cliente.</span>
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {pilares.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-rose-500/20 bg-rose-900/5">
                <item.icon className="text-rose-400" size={32} />
                <p className="text-sm font-bold text-gray-100 uppercase tracking-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {[
              "Qualquer dúvida, pode me chamar",
              "Se precisar de ajuda, estou à disposição",
              "Pode contar comigo"
            ].map((text, i) => (
              <BigBox key={i} className="p-4 border-rose-500/10 bg-white/5 flex items-center gap-4 italic">
                <MessageSquare className="text-rose-400 shrink-0" size={20} />
                <p className="text-lg font-light text-gray-200">"{text}"</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide86;
