import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { MessageSquare, ThumbsUp, TrendingUp, RefreshCcw, Zap } from 'lucide-react';

const Slide146 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"FEEDBACK — PARTE MAIS IMPORTANTE"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={MessageSquare} 
            title="Após cada simulação, reflita:" 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-4 group">
              <ThumbsUp className="text-emerald-400 group-hover:scale-110 transition-transform" size={40} />
              <p className="text-xl font-light text-gray-100 italic">"O que foi bom?"</p>
            </BigBox>

            <BigBox className="p-8 border-yellow-500/30 bg-yellow-900/10 flex flex-col items-center text-center gap-4 group">
              <TrendingUp className="text-yellow-400 group-hover:scale-110 transition-transform" size={40} />
              <p className="text-xl font-light text-gray-100 italic">"O que pode melhorar?"</p>
            </BigBox>

            <BigBox className="p-8 border-blue-500/30 bg-blue-900/10 flex flex-col items-center text-center gap-4 group">
              <RefreshCcw className="text-blue-400 group-hover:rotate-180 transition-transform duration-700" size={40} />
              <p className="text-xl font-light text-gray-100 italic">"O que faria diferente?"</p>
            </BigBox>
          </div>

          <div className="flex justify-center">
            <BigBox className="px-10 py-6 border-blue-500/30 bg-blue-500/20 flex items-center gap-6 group">
              <Zap className="text-blue-500 animate-pulse" size={40} />
              <p className="text-2xl font-bold text-blue-500 uppercase tracking-tighter">
                Feedback gera <span className="text-blue-500 underline underline-offset-8">evolução rápida</span>
              </p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide146;
