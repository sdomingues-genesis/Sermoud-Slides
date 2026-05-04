import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Sparkles, User, Store, PartyPopper } from 'lucide-react';

const Slide45b = () => {
  const acoesVendedor = [
    'Indica o chuveiro ideal',
    'Sugere resistência extra',
    'Sugere fita veda rosca',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="EXEMPLO COMPLETO DE VENDA" hasBg={true} boxBgColor="bg-amber-900/55" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col gap-5 md:gap-6">


          <BigBox className="p-5 md:p-6 border-amber-500/35 bg-amber-950/25 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-amber-200/90">
              <User className="shrink-0" size={22} />
              <span className="text-xs uppercase tracking-widest font-bold text-amber-500/70">Cliente</span>
            </div>
            <p className="text-lg md:text-2xl font-light text-white pl-1 md:pl-8 border-l-4 border-amber-400/60">
              &ldquo;Quero um chuveiro&rdquo;
            </p>
          </BigBox>

          <BigBox className="p-5 md:p-6 border-blue-500/35 bg-blue-500/20 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-blue-500/90">
              <Store className="shrink-0" size={22} />
              <span className="text-xs uppercase tracking-widest font-bold text-blue-500/70">Vendedor</span>
            </div>
            <ul className="space-y-2 md:space-y-3 text-base md:text-lg font-light text-gray-100 list-disc list-inside md:pl-2">
              {acoesVendedor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base font-light text-blue-500/95 italic border-t border-blue-500/20 pt-4">
              &ldquo;Assim você já sai com tudo e evita dor de cabeça depois&rdquo;
            </p>
          </BigBox>

          <BigBox className="p-5 md:p-6 border-emerald-500/40 bg-emerald-950/25 flex items-center gap-4">
            <PartyPopper className="text-emerald-400 shrink-0" size={32} />
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-emerald-500/70 mb-1">Resultado</p>
              <p className="text-base md:text-lg font-semibold text-emerald-100">
                Venda maior + cliente satisfeito
              </p>
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide45b;
