import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { AlertTriangle, Trash2, EyeOff, LayoutList, ZapOff } from 'lucide-react';

const Slide131 = () => {
  const vilões = [
    { label: "Preguiça", icon: Trash2 },
    { label: "Falta de foco", icon: EyeOff },
    { label: "Desorganização", icon: LayoutList },
    { label: "Falta de atitude", icon: ZapOff }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"O QUE DERRUBA UM VENDEDOR"} hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <AlertTriangle className="text-red-500 mx-auto mb-4 animate-pulse" size={64} />
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter italic">Inimigos da Venda:</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vilões.map((item, i) => (
              <BigBox key={i} className="p-10 flex flex-col items-center text-center gap-6 border-red-500/20 bg-red-900/5 group hover:bg-red-900/10 transition-all">
                <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-red-400" size={32} />
                </div>
                <p className="text-xl font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.label}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide131;
