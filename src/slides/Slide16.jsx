import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxTopIcon from '../styles/structure/BoxTopIcon';
import { XCircle, MessageSquare, UserMinus, Clock, HelpCircle } from 'lucide-react';

const Slide16 = () => {
  const erros = [
    { text: 'Falar demais e não fechar', icon: MessageSquare },
    { text: 'Ter medo de parecer insistente', icon: UserMinus },
    { text: 'Não perceber o momento certo', icon: Clock },
    { text: 'Esperar o cliente decidir sozinho', icon: HelpCircle },
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title="ERROS QUE MATAM A VENDA" hasBg={true} boxBgColor="bg-red-900/60" />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {erros.map((erro, index) => (
              <BigBox key={index} className="p-6 flex items-center gap-4 border-red-500/30 bg-red-900/10 hover:bg-red-900/20 transition-all">
                <div className="p-3 bg-red-500/20 rounded-full">
                  <erro.icon className="text-red-400" size={28} />
                </div>
                <p className="text-lg md:text-xl font-light text-gray-200">{erro.text}</p>
              </BigBox>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide16;
