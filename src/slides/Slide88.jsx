import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Clock, ShoppingBag, Truck, Wrench, MessageSquare, CheckCircle2 } from 'lucide-react';

const Slide88 = () => {
  const momentos = [
    { text: "Após a compra", icon: ShoppingBag },
    { text: "Após a entrega", icon: Truck },
    { text: "Após instalação/uso", icon: Wrench }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"ACOMPANHAMENTO DA VENDA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Clock} 
            title="O Momento do Destaque" 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {momentos.map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5">
                <item.icon className="text-blue-400" size={32} />
                <p className="text-lg font-medium text-gray-100">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {[
              "Deu tudo certo com o produto?",
              "Conseguiu instalar tranquilo?",
              "Precisando de algo, me chama"
            ].map((text, i) => (
              <BigBox key={i} className="p-4 border-blue-500/10 bg-white/5 flex items-center gap-4 italic">
                <MessageSquare className="text-blue-500 shrink-0" size={20} />
                <p className="text-lg font-light text-gray-200">"{text}"</p>
              </BigBox>
            ))}
          </div>

          <p className="text-center text-sm font-bold text-blue-400 uppercase tracking-widest">
            A maioria não faz — por isso quem faz se destaca
          </p>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide88;
