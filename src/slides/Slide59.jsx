import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { User, UserPlus, ShieldAlert, CheckCircle2, MessageSquare } from 'lucide-react';

const Slide59 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"EXEMPLO — MARGEM NA PRÁTICA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-6">
          
          <BigBox className="p-6 border-amber-500/30 bg-amber-950/20 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-amber-400">
              <MessageSquare size={20} />
              <span className="font-bold uppercase tracking-widest text-xs">Cenário</span>
            </div>
            <p className="text-xl font-light text-gray-100 italic">Cliente: "Quero o mais barato"</p>
          </BigBox>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-6 border-red-500/20 bg-red-900/5 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-red-400">
                <User size={24} />
                <span className="font-bold uppercase tracking-widest text-xs">Vendedor Comum</span>
              </div>
              <p className="text-lg font-light text-gray-300 leading-relaxed">
                Entrega o mais barato sem questionar ou agregar valor.
              </p>
            </BigBox>

            <BigBox className="p-6 border-emerald-500/30 bg-emerald-900/10 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-emerald-400">
                <UserPlus size={24} />
                <span className="font-bold uppercase tracking-widest text-xs">Vendedor Inteligente</span>
              </div>
              <p className="text-lg font-light text-gray-100 leading-relaxed">
                Mostra opção melhor, explica benefício, conduz para produto mais rentável.
              </p>
            </BigBox>
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-900/10 flex items-center gap-5">
            <CheckCircle2 className="text-blue-400 shrink-0" size={32} />
            <p className="text-base font-light text-gray-200">
              <span className="text-blue-400 font-bold uppercase block text-xs mb-1">Conclusão</span>
              Não é enganar o cliente. É direcionar para a melhor escolha (para ele e para a empresa).
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide59;
