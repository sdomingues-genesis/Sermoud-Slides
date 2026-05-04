import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { TrendingUp, ShoppingCart, DollarSign, Award, CheckCircle2 } from 'lucide-react';

const Slide65 = () => {
  const impactos = [
    { text: "Vende mais", icon: ShoppingCart, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { text: "Vende melhor", icon: Award, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { text: "Aumenta lucro", icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
    { text: "Cresce na empresa", icon: TrendingUp, color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"IMPACTO DIRETO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center mb-4">
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter">Vendedor Estratégico</h3>
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-2 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {impactos.map((item, i) => (
              <BigBox key={i} className={`p-8 flex items-center gap-6 ${item.border} ${item.bg} hover:scale-[1.02] transition-transform`}>
                <div className={`w-16 h-16 rounded-full ${item.bg} flex items-center justify-center border ${item.border}`}>
                  <item.icon className={item.color} size={32} />
                </div>
                <p className="text-xl md:text-2xl font-bold text-gray-100 uppercase tracking-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide65;
