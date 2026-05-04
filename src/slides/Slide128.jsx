import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { ShieldCheck, XCircle, HelpCircle, UserCheck, Search, MessageSquare } from 'lucide-react';

const Slide128 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"RESPONSABILIDADE PELO RESULTADO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col md:flex-row gap-8">
          
          {/* Frases Erradas */}
          <div className="flex-1 flex flex-col gap-4 opacity-70">
            <div className="flex items-center gap-3 text-red-400 mb-2">
              <XCircle size={28} />
              <h3 className="font-bold uppercase tracking-widest text-lg">Sem Desculpas</h3>
            </div>
            {[
              "\"A loja está fraca\"",
              "\"O cliente não quis\"",
              "\"Tá difícil vender\""
            ].map((text, i) => (
              <BigBox key={i} className="p-5 border-red-500/20 bg-red-900/5 flex items-center gap-4 italic group">
                <div className="w-2 h-2 rounded-full bg-red-500/40 group-hover:scale-150 transition-transform" />
                <p className="text-lg font-light text-gray-400">{text}</p>
              </BigBox>
            ))}
          </div>

          <div className="hidden md:flex items-center justify-center">
            <div className="w-px h-full bg-white/10" />
          </div>

          {/* Postura Correta */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <UserCheck size={28} />
              <h3 className="font-bold uppercase tracking-widest text-lg">Postura Correta</h3>
            </div>
            {[
              { text: "O que eu posso melhorar?", icon: Search },
              { text: "Onde eu perdi essa venda?", icon: HelpCircle },
              { text: "Como posso fazer melhor?", icon: ShieldCheck }
            ].map((item, i) => (
              <BigBox key={i} className="p-5 border-emerald-500/30 bg-emerald-900/10 flex items-center gap-4 group hover:bg-emerald-900/20 transition-all">
                <item.icon className="text-emerald-400 group-hover:rotate-12 transition-transform" size={24} />
                <p className="text-lg font-medium text-gray-100">"{item.text}"</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide128;
