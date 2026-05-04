import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { PlayCircle, UserMinus, MessageSquare, ShoppingBag, ClipboardList } from 'lucide-react';

const Slide19 = () => {
  const cenarios = [
    { text: 'Cliente indeciso', icon: UserMinus, color: 'bg-orange-600' },
    { text: 'Cliente com objeção', icon: MessageSquare, color: 'bg-red-600' },
    { text: 'Cliente pronto para comprar', icon: ShoppingBag, color: 'bg-green-600' },
  ];

  const tarefas = [
    'identificar o momento',
    'usar técnica de fechamento',
    'conduzir até a decisão',
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="EXERCÍCIO PRÁTICO" hasBg={true} boxBgColor="bg-purple-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-2 w-full">
            <p className="text-center text-base md:text-lg font-semibold text-purple-100 uppercase tracking-wide">
              Simulação:
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {cenarios.map((cenario, index) => (
              <BigBox key={index} className="p-8 flex flex-col items-center text-center gap-6 border-purple-500/30 bg-purple-900/10 hover:bg-purple-900/20 transition-all">
                <div className={`p-4 ${cenario.color} rounded-2xl shadow-lg`}>
                  <cenario.icon className="text-white" size={32} />
                </div>
                <p className="text-xl font-medium text-gray-100">{cenario.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-8 w-full border-purple-500/30 bg-purple-900/15 flex flex-col md:flex-row items-start gap-6">
            <div className="shrink-0 p-3 bg-purple-600 rounded-xl">
              <ClipboardList className="text-white" size={28} />
            </div>
            <div className="flex-1 space-y-4">
              <p className="text-lg md:text-xl font-bold text-purple-200 uppercase tracking-wide">
                Cada vendedor precisa:
              </p>
              <ul className="space-y-2 text-base md:text-lg font-light text-gray-100 list-disc list-inside">
                {tarefas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide19;
