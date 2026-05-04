import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Dumbbell, Package, PlusCircle, ArrowUpCircle, CheckCircle2, Repeat } from 'lucide-react';

const Slide45d = () => {
  const acoes = [
    { text: 'Sugerir complemento', icon: PlusCircle },
    { text: 'Sugerir upgrade', icon: ArrowUpCircle },
    { text: 'Fechar', icon: CheckCircle2 },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="EXERCÍCIO PRÁTICO" hasBg={true} boxBgColor="bg-orange-900/55" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col gap-5 md:gap-6">
          <BoxIconTitle
            icon={Dumbbell}
            title="Simulação"
            iconBgColor="bg-orange-600"
            className="w-full md:w-2/3 mx-auto"
          />

          <BigBox className="p-5 md:p-6 border-orange-500/35 bg-orange-950/20 flex items-start gap-4">
            <Package className="text-orange-300 shrink-0 mt-0.5" size={26} />
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-orange-500/70 mb-2">Cenário</p>
              <p className="text-lg md:text-xl font-medium text-white">Cliente compra 1 produto</p>
            </div>
          </BigBox>

          <BigBox className="p-5 md:p-6 border-orange-500/30 bg-white/5 flex flex-col gap-4">
            <p className="text-sm uppercase tracking-widest font-bold text-orange-400/90">Vendedor deve</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
              {acoes.map((a) => (
                <div
                  key={a.text}
                  className="flex flex-col items-center text-center gap-3 p-4 rounded-xl border border-orange-500/25 bg-orange-950/15"
                >
                  <a.icon className="text-orange-300" size={28} />
                  <p className="text-sm md:text-base font-medium text-gray-100 leading-snug">{a.text}</p>
                </div>
              ))}
            </div>
          </BigBox>

          <BigBox className="p-5 md:p-6 border-cyan-500/35 bg-cyan-950/20 flex items-center gap-4">
            <Repeat className="text-cyan-400 shrink-0" size={30} />
            <p className="text-base md:text-lg font-semibold text-cyan-50">Treinar até ficar natural</p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide45d;
