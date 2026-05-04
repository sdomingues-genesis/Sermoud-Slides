import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { User, UserPlus, HelpCircle, Search, Package, CheckCircle2, MessageSquare } from 'lucide-react';

const Slide64 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"EXEMPLO PRÁTICO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-6">
          
          <BigBox className="p-6 border-amber-500/30 bg-amber-950/20 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-amber-400">
              <MessageSquare size={20} />
              <span className="font-bold uppercase tracking-widest text-xs">Cenário</span>
            </div>
            <p className="text-xl font-light text-gray-100 italic">Cliente entra sem saber o que quer</p>
          </BigBox>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BigBox className="p-8 border-red-500/20 bg-red-900/5 flex flex-col items-center text-center gap-4">
              <User className="text-red-400" size={48} />
              <h4 className="font-bold text-red-400 uppercase tracking-widest text-xs">Vendedor Comum</h4>
              <p className="text-2xl font-bold text-gray-300 uppercase tracking-tighter">Espera</p>
            </BigBox>

            <BigBox className="p-8 border-emerald-500/30 bg-emerald-900/10 flex flex-col items-center text-center gap-6">
              <UserPlus className="text-emerald-400" size={48} />
              <h4 className="font-bold text-emerald-400 uppercase tracking-widest text-xs">Vendedor Inteligente</h4>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { text: "Aborda", icon: MessageSquare },
                  { text: "Investiga", icon: Search },
                  { text: "Identifica", icon: HelpCircle },
                  { text: "Vende", icon: CheckCircle2 }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                    <item.icon size={14} className="text-emerald-400" />
                    <span className="text-xs font-bold text-emerald-100 uppercase">{item.text}</span>
                  </div>
                ))}
              </div>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide64;
