import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { MessageSquare, CheckCircle2, HeartHandshake, HelpCircle, UserPlus } from 'lucide-react';

const Slide75 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"PÓS-VENDA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={HeartHandshake} 
            title="O Diferencial Competitivo" 
            iconBgColor="bg-indigo-600"
          />

          <BigBox className="p-6 border-indigo-500/20 bg-indigo-900/5 text-center">
            <p className="text-xl md:text-2xl font-light text-indigo-100">
              Aqui poucos fazem — e é onde você <span className="text-indigo-400 font-bold uppercase">ganha o cliente</span>.
            </p>
          </BigBox>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { text: "Acompanhar depois da compra", icon: MessageSquare },
              { text: "Ver se deu certo", icon: CheckCircle2 },
              { text: "Se colocar à disposição", icon: UserPlus }
            ].map((item, i) => (
              <BigBox key={i} className="p-6 flex flex-col items-center text-center gap-4 border-indigo-500/20 bg-white/5">
                <item.icon className="text-indigo-400" size={32} />
                <p className="text-sm font-light text-gray-200 leading-relaxed">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              "Deu tudo certo com o produto?",
              "Precisando, estou por aqui",
              "Se tiver qualquer dúvida, me chama"
            ].map((text, i) => (
              <BigBox key={i} className="p-4 border-indigo-500/10 bg-indigo-950/20 flex flex-col items-center text-center gap-3 italic h-full">
                <HelpCircle className="text-indigo-400 shrink-0" size={20} />
                <p className="text-base font-light text-gray-200 leading-snug">"{text}"</p>
              </BigBox>
            ))}
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide75;
