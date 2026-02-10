import React from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import BoxIconTitle from '../styles/structure/BoxIconTitle';
import BigBox from '../styles/structure/BigBox';
import FadeIn from '../styles/animations/FadeIn';
import { Compass } from 'lucide-react';

const Slide4 = () => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

      <TitleHeader title="Visão de Contribuição" />

      <div className="overflow-y-auto w-full flex items-center justify-center py-4 md:py-0 flex-1">
        <FadeIn duration={800} className="relative z-10 w-full max-w-3xl px-4">
          <BigBox className="p-6 md:p-10">
            <div className="flex flex-col items-center text-center mb-6">
              <BoxIconTitle icon={Compass} title="Compromisso com a empresa" iconSize={40} iconSizeMobile={32} iconColor="text-white" iconBgColor="bg-teal-600" className="mb-6" />
            </div>
            <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed mb-4 md:mb-6">
              Este plano reflete o compromisso com a empresa não apenas na execução operacional, mas na estruturação de um crescimento sustentável e organizado.
            </p>
            <p className="text-sm md:text-lg lg:text-xl font-light text-gray-200 leading-relaxed">
              Busca alinhar tráfego, tecnologia e processos às demandas reais do negócio, ao mesmo tempo em que desenvolve liderança, visão estratégica, autonomia do time e excelência técnica dentro do núcleo.
            </p>
          </BigBox>
        </FadeIn>
      </div>
    </div>
  );
};

export default Slide4;
