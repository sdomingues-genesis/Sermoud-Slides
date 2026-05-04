import React from 'react';
import ReactDOM from 'react-dom/client';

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

// Função para limpar e normalizar texto
const cleanText = (text) => {
  if (!text) return '';
  
  // Remove espaços em branco excessivos, mas preserva quebras de linha e espaços simples
  let cleaned = text
    .replace(/[ \t]{2,}/g, ' ') // Múltiplos espaços/tabs viram um espaço (mantém espaços simples)
    .replace(/[ \t]*\n[ \t]*/g, '\n') // Normaliza quebras de linha
    .replace(/\n{3,}/g, '\n\n') // Múltiplas quebras viram no máximo duas
    .trim();
  
  return cleaned;
};

// Função para extrair texto de um elemento
const extractTextFromElement = (element) => {
  if (!element) return '';
  
  const clone = element.cloneNode(true);
  
  // Remove elementos script, style, etc.
  const scripts = clone.querySelectorAll('script, style, noscript');
  scripts.forEach(el => el.remove());
  
  // Coleta textos e imagens de forma ordenada
  const parts = [];
  
  // Função recursiva para processar elementos
  const processNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim();
      if (text) {
        parts.push(text);
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      // Se for imagem, adiciona formato especial
      if (node.tagName === 'IMG') {
        const alt = node.getAttribute('alt');
        if (alt && alt.trim()) {
          parts.push(`[${alt.trim()}]`);
        }
      } else {
        // Processa filhos recursivamente
        Array.from(node.childNodes).forEach(processNode);
      }
    }
  };
  
  // Processa todos os nós
  Array.from(clone.childNodes).forEach(processNode);
  
  // Junta as partes com espaços
  let text = parts.join(' ');
  
  // Adiciona espaço no final se houver texto
  if (text.trim()) {
    text = text.trim() + ' ';
  }
  
  return cleanText(text);
};

// Função principal para exportar slides em TXT
export const exportSlidesToTXT = async (onProgress) => {
  try {
    const slides = getAllSlides();
    
    if (slides.length === 0) {
      throw new Error('Nenhum slide encontrado para exportar');
    }
    
    // Cria container oculto para renderização
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.style.width = '1920px';
    container.style.height = '1080px';
    container.style.overflow = 'hidden';
    document.body.appendChild(container);
    
    // Cria root do React para renderizar slides
    const root = ReactDOM.createRoot(container);
    
    // Array para armazenar textos extraídos
    const slidesText = [];
    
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
      
      // Renderiza o slide no container
      root.render(React.createElement(SlideComponent));
      
      // Aguarda um pouco para o React renderizar
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Extrai texto do container
      const slideText = extractTextFromElement(container);
      
      // Adiciona ao array
      slidesText.push({
        index,
        fileName,
        text: slideText
      });
    }
    
    // Limpa o container
    root.unmount();
    document.body.removeChild(container);
    
    // Monta o conteúdo do arquivo TXT
    let txtContent = '';
    
    slidesText.forEach(({ index, fileName, text }) => {
      txtContent += `${fileName.replace('.jsx', '')} (Slide ${index})\n`;
      if (text.trim()) {
        txtContent += text.trim() + '\n';
      }
      txtContent += '\n';
    });
    
    // Remove linha vazia extra no final
    txtContent = txtContent.trimEnd();
    
    // Cria blob e faz download
    const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'apresentacao.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return { success: true, totalSlides: slides.length };
    
  } catch (error) {
    console.error('Erro ao exportar TXT:', error);
    throw error;
  }
};
