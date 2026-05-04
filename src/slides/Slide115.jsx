import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { BarChart3, DollarSign, ShoppingCart, TrendingUp, RefreshCcw, HelpCircle } from 'lucide-react';

const Slide115 = () => {
  const indicadores = [
    { label: "Valor Vendido", icon: DollarSign, color: "text-emerald-400" },
    { label: "Quantidade", icon: ShoppingCart, color: "text-blue-400" },
    { label: "Ticket Médio", icon: TrendingUp, color: "text-blue-500" },
    { label: "Conversão", icon: RefreshCcw, color: "text-indigo-400" }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ACOMPANHAR RESULTADOS"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={BarChart3} 
            title="Indicadores Básicos do Vendedor" 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {indicadores.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5">
                <item.icon className={item.color} size={32} />
                <p className="text-sm font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.label}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold text-blue-500 uppercase tracking-widest text-center mb-2">Perguntas de Autoavaliação:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "Quanto eu vendi hoje?",
                "Estou perto da minha meta?",
                "O que posso melhorar?"
              ].map((text, i) => (
                <BigBox key={i} className="p-5 border-blue-500/20 bg-white/5 flex items-center gap-4 italic h-full">
                  <HelpCircle className="text-blue-500 shrink-0" size={20} />
                  <p className="text-base font-light text-gray-200">"{text}"</p>
                </BigBox>
              ))}
            </div>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide115;
