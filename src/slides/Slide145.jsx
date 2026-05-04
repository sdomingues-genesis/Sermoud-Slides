import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Search, UserCheck, MessageSquare, HelpCircle, MousePointer2, CheckCircle2, AlertCircle } from 'lucide-react';

const Slide145 = () => {
  const criterios = [
    { text: "Abordagem", icon: UserCheck },
    { text: "Postura", icon: Search },
    { text: "Comunicação", icon: MessageSquare },
    { text: "Perguntas", icon: HelpCircle },
    { text: "Condução", icon: MousePointer2 },
    { text: "Fechamento", icon: CheckCircle2 }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"O QUE AVALIAR NA PRÁTICA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {criterios.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-all group">
                <item.icon className="text-blue-500 group-hover:scale-110 transition-transform" size={28} />
                <p className="text-sm font-bold text-gray-100 uppercase tracking-widest">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-yellow-500/30 bg-yellow-900/20 flex items-center justify-center gap-4">
            <AlertCircle className="text-yellow-400 shrink-0" size={32} />
            <p className="text-xl font-bold text-yellow-100 uppercase tracking-tighter">
              Aqui você identifica <span className="text-yellow-400 underline underline-offset-8">falhas reais</span>
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide145;
