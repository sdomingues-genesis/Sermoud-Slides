import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { AlertTriangle, XCircle, Ghost, ZapOff, ShieldAlert } from 'lucide-react';

const Slide147 = () => {
  const erros = [
    { text: "Não levar a sério", icon: Ghost },
    { text: "Fazer de forma superficial", icon: ZapOff },
    { text: "Não aplicar técnica", icon: XCircle }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ERROS COMUNS NA SIMULAÇÃO"} hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <AlertTriangle className="text-red-500 mx-auto mb-4 animate-pulse" size={64} />
            <p className="text-xl font-light text-red-200 uppercase tracking-widest">Evite esses comportamentos</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {erros.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-6 border-red-500/20 bg-red-900/5 group hover:bg-red-900/10 transition-all">
                <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-red-400" size={32} />
                </div>
                <p className="text-lg font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-emerald-500/30 bg-emerald-900/20 flex items-center justify-center gap-4">
            <ShieldAlert className="text-emerald-400 shrink-0" size={32} />
            <p className="text-2xl font-bold text-emerald-100 uppercase tracking-tighter">
              Trate como <span className="text-emerald-400 underline underline-offset-8">venda real</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide147;
