import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import { Dumbbell, Eye, AlertCircle, TrendingUp, Users } from 'lucide-react';

const Slide66 = () => {
  return (
    <div
      className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    >
      <TitleHeader title={"EXERCÍCIO PRÁTICO"} hasBg={true} />
      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-8">
          
          <BoxIconTitle 
            icon={Dumbbell} 
            title="Dinâmica de Observação" 
            iconBgColor="bg-orange-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BigBox className="p-6 border-orange-500/20 bg-orange-900/5 flex flex-col items-center text-center gap-4">
              <Eye className="text-orange-400" size={32} />
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs">Ação</h4>
              <p className="text-lg font-light text-gray-200">Observar loja (simulação)</p>
            </BigBox>

            <BigBox className="p-6 border-orange-500/20 bg-orange-900/5 flex flex-col items-center text-center gap-4">
              <AlertCircle className="text-orange-400" size={32} />
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs">Identificar</h4>
              <ul className="text-gray-200 font-light space-y-1">
                <li>Oportunidades</li>
                <li>Falhas</li>
                <li>Melhorias</li>
              </ul>
            </BigBox>

            <BigBox className="p-6 border-orange-500/20 bg-orange-900/5 flex flex-col items-center text-center gap-4">
              <Users className="text-orange-400" size={32} />
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs">Conclusão</h4>
              <p className="text-lg font-light text-gray-200">Discutir com o time</p>
            </BigBox>
          </div>

        </FadeIn>
      </div>
    </div>
  );
};

export default Slide66;
