import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Infinity, Zap, UserCheck, TrendingUp, Sparkles } from 'lucide-react';

const Slide129 = () => {
  const diferenciais = [
    { text: "Atende bem sempre", icon: UserCheck },
    { text: "Vende sempre", icon: Zap },
    { text: "Evolui sempre", icon: TrendingUp }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CONSTÂNCIA — O GRANDE DIFERENCIAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Infinity} 
            title="Não é sobre um dia bom. É sobre todos os dias bons." 
            iconBgColor="bg-blue-600"
          />

          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter flex items-center justify-center gap-3">
              <Sparkles className="text-blue-400" /> Alta Performance = Consistência <Sparkles className="text-blue-400" />
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {diferenciais.map((item, i) => (
              <BigBox key={i} className="p-10 flex flex-col items-center text-center gap-6 border-blue-500/20 bg-blue-900/5 hover:bg-blue-900/10 transition-all group">
                <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-blue-400" size={32} />
                </div>
                <p className="text-xl font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide129;
