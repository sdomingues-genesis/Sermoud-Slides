import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BG_SLIDES_URL } from '../assets/branding';

// Importa dinamicamente todos os arquivos de slide
const slideModules = import.meta.glob('../slides/*.jsx', { eager: true });

// Função auxiliar para obter todos os slides ordenados alfabeticamente
const getAllSlides = () => {
  const slides = [];
  
  Object.keys(slideModules).forEach(path => {
    // Extrai o nome do arquivo do path (ex: ../slides/Slide16.jsx -> Slide16.jsx)
    const fileName = path.split('/').pop();
    const match = fileName.match(/(?:slide|Slide)(\d+)([a-z])?\.jsx$/i);
    
    if (match) {
      const base = parseInt(match[1], 10);
      const suffix = (match[2] || '').toLowerCase();
      const suffixOrder = suffix.length === 0 ? 0 : suffix.charCodeAt(0) - 96;
      const originalNumber = base * 1000 + suffixOrder;
      const module = slideModules[path];
      const SlideComponent = module.default;
      
      if (SlideComponent) {
        slides.push({
          fileName,
          originalNumber,
          component: SlideComponent,
        });
      }
    }
  });
  
  // Ordena alfabeticamente pelo nome do arquivo
  slides.sort((a, b) => a.fileName.localeCompare(b.fileName, undefined, { numeric: true, sensitivity: 'base' }));
  
  // Adiciona índice sequencial (1, 2, 3, ...)
  return slides.map((slide, index) => ({
    ...slide,
    index: index + 1,
  }));
};

// Função para aguardar o carregamento de imagens (otimizada)
const waitForImages = (element) => {
  return new Promise((resolve) => {
    const images = element.querySelectorAll('img');
    
    if (images.length === 0) {
      // Se não há imagens, aguarda apenas um tempo mínimo para renderização
      setTimeout(resolve, 100);
      return;
    }
    
    let loadedCount = 0;
    let hasError = false;
    const maxWaitTime = 2000; // Timeout máximo de 2 segundos
    const startTime = Date.now();
    
    const checkComplete = () => {
      loadedCount++;
      const elapsed = Date.now() - startTime;
      
      // Se todas as imagens carregaram ou passou o timeout máximo
      if (loadedCount >= images.length || elapsed >= maxWaitTime) {
        setTimeout(resolve, 100); // Pequeno delay para garantir renderização
      }
    };
    
    // Aguarda imagens <img> com timeout
    images.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        checkComplete();
      } else {
        const timeout = setTimeout(() => {
          checkComplete();
        }, maxWaitTime);
        
        img.onload = () => {
          clearTimeout(timeout);
          checkComplete();
        };
        img.onerror = () => {
          clearTimeout(timeout);
          checkComplete(); // Continua mesmo se houver erro
        };
      }
    });
    
    // Timeout de segurança
    setTimeout(() => {
      resolve();
    }, maxWaitTime + 200);
  });
};

// Função para pré-carregar imagem de background
const preloadBackgroundImage = (url) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
};

