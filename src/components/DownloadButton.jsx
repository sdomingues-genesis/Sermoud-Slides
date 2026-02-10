import { useState, useRef, useEffect } from 'react';
import { Download, FileText, File, Loader2 } from 'lucide-react';
import { exportSlidesToPDF } from '../utils/pdfExporter';
import { exportSlidesToTXT } from '../utils/txtExporter';

const DownloadButton = ({ isFooterVisible, isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isGeneratingTXT, setIsGeneratingTXT] = useState(false);
  const [pdfProgress, setPdfProgress] = useState(null);
  const [txtProgress, setTxtProgress] = useState(null);
  const popupRef = useRef(null);
  const buttonRef = useRef(null);
  const timeoutRef = useRef(null);

  // Fecha o popup quando o footer esconde
  useEffect(() => {
    if (!isFooterVisible) {
      setIsOpen(false);
    }
  }, [isFooterVisible]);

  // Limpa timeout quando o popup fecha
  useEffect(() => {
    if (!isOpen && timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [isOpen]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMouseLeave = () => {
    if (isOpen) {
      timeoutRef.current = setTimeout(() => {
        setIsOpen(false);
      }, 3000);
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleDownloadPDF = async () => {
    setIsOpen(false);
    setIsGeneratingPDF(true);
    setPdfProgress({ current: 0, total: 0 });
    
    try {
      await exportSlidesToPDF((progress) => {
        setPdfProgress(progress);
      });
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Erro ao gerar PDF. Por favor, tente novamente.');
    } finally {
      setIsGeneratingPDF(false);
      setPdfProgress(null);
    }
  };

  const handleDownloadTXT = async () => {
    setIsOpen(false);
    setIsGeneratingTXT(true);
    setTxtProgress({ current: 0, total: 0 });
    
    try {
      await exportSlidesToTXT((progress) => {
        setTxtProgress(progress);
      });
    } catch (error) {
      console.error('Erro ao gerar TXT:', error);
      alert('Erro ao gerar TXT. Por favor, tente novamente.');
    } finally {
      setIsGeneratingTXT(false);
      setTxtProgress(null);
    }
  };

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => !isGeneratingPDF && !isGeneratingTXT && setIsOpen(!isOpen)}
        disabled={isGeneratingPDF || isGeneratingTXT}
        className={`${isMobile ? 'p-2' : 'p-3'} rounded-lg bg-gray-800/50 transition-colors duration-200 flex items-center gap-2 ${
          isGeneratingPDF || isGeneratingTXT
            ? 'text-teal-500 cursor-wait'
            : 'hover:bg-teal-500/20 text-gray-300 hover:text-teal-500'
        }`}
        aria-label={isGeneratingPDF ? 'Gerando PDF...' : isGeneratingTXT ? 'Gerando TXT...' : 'Baixar apresentação'}
      >
        {(isGeneratingPDF || isGeneratingTXT) ? (
          <Loader2 size={isMobile ? 20 : 24} className="animate-spin" />
        ) : (
          <Download size={isMobile ? 20 : 24} />
        )}
      </button>

      {isOpen && (
        <div
          ref={popupRef}
          className={`absolute bottom-full mb-2 bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-[60] ${
            isMobile ? 'left-0 right-0 min-w-[200px] max-w-[calc(100vw-2rem)]' : 'right-0 min-w-[200px]'
          }`}
        >
          <button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            className={`w-full px-4 py-3 flex items-center gap-3 text-left transition-colors duration-200 ${
              isGeneratingPDF
                ? 'text-gray-500 cursor-not-allowed'
                : 'text-gray-300 hover:bg-teal-500/20 hover:text-teal-500'
            }`}
          >
            {isGeneratingPDF ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>
                  {pdfProgress
                    ? `Gerando PDF (${pdfProgress.current}/${pdfProgress.total})...`
                    : 'Gerando PDF...'}
                </span>
              </>
            ) : (
              <>
                <File size={20} />
                <span>Baixar em PDF</span>
              </>
            )}
          </button>
          
          <div className="h-px bg-gray-700"></div>
          
          <button
            onClick={handleDownloadTXT}
            disabled={isGeneratingTXT}
            className={`w-full px-4 py-3 flex items-center gap-3 text-left transition-colors duration-200 ${
              isGeneratingTXT
                ? 'text-gray-500 cursor-not-allowed'
                : 'text-gray-300 hover:bg-teal-500/20 hover:text-teal-500'
            }`}
          >
            {isGeneratingTXT ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>
                  {txtProgress
                    ? `Gerando TXT (${txtProgress.current}/${txtProgress.total})...`
                    : 'Gerando TXT...'}
                </span>
              </>
            ) : (
              <>
                <FileText size={20} />
                <span>Baixar em TXT</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default DownloadButton;
