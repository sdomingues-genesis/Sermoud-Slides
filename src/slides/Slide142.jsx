import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Search, HelpCircle, ArrowRightLeft, Sparkles, UserCheck, RefreshCcw } from 'lucide-react';

const Slide142 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CLIENTE QUE SÓ PESQUISA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Perfil */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-blue-400 mb-2">
                <Search size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Perfil do Cliente</h3>
              </div>
              {[
                { text: "Pergunta muito", icon: HelpCircle },
                { text: "Não decide na hora", icon: Search },
                { text: "Compara tudo", icon: ArrowRightLeft }
              ].map((item, i) => (
                <BigBox key={i} className="p-5 border-blue-500/20 bg-blue-900/5 flex items-center gap-4 group">
                  <item.icon className="text-blue-400 group-hover:scale-110 transition-transform" size={24} />
                  <p className="text-lg font-light text-gray-300 italic">{item.text}</p>
                </BigBox>
              ))}
            </div>

            {/* Objetivo do Vendedor */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-blue-500 mb-2">
                <Sparkles size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Objetivo do Vendedor</h3>
              </div>
              <div className="space-y-3">
                {[
                  { text: "Gerar valor", icon: Sparkles },
                  { text: "Criar conexão", icon: UserCheck },
                  { text: "Plantar retorno", icon: RefreshCcw }
                ].map((item, i) => (
                  <BigBox key={i} className="p-5 border-blue-500/30 bg-blue-500/10 flex items-center gap-4 group hover:bg-blue-500/20 transition-all">
                    <item.icon className="text-blue-500 group-hover:rotate-12 transition-transform" size={24} />
                    <p className="text-xl font-medium text-gray-100 uppercase tracking-tight">{item.text}</p>
                  </BigBox>
                ))}
              </div>
            </div>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide142;
