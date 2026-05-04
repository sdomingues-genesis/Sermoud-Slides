import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { List, Users, UserCheck, Star, Target } from 'lucide-react';

const Slide78 = () => {
  const categorias = [
    { text: "Clientes recorrentes", icon: UserCheck },
    { text: "Profissionais (pedreiro, etc.)", icon: Users },
    { text: "Clientes grandes", icon: Star }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"LISTA DE CLIENTES FREQUENTES"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <p className="text-xl font-light text-blue-100/80 italic mb-4">"Todo vendedor deve ter sua base de dados"</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categorias.map((item, i) => (
              <BigBox key={i} className="p-8 flex flex-col items-center text-center gap-4 border-blue-500/20 bg-blue-900/5">
                <item.icon className="text-blue-400" size={40} />
                <p className="text-lg font-medium text-gray-100">{item.text}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-blue-500">
              <Target size={24} />
              <h4 className="font-bold uppercase tracking-widest text-xs">Objetivos da Lista</h4>
            </div>
            <div className="flex flex-wrap justify-around gap-4">
              {["Priorizar atendimento", "Manter contato", "Aumentar vendas"].map((text, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-lg font-light text-blue-500">{text}</span>
                </div>
              ))}
            </div>
          </BigBox>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide78;
