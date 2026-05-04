import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { CheckCircle2, Layout, Target, Clock, UserCheck, BarChart3 } from 'lucide-react';

const Slide108 = () => {
  const rotina = [
    { text: "Chega preparado", icon: CheckCircle2 },
    { text: "Organiza setor", icon: Layout },
    { text: "Atende com foco", icon: Target },
    { text: "Aproveita tempo vago", icon: Clock },
    { text: "Mantém contato", icon: UserCheck },
    { text: "Avalia resultados", icon: BarChart3 }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ROTINA DO VENDEDOR PRODUTIVO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {rotina.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-all group">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-blue-500" size={24} />
                </div>
                <p className="text-xs font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide108;
