import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Target, ShieldCheck, UserCheck, MessageSquare, Zap, Star } from 'lucide-react';

const Slide130 = () => {
  const perfil = [
    { label: "Focado", icon: Target, color: "text-blue-400" },
    { label: "Comprometido", icon: ShieldCheck, color: "text-emerald-400" },
    { label: "Responsável", icon: UserCheck, color: "text-blue-500" },
    { label: "Comunicativo", icon: MessageSquare, color: "text-indigo-400" },
    { label: "Estratégico", icon: Zap, color: "text-yellow-400" }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"PERFIL DO VENDEDOR DE ALTA PERFORMANCE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4">
          <div className="flex flex-wrap justify-center gap-6">
            {perfil.map((item, i) => (
              <BigBox key={i} className="w-48 h-48 flex flex-col items-center justify-center text-center gap-4 border-white/10 bg-white/5 hover:bg-white/10 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Star size={40} className={item.color} />
                </div>
                <item.icon className={item.color} size={48} />
                <p className="text-lg font-bold text-gray-100 uppercase tracking-widest">{item.label}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide130;
