import React, { useEffect, useRef } from 'react';

export const CustomCursor = () => {
  const ringRef = useRef(null);
  
  // Usar refs para las coordenadas del ratón para evitar re-renderizados continuos de React
  const mouse = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });
  
  useEffect(() => {
    // Evitar iniciar en dispositivos táctiles (móviles y tablets)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    document.body.classList.add('custom-cursor-active');

    const ring = ringRef.current;

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onMouseDown = () => {
      if (ring) {
        ring.classList.add('cursor-clicked');
      }
    };

    const onMouseUp = () => {
      if (ring) {
        ring.classList.remove('cursor-clicked');
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      // Detección de elementos interactivos (enlaces, botones, inputs, etc.)
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.interactive-item') ||
        target.closest('[role="button"]') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT';

      if (isInteractive) {
        if (ring) ring.classList.add('cursor-hovered');
      } else {
        if (ring) ring.classList.remove('cursor-hovered');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);

    // Animación de suavizado del spotlight ambiental mediante interpolación lineal (lerp)
    let animFrameId;
    const updateCursor = () => {
      // 0.12 es el factor de lag de la luz ambiental para crear un movimiento flotante ultra-fluido
      const dx = mouse.current.x - ringPos.current.x;
      const dy = mouse.current.y - ringPos.current.y;
      
      ringPos.current.x += dx * 0.12;
      ringPos.current.y += dy * 0.12;
      
      if (ring) {
        ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      
      animFrameId = requestAnimationFrame(updateCursor);
    };
    
    animFrameId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animFrameId);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  return (
    <div className="fixed inset-0 z-40 pointer-events-none select-none hidden lg:block overflow-hidden">
      {/* 
        Luz ambiental flotante (Spotlight) de fondo.
        Actúa como una linterna azul difusa que sigue al ratón de manera fluida,
        iluminando suavemente los elementos oscuros de la landing page.
      */}
      <div
        ref={ringRef}
        className="fixed rounded-full w-32 h-32 bg-gradient-to-r from-jdev-blue/15 to-blue-500/5 blur-[40px] -translate-x-1/2 -translate-y-1/2 will-change-transform cursor-ring-style"
        style={{ left: 0, top: 0, transform: 'translate3d(-200px, -200px, 0)' }}
      />
    </div>
  );
};
