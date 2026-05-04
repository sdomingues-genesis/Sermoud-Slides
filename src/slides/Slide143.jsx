import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ShoppingCart, Zap, CheckCircle2, DollarSign, ArrowRightCircle, TrendingUp } from 'lucide-react';

const Slide143 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CLIENTE PRONTO PARA COMPRAR"} hasBg={true} boxBgColor="bg-emerald-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Perfil */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-emerald-400 mb-2">
                <ShoppingCart size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Perfil do Cliente</h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { text: "Objetivo", icon: Target },
                  { text: "Direto", icon: ArrowRightCircle },
                  { text: "Já decidido", icon: CheckCircle2 }
                ].map((item, i) => (
                  <BigBox key={i} className="p-5 border-emerald-500/20 bg-emerald-900/5 flex items-center gap-4 group">
                    <item.icon className="text-emerald-400 group-hover:scale-110 transition-transform" size={24} />
                    <p className="text-xl font-bold text-gray-100 uppercase tracking-tight">{item.text}</p>
                  </BigBox>
                ))}
              </div>
            </div>

            {/* Objetivo do Vendedor */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-blue-400 mb-2">
                <Zap size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Objetivo do Vendedor</h3>
              </div>
              <div className="space-y-3">
                {[
                  { text: "Não perder tempo", icon: Zap },
                  { text: "Fechar rápido", icon: CheckCircle2 },
                  { text: "Aumentar ticket", icon: TrendingUp }
                ].map((item, i) => (
                  <BigBox key={i} className="p-5 border-blue-500/30 bg-blue-900/10 flex items-center gap-4 group hover:bg-blue-900/20 transition-all">
                    <item.icon className="text-blue-400 group-hover:rotate-12 transition-transform" size={24} />
                    <p className="text-xl font-medium text-gray-100 uppercase tracking-tight">{item.text}</p>
                  </BigBox>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-4">
            <BigBox className="inline-flex items-center gap-4 px-8 py-4 border-emerald-500/30 bg-emerald-900/20">
              <DollarSign className="text-emerald-400" size={32} />
              <p className="text-xl font-bold text-emerald-100 uppercase tracking-tighter">Oportunidade de Venda Garantida!</p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

import { Target } from 'lucide-react';
export default Slide143;
