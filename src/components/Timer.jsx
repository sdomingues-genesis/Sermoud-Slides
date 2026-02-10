import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, X } from 'lucide-react';
import Tooltip, { TooltipsTimer } from './TooltipsTimer';
import { useTimer } from '../context/TimerContext';

const Timer = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0); // tempo em segundos
  const intervalRef = useRef(null);
  const { toggleTimer } = useTimer();

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
  };

  const handlePlay = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
  };

  const handleClose = () => {
    setIsRunning(false);
    setTime(0);
    toggleTimer();
  };

  return (
    <div className="fixed top-4 left-4 bg-gray-900/90 backdrop-blur-sm rounded-lg border border-gray-700 p-4 z-50 shadow-xl">
      <div className="flex flex-col items-center gap-3">
        {/* Display do tempo */}
        <div className="text-2xl font-mono text-teal-500 text-center">
          {formatTime(time)}
        </div>

        {/* Botões de controle */}
        <div className="flex items-center gap-2">
          {/* Botão Play/Pause */}
          {!isRunning ? (
            <Tooltip text={TooltipsTimer.play}>
              <button
                onClick={handlePlay}
                className="p-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-500 transition-colors duration-200"
                aria-label="Play"
              >
                <Play size={20} fill="currentColor" />
              </button>
            </Tooltip>
          ) : (
            <Tooltip text={TooltipsTimer.pause}>
              <button
                onClick={handlePause}
                className="p-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-500 transition-colors duration-200"
                aria-label="Pause"
              >
                <Pause size={20} fill="currentColor" />
              </button>
            </Tooltip>
          )}

          {/* Botão Fechar/Zerar */}
          {time === 0 ? (
            <Tooltip text={TooltipsTimer.close}>
              <button
                onClick={handleClose}
                className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors duration-200"
                aria-label="Fechar"
              >
                <X size={18} />
              </button>
            </Tooltip>
          ) : (
            <Tooltip text={TooltipsTimer.reset}>
              <button
                onClick={handleStop}
                className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors duration-200"
                aria-label="Zerar"
              >
                <Square size={18} />
              </button>
            </Tooltip>
          )}
        </div>
      </div>
    </div>
  );
};

export default Timer;
