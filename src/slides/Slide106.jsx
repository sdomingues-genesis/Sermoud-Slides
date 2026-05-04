import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { AlertTriangle, ListFilter, UserX, Rocket, ShieldAlert } from 'lucide-react';

const Slide106 = () => {
  const erros = [
    { text: "Trabalhar sem prioridade", icon: ListFilter },
    { text: "Fazer só o básico", icon: UserX },
    { text: "Não acompanhar resultado", icon: ShieldAlert },
    { text: "Falta de iniciativa", icon: Rocket }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ERROS QUE DESTROEM PRODUTIVIDADE"} hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <AlertTriangle className="text-red-500 mx-auto mb-4" size={64} />
            <p className="text-xl font-light text-red-200 uppercase tracking-widest">Inimigos da Alta Performance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {erros.map((item, i) => (
              <BigBox key={i} className="p-6 border-red-500/20 bg-red-900/5 flex items-center gap-5 group hover:bg-red-900/10 transition-all">
                <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-red-400" size={28} />
                </div>
                <p className="text-lg font-medium text-gray-200">{item.text}</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide106;
