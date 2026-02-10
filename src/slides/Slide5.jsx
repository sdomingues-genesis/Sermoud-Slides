import React, { useState } from 'react';
import TitleHeader from '../styles/structure/TitleHeader';
import SlideIn from '../styles/animations/SlideIn';
import FadeIn from '../styles/animations/FadeIn';
import { Sparkles, FolderOpen, Zap, Target, Lightbulb, Users, BarChart3 } from 'lucide-react';

const valores = [
  { nome: 'Capricho', desc: 'Entregas bem pensadas, bem acabadas e com atenção aos detalhes.', icon: Sparkles, color: 'teal' },
  { nome: 'Organização', desc: 'Processos claros, prioridades definidas e rotinas bem estabelecidas.', icon: FolderOpen, color: 'teal' },
  { nome: 'Velocidade', desc: 'Agilidade com responsabilidade, sem comprometer qualidade.', icon: Zap, color: 'blue' },
  { nome: 'Propósito', desc: 'Soluções úteis, aplicáveis e mensuráveis no dia a dia do negócio.', icon: Target, color: 'blue' },
  { nome: 'Inovação', desc: 'Criatividade aplicada à resolução de problemas reais.', icon: Lightbulb, color: 'teal' },
  { nome: 'Comunidade', desc: 'Colaboração e integração entre setores e núcleos.', icon: Users, color: 'blue' },
  { nome: 'Dados', desc: 'Decisões baseadas em evidências, métricas e indicadores.', icon: BarChart3, color: 'teal' },
];

const Slide5 = () => {
  const [revealed, setRevealed] = useState({});
  const borderMap = { blue: 'border-l-blue-500', teal: 'border-l-teal-500' };
  const bgMap = { blue: 'bg-blue-500/20', teal: 'bg-teal-500/20' };
  const iconColorMap = { blue: 'text-blue-400', teal: 'text-teal-400' };

  const toggle = (nome) => setRevealed((prev) => ({ ...prev, [nome]: !prev[nome] }));

  return (
    <div className="w-full h-full relative overflow-hidden bg-transparent text-white p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col min-h-0" style={{ minHeight: '100vh' }}>

      <TitleHeader title="Valores do Núcleo" className="flex-shrink-0 mt-12 md:mt-0" />
      <p className="text-center text-teal-400/90 text-sm md:text-lg font-medium mb-4 md:mb-6">Princípios que guiam Tráfego & Tech</p>

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col justify-center items-center relative z-10 py-4">
        <div className="w-full max-w-5xl mx-auto flex-shrink-0 flex flex-col gap-4 md:gap-6">
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {valores.slice(0, 3).map((v, index) => {
              const Icon = v.icon;
              const isOpen = revealed[v.nome];
              const bgClass = bgMap[v.color] ?? 'bg-teal-500/20';
              const iconClass = iconColorMap[v.color] ?? 'text-teal-400';
              const borderClass = isOpen ? (borderMap[v.color] ?? 'border-l-teal-500') : 'border-l-transparent';
              return (
                <SlideIn key={v.nome} direction="up" delay={150 + index * 80} className="h-full">
                  <button
                    type="button"
                    onClick={() => toggle(v.nome)}
                    className={`w-full h-[140px] md:h-[160px] bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 border-l-4 ${borderClass} hover:bg-white/10 transition-all text-left flex flex-col items-center justify-center p-3 cursor-pointer`}
                  >
                    <div className={`p-2 rounded-full flex-shrink-0 ${bgClass} mb-1 md:mb-2`}>
                      <Icon className={`w-5 h-5 md:w-6 md:h-6 ${iconClass}`} />
                    </div>
                    {isOpen && (
                      <FadeIn className="w-full text-center min-h-0 overflow-hidden">
                        <p className="font-bold text-white text-xs md:text-sm">{v.nome}</p>
                        <p className="text-gray-400 text-xs font-light mt-0.5 line-clamp-2">{v.desc}</p>
                      </FadeIn>
                    )}
                  </button>
                </SlideIn>
              );
            })}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {valores.slice(3, 7).map((v, index) => {
              const Icon = v.icon;
              const isOpen = revealed[v.nome];
              const bgClass = bgMap[v.color] ?? 'bg-teal-500/20';
              const iconClass = iconColorMap[v.color] ?? 'text-teal-400';
              const borderClass = isOpen ? (borderMap[v.color] ?? 'border-l-teal-500') : 'border-l-transparent';
              return (
                <SlideIn key={v.nome} direction="up" delay={200 + index * 80} className="h-full">
                  <button
                    type="button"
                    onClick={() => toggle(v.nome)}
                    className={`w-full h-[140px] md:h-[160px] bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 border-l-4 ${borderClass} hover:bg-white/10 transition-all text-left flex flex-col items-center justify-center p-3 cursor-pointer`}
                  >
                    <div className={`p-2 rounded-full flex-shrink-0 ${bgClass} mb-1 md:mb-2`}>
                      <Icon className={`w-5 h-5 md:w-6 md:h-6 ${iconClass}`} />
                    </div>
                    {isOpen && (
                      <FadeIn className="w-full text-center min-h-0 overflow-hidden">
                        <p className="font-bold text-white text-xs md:text-sm">{v.nome}</p>
                        <p className="text-gray-400 text-xs font-light mt-0.5 line-clamp-2">{v.desc}</p>
                      </FadeIn>
                    )}
                  </button>
                </SlideIn>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide5;
