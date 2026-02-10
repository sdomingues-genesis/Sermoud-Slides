import { useState, useRef, useEffect } from 'react';

/**
 * Componente LightHover - Spotlight Effect
 * Adiciona um efeito de brilho arredondado que segue o cursor do mouse dentro do elemento.
 * Adaptado para o projeto: luz em teal-500 (#14b8a6).
 *
 * @param {React.ReactNode} children - Elementos filhos que terão o efeito de spotlight
 * @param {string} className - Classes CSS adicionais para o container
 * @param {number} size - Tamanho do spotlight em pixels (padrão: 200)
 * @param {number} blur - Intensidade do blur em pixels (padrão: 20)
 */
function LightHover({ children, className = '', size = 200, blur = 20 }) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const containerRef = useRef(null);
    const rafId = useRef(null);

    // teal-500: rgb(20, 184, 166)
    const tealGlow = 'radial-gradient(circle, rgba(20, 184, 166, 0.5) 0%, rgba(20, 184, 166, 0.25) 40%, transparent 70%)';

    const handleMouseMove = (e) => {
        if (!containerRef.current) return;

        if (rafId.current) {
            cancelAnimationFrame(rafId.current);
        }

        rafId.current = requestAnimationFrame(() => {
            const rect = containerRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            setMousePosition({ x, y });
        });
    };

    const handleMouseEnter = () => {
        setIsHovering(true);
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        if (rafId.current) {
            cancelAnimationFrame(rafId.current);
        }
    };

    useEffect(() => {
        return () => {
            if (rafId.current) {
                cancelAnimationFrame(rafId.current);
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`relative overflow-hidden ${className}`}
        >
            {isHovering && (
                <div
                    className="absolute rounded-full pointer-events-none will-change-transform"
                    style={{
                        left: `${mousePosition.x}px`,
                        top: `${mousePosition.y}px`,
                        width: `${size}px`,
                        height: `${size}px`,
                        transform: 'translate(-50%, -50%)',
                        background: tealGlow,
                        filter: `blur(${blur}px)`,
                        zIndex: 1,
                    }}
                />
            )}

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}

export default LightHover;
