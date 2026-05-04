import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Zap, UserCheck, Heart, ShieldCheck, XCircle, AlertCircle, Sparkles } from 'lucide-react';

const Slide127 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ENERGIA NO ATENDIMENTO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter flex items-center justify-center gap-3">
              <Sparkles className="text-yellow-400" /> Cliente sente energia <Sparkles className="text-yellow-400" />
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vendedor Alta Performance */}
            <BigBox className="p-8 border-yellow-500/30 bg-yellow-900/10 flex flex-col gap-6">
              <div className="flex items-center gap-3 text-yellow-400">
                <Zap size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Alta Performance</h3>
              </div>
              <div className="space-y-4">
                {[
                  { text: "Tem postura", icon: UserCheck },
                  { text: "Demonstra interesse", icon: Heart },
                  { text: "Fala com segurança", icon: ShieldCheck },
                  { text: "Se conecta com o cliente", icon: Sparkles }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-gray-100">
                    <item.icon className="text-yellow-400 shrink-0" size={24} />
                    <p className="text-lg font-medium">{item.text}</p>
                  </div>
                ))}
              </div>
            </BigBox>

            {/* Vendedor Sem Energia */}
            <BigBox className="p-8 border-red-500/20 bg-red-900/5 flex flex-col gap-6 opacity-80">
              <div className="flex items-center gap-3 text-red-400">
                <XCircle size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Sem Energia</h3>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {["Frio", "Desinteressado", "Mecânico"].map((text, i) => (
                    <span key={i} className="bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20 text-red-200 font-bold uppercase tracking-widest text-sm">
                      {text}
                    </span>
                  ))}
                </div>
                <div className="mt-4 p-6 bg-red-500/10 rounded-xl border border-red-500/20 flex items-center gap-4">
                  <AlertCircle className="text-red-400 shrink-0" size={32} />
                  <p className="text-xl font-light text-red-200 italic">"Isso afasta o cliente"</p>
                </div>
              </div>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide127;
