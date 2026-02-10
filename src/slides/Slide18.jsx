import React, { useState } from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import SlideIn from '../styles/animations/SlideIn';
import { CheckCircle, Circle } from 'lucide-react';

const items = [
  '3 SaaS em produção e documentados',
  'GêTudo ativo em pelo menos 3 setores',
  'Feedback positivo de 2 ou mais líderes',
  'Roadmap anual aprovado',
  'KPIs monitorados e utilizados na tomada de decisão',
  'Rotina ativa de acompanhamento',
  'Evolução comprovada do assistente',
  'Processos de tráfego definidos e organizados',
  'Integração afinada entre leads e Comercial',
  'Avaliação da necessidade de criação da cadeira de gestor de tráfego',
];

const Slide18 = () => {
  const [checked, setChecked] = useState({});
  const toggle = (i) => setChecked((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 md:p-12" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <TitleHeader title="Indicadores de Sucesso" />
      <p className="text-center text-teal-400/90 text-sm md:text-lg font-medium mb-4 md:mb-6">Resultados Esperados</p>

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col justify-center relative z-10 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 w-full max-w-4xl mx-auto">
          {items.map((text, i) => {
            const isChecked = checked[i];
            return (
              <SlideIn key={i} direction="up" delay={150 + i * 80}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className={`w-full flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-2xl border transition-all duration-300 text-left cursor-pointer ${
                    isChecked
                      ? 'bg-teal-500/20 border-teal-500/50 hover:bg-teal-500/30'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {isChecked ? (
                    <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-teal-400 flex-shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 md:w-8 md:h-8 text-gray-500 flex-shrink-0" />
                  )}
                  <p className={`text-sm md:text-base font-light ${isChecked ? 'text-white' : 'text-gray-400'}`}>
                    {text}
                  </p>
                </button>
              </SlideIn>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Slide18;
