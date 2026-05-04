import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Users, UserX, TrendingUp, TrendingDown } from 'lucide-react';

const Slide91 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"EFEITO MULTIPLICADOR"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-6 group">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <TrendingUp className="text-emerald-400" size={40} />
              </div>
              <p className="text-2xl font-light text-gray-100 italic">
                1 cliente <span className="text-emerald-400 font-bold uppercase">satisfeito</span> pode trazer <span className="text-emerald-400 font-bold text-4xl">5</span>
              </p>
            </BigBox>

            <BigBox className="p-8 border-red-500/30 bg-red-900/10 flex flex-col items-center text-center gap-6 group">
              <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30 group-hover:scale-110 transition-transform">
                <TrendingDown className="text-red-400" size={40} />
              </div>
              <p className="text-2xl font-light text-gray-100 italic">
                1 cliente <span className="text-red-400 font-bold uppercase">mal atendido</span> afasta <span className="text-red-400 font-bold text-4xl">10</span>
              </p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide91;
