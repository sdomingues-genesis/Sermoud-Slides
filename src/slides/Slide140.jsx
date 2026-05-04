import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { HelpCircle, MousePointer2, MessageSquare, UserCheck, Search } from 'lucide-react';

const Slide140 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CLIENTE INDECISO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Perfil */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-blue-400 mb-2">
                <HelpCircle size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Perfil do Cliente</h3>
              </div>
              {[
                "Não sabe o que quer",
                "Pede opinião",
                "Fica em dúvida"
              ].map((text, i) => (
                <BigBox key={i} className="p-5 border-blue-500/20 bg-blue-900/5 flex items-center gap-4 italic group">
                  <div className="w-2 h-2 rounded-full bg-blue-500/40 group-hover:scale-150 transition-transform" />
                  <p className="text-lg font-light text-gray-300">{text}</p>
                </BigBox>
              ))}
            </div>

            {/* Objetivo do Vendedor */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-blue-500 mb-2">
                <UserCheck size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Objetivo do Vendedor</h3>
              </div>
              <BigBox className="p-6 border-blue-500/30 bg-blue-500/10 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <Search className="text-blue-500" size={32} />
                  <p className="text-xl font-medium text-gray-100 uppercase tracking-tight">Fazer Perguntas</p>
                </div>
                <div className="h-px w-full bg-blue-500/20" />
                <div className="flex items-center gap-4">
                  <MousePointer2 className="text-blue-500" size={32} />
                  <p className="text-xl font-medium text-gray-100 uppercase tracking-tight">Conduzir Decisão</p>
                </div>
              </BigBox>
            </div>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide140;
