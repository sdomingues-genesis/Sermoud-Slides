import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Home, TrendingUp, Trash2, Zap, UserCheck, Package, MousePointer2, Rocket } from 'lucide-react';

const Slide56 = () => {
  const itens = [
    { text: "Cuida da loja como se fosse sua", icon: Home },
    { text: "Se preocupa com resultado", icon: TrendingUp },
    { text: "Evita desperdício", icon: Trash2 },
    { text: "Aproveita oportunidades", icon: Zap },
    { text: "Viu cliente sem atendimento → atende", icon: UserCheck },
    { text: "Viu produto fora do lugar → organiza", icon: Package },
    { text: "Viu oportunidade de venda → age", icon: MousePointer2 },
    { text: "Não espera ordem — toma iniciativa", icon: Rocket }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"VENDEDOR QUE PENSA COMO DONO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {itens.map((item, i) => (
              <BigBox key={i} className="p-5 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5 hover:bg-blue-900/15 transition-all group">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-blue-400" size={24} />
                </div>
                <p className="text-sm font-light text-gray-200 leading-snug">{item.text}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide56;
