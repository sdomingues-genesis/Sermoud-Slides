import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { AlertTriangle, ShieldCheck, Heart, CheckCircle2, Zap } from 'lucide-react';

const Slide141 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CLIENTE DIFÍCIL"} hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Perfil */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-red-400 mb-2">
                <AlertTriangle size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Perfil do Cliente</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {["Impaciente", "Questionador", "Resistente"].map((text, i) => (
                  <BigBox key={i} className="px-6 py-4 border-red-500/20 bg-red-900/5 text-red-200 font-bold uppercase tracking-widest text-sm">
                    {text}
                  </BigBox>
                ))}
              </div>
            </div>

            {/* Objetivo do Vendedor */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-emerald-400 mb-2">
                <ShieldCheck size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Objetivo do Vendedor</h3>
              </div>
              <div className="space-y-3">
                {[
                  { text: "Manter postura", icon: ShieldCheck },
                  { text: "Controlar emoção", icon: Heart },
                  { text: "Resolver com calma", icon: CheckCircle2 }
                ].map((item, i) => (
                  <BigBox key={i} className="p-4 border-emerald-500/30 bg-emerald-900/10 flex items-center gap-4">
                    <item.icon className="text-emerald-400" size={24} />
                    <p className="text-lg font-medium text-gray-100 uppercase tracking-tight">{item.text}</p>
                  </BigBox>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-4">
            <BigBox className="inline-flex items-center gap-4 px-8 py-4 border-blue-500/30 bg-blue-900/20">
              <Zap className="text-blue-400" size={32} />
              <p className="text-xl font-light text-blue-100 italic">"O desafio é manter o profissionalismo sob pressão."</p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide141;
