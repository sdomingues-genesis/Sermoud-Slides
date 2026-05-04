import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Users, User, Store, MessageSquare, RefreshCcw, ArrowRight } from 'lucide-react';

const Slide144 = () => {
  const passos = [
    { text: "Dividir em duplas", icon: Users },
    { text: "Vendedor / Cliente", icon: User },
    { text: "Criar cenário", icon: Store },
    { text: "Executar", icon: MessageSquare },
    { text: "Trocar papéis", icon: RefreshCcw }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"COMO FAZER A SIMULAÇÃO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col gap-10">
          
          <div className="flex flex-wrap justify-center items-center gap-4">
            {passos.map((item, i) => (
              <React.Fragment key={i}>
                <BigBox className="w-40 h-40 p-4 flex flex-col items-center justify-center text-center gap-3 border-blue-500/20 bg-blue-900/5 group hover:bg-blue-900/10 transition-all">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon className="text-blue-400" size={24} />
                  </div>
                  <p className="text-xs font-bold text-gray-100 uppercase tracking-tight leading-tight">{item.text}</p>
                </BigBox>
                {i < passos.length - 1 && (
                  <div className="hidden xl:flex items-center">
                    <ArrowRight className="text-blue-500/30" size={20} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xl font-light text-blue-200 italic">"O treino é o que torna o difícil em automático."</p>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide144;
