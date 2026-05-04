import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { BarChart3, Users, ShoppingCart, DollarSign, TrendingUp } from 'lucide-react';

const Slide107 = () => {
  const indicadores = [
    { label: "Atendimentos", text: "Quantos clientes atendeu", icon: Users, color: "text-blue-400" },
    { label: "Vendas", text: "Quantas vendas fez", icon: ShoppingCart, color: "text-blue-500" },
    { label: "Volume", text: "Quanto vendeu", icon: DollarSign, color: "text-emerald-400" }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"INDICADOR SIMPLES DE PRODUTIVIDADE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <p className="text-xl md:text-2xl font-light text-blue-100/80 italic mb-4">"Todo vendedor precisa saber:"</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {indicadores.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5">
                <item.icon className={item.color} size={40} />
                <div className="flex flex-col gap-1">
                  <span className={`text-xs font-bold uppercase tracking-widest ${item.color}`}>{item.label}</span>
                  <p className="text-lg font-medium text-gray-100">{item.text}</p>
                </div>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-4">
            <TrendingUp className="text-blue-500" size={32} />
            <p className="text-2xl font-bold text-blue-500 uppercase tracking-tighter">
              Se não mede → <span className="text-blue-500 underline underline-offset-8">não melhora</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide107;
