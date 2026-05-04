import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { MessageSquare, Phone, Gift, HeartHandshake, CheckCircle2 } from 'lucide-react';

const Slide74 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"PEDIR CONTATO DE FORMA NATURAL"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <p className="text-xl font-light text-red-400 uppercase tracking-widest mb-2">Evite o erro</p>
            <BigBox className="inline-block p-4 border-red-500/20 bg-red-900/5 italic text-gray-400">
              "Não pedir de forma fria ou mecânica"
            </BigBox>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                text: "Posso salvar seu contato pra te avisar de promoções?", 
                icon: Gift,
                sub: "Foco em oportunidade"
              },
              { 
                text: "Se precisar de algo, posso te atender direto pelo WhatsApp", 
                icon: Phone,
                sub: "Foco em conveniência"
              }
            ].map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col gap-4 border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-all">
                <item.icon className="text-blue-500" size={32} />
                <p className="text-xl font-light text-gray-100 leading-tight">"{item.text}"</p>
                <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mt-auto">{item.sub}</span>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-900/20 flex items-center justify-center gap-4">
            <CheckCircle2 className="text-blue-400" size={32} />
            <p className="text-xl font-bold text-blue-100 uppercase tracking-tighter">
              Sempre com benefício para o cliente
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide74;
