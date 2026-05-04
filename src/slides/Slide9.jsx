import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIcon from '../styles/structure/BoxIcon';
import { Quote } from 'lucide-react';

const Slide9 = () => {
  const frases = [
    '“Pelo que você me falou, esse aqui é o ideal…”',
    '“Esse resolve exatamente o que você precisa…”',
    '“Esse aqui vai evitar problema na sua obra…”',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="TRANSIÇÃO PARA O FECHAMENTO" hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col gap-6">
          <p className="text-center text-sm md:text-lg uppercase tracking-widest text-blue-300/90 font-medium">
            Frases que levam ao fechamento:
          </p>
          <div className="grid grid-cols-1 gap-6">
            {frases.map((frase, index) => (
              <BigBox key={index} className="p-8 flex items-start gap-6 border-blue-500/30 bg-blue-900/10 hover:bg-blue-900/20 transition-all group">
                <BoxIcon icon={Quote} size={50} bgColor="bg-blue-500/20" iconColor="text-blue-400" rounded="full" className="group-hover:scale-110 transition-transform" />
                <p className="text-xl md:text-3xl font-light text-gray-100 italic leading-relaxed">
                  {frase}
                </p>
              </BigBox>
            ))}
          </div>
          <p className="text-center text-base md:text-xl font-light text-blue-100/90 leading-relaxed pt-2">
            Você cria segurança antes de fechar
          </p>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide9;