// Função principal para exportar slides em PDF
export const exportSlidesToPDF = async (onProgress) => {
  try {
    const slides = getAllSlides();
    
    if (slides.length === 0) {
      throw new Error('Nenhum slide encontrado para exportar');
    }
    
    // Pré-carrega a imagem de background uma vez
    const backgroundImageUrl = BG_SLIDES_URL;
    try {
      await preloadBackgroundImage(backgroundImageUrl);
    } catch (error) {
      console.warn('Erro ao pré-carregar background image:', error);
    }
    
    // Dimensões fixas 16:9 (1920x1080) para slides
    const slideWidth = 1920;
    const slideHeight = 1080;
    
    // Cria container oculto para renderização com dimensões fixas 16:9
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.style.width = `${slideWidth}px`;
    container.style.height = `${slideHeight}px`;
    container.style.overflow = 'hidden';
    container.style.backgroundColor = 'transparent';
    container.style.margin = '0';
    container.style.padding = '0';
    document.body.appendChild(container);
    
    // Adiciona estilo CSS para garantir que slides ocupem 100% do container
    const style = document.createElement('style');
    style.setAttribute('data-pdf-export', 'true');
    style.textContent = `
      .pdf-export-container > * {
        min-height: ${slideHeight}px !important;
        height: ${slideHeight}px !important;
        width: ${slideWidth}px !important;
      }
    `;
    document.head.appendChild(style);
    
    // Cria root do React para renderizar slides
    const root = ReactDOM.createRoot(container);
    
    // Cria PDF com dimensões customizadas 16:9 (1920x1080 em mm)
    // 1920px = 508mm, 1080px = 285.75mm (assumindo 96 DPI: 1px = 0.264583mm)
    const pdfWidthMM = 508; // 1920px em mm
    const pdfHeightMM = 285.75; // 1080px em mm
    
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: [pdfWidthMM, pdfHeightMM]
    });
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    // Processa cada slide
    for (let i = 0; i < slides.length; i++) {
      const { index, component: SlideComponent, fileName } = slides[i];
      
      // Atualiza progresso
      if (onProgress) {
        onProgress({
          current: i + 1,
          total: slides.length,
          slideNumber: index
        });
      }
      
      // Renderiza o slide no container com wrapper que força dimensões exatas
      // O wrapper inclui o background image e garante que o slide ocupe exatamente o container
      const SlideWrapper = () => {
        return React.createElement('div', {
          style: {
            width: `${slideWidth}px`,
            height: `${slideHeight}px`,
            position: 'relative',
            overflow: 'hidden',
            display: 'block',
            backgroundColor: 'transparent'
          },
          className: 'pdf-export-container'
        }, 
          React.createElement('div', {
            style: {
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url(${backgroundImageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              zIndex: 0
            }
          }),
          React.createElement('div', {
            style: {
              position: 'relative',
              zIndex: 1,
              width: '100%',
              height: '100%'
            }
          }, React.createElement(SlideComponent))
        );
      };
      
      root.render(React.createElement(SlideWrapper));
      
      // Aguarda renderização do React (reduzido)
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Aguarda carregamento de imagens (otimizado)
      await waitForImages(container);
      
      // Captura o slide com html2canvas
      // Usa exatamente as dimensões do container para evitar faixas pretas
      const canvas = await html2canvas(container, {
        scale: 1.5, // Qualidade balanceada (reduzido de 2 para melhor performance)
        useCORS: true,
        allowTaint: true, // Permite imagens de outros domínios
        backgroundColor: null, // Transparente - o fundo do slide será capturado
        logging: false,
        width: slideWidth,
        height: slideHeight,
        windowWidth: slideWidth,
        windowHeight: slideHeight,
        x: 0,
        y: 0,
        removeContainer: false,
        imageTimeout: 5000, // Timeout para imagens
        onclone: (clonedDoc) => {
          // Garante que o background seja visível no clone
          const clonedContainer = clonedDoc.querySelector('.pdf-export-container');
          if (clonedContainer) {
            clonedContainer.style.width = `${slideWidth}px`;
            clonedContainer.style.height = `${slideHeight}px`;
          }
        }
      });
      
      // Converte canvas para imagem
      const imgData = canvas.toDataURL('image/png', 1.0);
      
      // Adiciona nova página (exceto na primeira)
      if (i > 0) {
        pdf.addPage();
      }
      
      // Calcula as dimensões corretas baseadas no canvas
      // O canvas deve ter exatamente 2x as dimensões do slide (scale: 2)
      const expectedCanvasWidth = slideWidth * 2;
      const expectedCanvasHeight = slideHeight * 2;
      
      // Garante que a imagem ocupe exatamente toda a página sem distorção
      // Usa as dimensões exatas do PDF para preencher completamente
      pdf.addImage(
        imgData, 
        'PNG', 
        0, 
        0, 
        pdfWidth, 
        pdfHeight,
        undefined,
        'FAST' // Modo rápido de renderização
      );
    }
    
    // Limpa o container e estilos
    root.unmount();
    document.body.removeChild(container);
    const styleElement = document.querySelector('style[data-pdf-export]');
    if (styleElement) {
      document.head.removeChild(styleElement);
    }
    
    // Salva o PDF
    pdf.save('apresentacao.pdf');
    
    return { success: true, totalSlides: slides.length };
    
  } catch (error) {
    console.error('Erro ao exportar PDF:', error);
    throw error;
  }
};
