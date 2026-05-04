import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Store, UserCheck, HelpCircle, Package, Smartphone, HeartHandshake, Globe } from 'lucide-react';

const Slide104 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"VENDA ATIVA NA PRÁTICA"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Dentro da Loja */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-blue-400 mb-2">
                <Store size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Dentro da Loja</h3>
              </div>
              {[
                { text: "Abordar todos os clientes", icon: UserCheck },
                { text: "Identificar necessidade", icon: HelpCircle },
                { text: "Sugerir produtos", icon: Package }
              ].map((item, i) => (
                <BigBox key={i} className="p-5 border-blue-500/30 bg-blue-900/10 flex items-center gap-4">
                  <item.icon className="text-blue-400" size={24} />
                  <p className="text-lg font-medium text-gray-100">{item.text}</p>
                </BigBox>
              ))}
            </div>

            {/* Fora da Loja */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-blue-500 mb-2">
                <Globe size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Fora da Loja</h3>
              </div>
              {[
                { text: "Contato com clientes", icon: UserCheck },
                { text: "WhatsApp", icon: Smartphone },
                { text: "Pós-venda", icon: HeartHandshake }
              ].map((item, i) => (
                <BigBox key={i} className="p-5 border-blue-500/30 bg-blue-500/10 flex items-center gap-4">
                  <item.icon className="text-blue-500" size={24} />
                  <p className="text-lg font-medium text-gray-100">{item.text}</p>
                </BigBox>
              ))}
            </div>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide104;
