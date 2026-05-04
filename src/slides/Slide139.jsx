import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Target, UserCheck, HelpCircle, CheckCircle, ShieldAlert, Rocket } from 'lucide-react';

const Slide139 = () => {
  const objetivos = [
    { text: "Treinar abordagem", icon: UserCheck },
    { text: "Treinar perguntas", icon: HelpCircle },
    { text: "Treinar fechamento", icon: CheckCircle },
    { text: "Treinar objeções", icon: ShieldAlert }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"OBJETIVO DAS SIMULAÇÕES"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {objetivos.map((item, i) => (
              <BigBox key={i} className="p-6 border-blue-500/20 bg-blue-900/5 flex items-center gap-5 group hover:bg-blue-900/10 transition-all">
                <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="text-blue-400" size={28} />
                </div>
                <p className="text-lg font-medium text-gray-100">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-8 border-blue-500/30 bg-blue-500/20 flex items-center justify-center gap-6">
            <Rocket className="text-blue-500 animate-bounce" size={48} />
            <p className="text-2xl font-bold text-blue-500 uppercase tracking-tighter">
              Criar <span className="text-blue-500">Segurança Total</span> no Vendedor
            </p>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide139;
