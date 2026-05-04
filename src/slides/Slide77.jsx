import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { MessageSquare, Smartphone, Zap, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

const Slide77 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CONTATO VIA WHATSAPP"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-6">
          
          <BoxIconTitle 
            icon={Smartphone} 
            title="A Ferramenta mais Poderosa" 
            iconBgColor="bg-emerald-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { text: "Não ser invasivo", icon: AlertCircle },
              { text: "Ser útil", icon: Zap },
              { text: "Ser profissional", icon: ShieldCheck }
            ].map((item, i) => (
              <div key={i} className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 text-center text-emerald-100 font-bold uppercase text-xs tracking-widest">
                {item.text}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {[
              "Chegou aquele produto que você procurava",
              "Tem promoção nesse item que você já comprou",
              "Se precisar de algo, posso separar pra você"
            ].map((text, i) => (
              <BigBox key={i} className="p-4 border-emerald-500/20 bg-emerald-950/20 flex items-center gap-4 italic">
                <MessageSquare className="text-emerald-400 shrink-0" size={20} />
                <p className="text-lg font-light text-gray-200">"{text}"</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-4 border-red-500/30 bg-red-900/10 flex items-center justify-center gap-4">
            <AlertCircle className="text-red-400" size={24} />
            <p className="text-sm font-bold text-red-100 uppercase tracking-widest">Não virar spam — Sempre gerar valor</p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide77;
