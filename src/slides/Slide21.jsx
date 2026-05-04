import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import FadeIn from '../styles/animations/FadeIn';
import { MessageSquare } from 'lucide-react';

const Slide21 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <div className="flex-1 flex flex-col items-center justify-center overflow-y-auto py-4 md:py-0">
        <FadeIn duration={800} className="w-full max-w-5xl px-4 flex flex-col items-center gap-8">
          <MessageSquare size={80} className="text-red-400 mb-2 animate-pulse" />
          <TitleHeader title="2. COMO LIDAR COM OBJEÇÕES" hasBg={false} className="scale-110" />
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide21;
