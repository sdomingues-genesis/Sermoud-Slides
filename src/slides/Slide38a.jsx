import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import FadeIn from '../styles/animations/FadeIn';
import { TrendingUp } from 'lucide-react';

const Slide38a = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="flex-1 flex flex-col items-center justify-center overflow-y-auto py-4 md:py-0">
        <FadeIn duration={800} className="w-full max-w-5xl px-4 flex flex-col items-center gap-8">
          <TrendingUp size={80} className="text-blue-500 mb-2 animate-pulse" />
          <TitleHeader
            title="3. AUMENTO DE TICKET MÉDIO (UPSELL E CROSS SELL"
            hasBg={false}
            className="scale-100 md:scale-105"
          />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide38a;
