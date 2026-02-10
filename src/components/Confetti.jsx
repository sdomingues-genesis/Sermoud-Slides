import { useEffect, useRef } from 'react';

const Confetti = ({ trigger }) => {
  const canvasRef = useRef(null);
  const allConfettiRef = useRef([]);
  const animationIdRef = useRef(null);

  useEffect(() => {
    if (!trigger || trigger === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Escolhe um ponto aleatório na tela (evitando as bordas extremas)
    const margin = 100;
    const randomX = margin + Math.random() * (canvas.width - 2 * margin);
    const randomY = margin + Math.random() * (canvas.height - 2 * margin);
    
    const confettiCount = 150;
    const colors = ['#14b8a6', '#0d9488', '#5eead4', '#2dd4bf', '#99f6e4'];

    // Cria novas partículas a partir do ponto aleatório
    const newConfetti = [];
    for (let i = 0; i < confettiCount; i++) {
      const angle = (Math.PI * 2 * i) / confettiCount;
      const speed = Math.random() * 3 + 2;
      newConfetti.push({
        x: randomX,
        y: randomY,
        r: Math.random() * 6 + 4,
        d: Math.random() * confettiCount,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.floor(Math.random() * 10) - 10,
        tiltAngleIncrement: Math.random() * 0.07 + 0.05,
        tiltAngle: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        startTime: Date.now(),
      });
    }

    // Adiciona novas partículas às existentes
    allConfettiRef.current = [...allConfettiRef.current, ...newConfetti];
    
    // Reinicia a animação se estiver parada
    if (!animationIdRef.current) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const now = Date.now();
        allConfettiRef.current = allConfettiRef.current.filter((c) => {
          const elapsed = now - c.startTime;
          return elapsed < 5000;
        });

        if (allConfettiRef.current.length > 0) {
          allConfettiRef.current.forEach((c) => {
            ctx.beginPath();
            ctx.lineWidth = c.r / 2;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r);
            ctx.stroke();

            c.tiltAngle += c.tiltAngleIncrement;
            c.y += c.vy + (Math.cos(c.d) + 3 + c.r / 2) / 2;
            c.x += c.vx + Math.sin(c.d);
            c.tilt = Math.sin(c.tiltAngle - c.r / 2) * 10;
          });

          animationIdRef.current = requestAnimationFrame(draw);
        } else {
          animationIdRef.current = null;
        }
      };
      
      draw();
    }
  }, [trigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();
      // Remove partículas antigas e atualiza as ativas
      allConfettiRef.current = allConfettiRef.current.filter((c) => {
        const elapsed = now - c.startTime;
        return elapsed < 5000; // 5 segundos de duração
      });

      if (allConfettiRef.current.length > 0) {
        allConfettiRef.current.forEach((c) => {
          ctx.beginPath();
          ctx.lineWidth = c.r / 2;
          ctx.strokeStyle = c.color;
          ctx.moveTo(c.x + c.tilt + c.r, c.y);
          ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r);
          ctx.stroke();

          c.tiltAngle += c.tiltAngleIncrement;
          c.y += c.vy + (Math.cos(c.d) + 3 + c.r / 2) / 2;
          c.x += c.vx + Math.sin(c.d);
          c.tilt = Math.sin(c.tiltAngle - c.r / 2) * 10;
        });

        animationIdRef.current = requestAnimationFrame(draw);
      }
    };

    // Inicia a animação
    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100]"
      style={{ position: 'fixed' }}
    />
  );
};

export default Confetti;
