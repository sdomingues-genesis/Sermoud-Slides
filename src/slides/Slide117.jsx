import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { TrendingUp, ShieldCheck, UserCheck, Zap, XCircle, AlertCircle } from 'lucide-react';

const Slide117 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"MENTALIDADE DE CRESCIMENTO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-6xl px-4 flex flex-col gap-8">
          
          <div className="text-center">
            <p className="text-xl md:text-2xl font-light text-gray-300 italic">
              Resultado não depende só da loja. <span className="text-blue-500 font-bold uppercase">Depende do vendedor.</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mentalidade Forte */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-emerald-400 mb-2">
                <UserCheck size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Mentalidade Forte</h3>
              </div>
              {[
                { text: "Não dá desculpa", icon: ShieldCheck },
                { text: "Assume responsabilidade", icon: UserCheck },
                { text: "Busca melhorar", icon: TrendingUp },
                { text: "Aprende com erro", icon: Zap }
              ].map((item, i) => (
                <BigBox key={i} className="p-4 border-emerald-500/30 bg-emerald-900/10 flex items-center gap-4">
                  <item.icon className="text-emerald-400" size={20} />
                  <p className="text-base font-medium text-gray-100">{item.text}</p>
                </BigBox>
              ))}
            </div>

            {/* Vendedor Limitado */}
            <div className="flex flex-col gap-4 opacity-70">
              <div className="flex items-center gap-3 text-red-400 mb-2">
                <XCircle size={28} />
                <h3 className="font-bold uppercase tracking-widest text-lg">Vendedor Limitado</h3>
              </div>
              {[
                "Culpa o movimento",
                "Culpa o preço",
                "Culpa o cliente"
              ].map((text, i) => (
                <BigBox key={i} className="p-4 border-red-500/20 bg-red-900/5 flex items-center gap-4">
                  <AlertCircle className="text-red-400" size={20} />
                  <p className="text-base font-light text-gray-400 italic">{text}</p>
                </BigBox>
              ))}
            </div>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide117;
