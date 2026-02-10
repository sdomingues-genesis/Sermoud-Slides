import React from 'react';
import FadeIn from '../styles/animations/FadeIn';
import { Heart } from 'lucide-react';

const Slide19 = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 flex flex-col min-h-[100vh]">

      <div className="flex-1 overflow-y-auto w-full flex items-center justify-center py-4 md:py-0">
        <FadeIn className="relative z-10 text-center w-full max-w-4xl">
          <div className="p-4 md:p-12 border-y border-white/10 bg-white/5 backdrop-blur-sm">
            <h1 className="text-2xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 uppercase tracking-tight text-white px-2">Obrigado!</h1>
            <p className="text-sm md:text-lg lg:text-xl text-gray-300 font-light px-2 leading-relaxed">
              Tecnologia bem aplicada não cria apenas sistemas.<br className="hidden md:block" />
              Cria clareza, velocidade e crescimento sustentável.
            </p>
          </div>
          <p className="text-gray-400 font-light text-sm md:text-base mt-4 md:mt-6">Sanjay Raynsford | Conectando Marketing, Tecnologia & Inovação</p>
        </FadeIn>
      </div>

      <div className="flex-shrink-0 pt-4 md:pt-6 pb-2 md:pb-4 flex justify-center">
        <p className="text-white font-light text-xs md:text-sm flex items-center justify-center gap-1.5">
          <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 text-teal-400 fill-teal-400" />
          Feito com GêSlides
        </p>
      </div>
    </div>
  );
};

export default Slide19;
