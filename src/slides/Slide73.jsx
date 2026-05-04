import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Database, User, Phone, Tag, History, Target } from 'lucide-react';

const Slide73 = () => {
  const campos = [
    { label: "Nome", icon: User },
    { label: "Telefone (WhatsApp)", icon: Phone },
    { label: "Tipo de cliente", icon: Tag },
    { label: "Histórico de compra", icon: History }
  ];

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"CADASTRO DE CLIENTES"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Database} 
            title="Informações Essenciais" 
            iconBgColor="bg-blue-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campos.map((item, i) => (
              <BigBox key={i} className="p-5 flex items-center gap-4 border-blue-500/20 bg-blue-900/5">
                <item.icon className="text-blue-400" size={24} />
                <p className="text-lg font-light text-gray-200">{item.label}</p>
              </BigBox>
            ))}
          </div>

          <BigBox className="p-6 border-blue-500/30 bg-blue-500/20 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-blue-500">
              <Target size={24} />
              <h4 className="font-bold uppercase tracking-widest text-xs">Objetivos do Cadastro</h4>
            </div>
            <div className="flex flex-wrap gap-3">
              {["Manter contato", "Oferecer novas soluções", "Criar relacionamento"].map((text, i) => (
                <div key={i} className="bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20 text-sm font-medium text-blue-500">
                  {text}
                </div>
              ))}
            </div>
          </BigBox>

          <p className="text-center text-sm font-bold text-red-400 uppercase tracking-widest">
            Quem não tem cadastro, perde venda futura
          </p>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide73;
