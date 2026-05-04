import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { ArrowUpCircle, ShieldCheck } from 'lucide-react';

const Slide40 = () => {
  const comparacoes = [
    { text: 'Produto básico → produto mais durável' },
    { text: 'Produto simples → produto mais completo' },
  ];

  const frases = [
    '“Esse aqui é mais barato, mas esse outro resolve melhor”',
    '“Esse tem mais durabilidade”',
    '“Esse é o mais usado pelos profissionais”',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="VENDA DE UPGRADE — UPSELL" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col items-center gap-6 md:gap-8">
          <BoxIconTitle
            icon={ArrowUpCircle}
            title="Versão melhor do produto"
            iconBgColor="bg-purple-600"
            className="w-full md:w-2/3"
          />

          <p className="text-center text-lg md:text-xl font-light text-purple-100/90 max-w-2xl">
            Oferecer uma versão melhor do produto
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {comparacoes.map((c, i) => (
              <BigBox
                key={i}
                className="p-5 border-purple-500/30 bg-purple-900/15 flex items-center justify-center text-center"
              >
                <p className="text-sm md:text-base font-medium text-gray-100 leading-snug">{c.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 w-full md:items-stretch">
            {frases.map((f, i) => (
              <BigBox
                key={i}
                className="h-full min-h-0 py-3 px-3 md:py-4 md:px-4 border-purple-500/25 bg-purple-900/10 flex items-center justify-center text-center"
              >
                <p className="text-xs md:text-sm font-light text-white italic leading-snug">{f}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-5 md:p-6 border-blue-500/35 bg-blue-500/20 w-full flex items-center justify-center gap-4">
            <ShieldCheck className="text-blue-500 shrink-0" size={36} />
            <p className="text-center text-base md:text-lg font-semibold text-blue-500">
              Cliente compra segurança, não só preço
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide40;
