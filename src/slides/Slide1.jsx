import React from 'react';
import FadeIn from '../styles/animations/FadeIn';

const Slide1 = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>

      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0">
      <FadeIn duration={1000} className="z-10 text-center w-full max-w-full px-2">
        <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-2 md:mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500 drop-shadow-lg">
          Plano de Ação<br />Tráfego | Tech
        </h1>
        <FadeIn delay={500} duration={1000}>
          <h2 className="text-sm md:text-xl lg:text-2xl xl:text-3xl font-light tracking-widest uppercase text-gray-300 px-2 mb-6 md:mb-10">
            Fev – Abr | 2026
          </h2>
          <p className="text-sm md:text-base text-gray-400 font-light">Sanjay Raynsford</p>
          <p className="text-xs md:text-sm text-gray-500 font-light">Marketing — Tecnologia & Inovação</p>
        </FadeIn>
      </FadeIn>
      </div>
    </div>
  );
};

export default Slide1;
