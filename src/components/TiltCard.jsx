import React, { useState, useRef } from 'react';

export const TiltCard = ({ children, className = '', maxRotation = 10 }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Calcular mouse X e Y dentro de la tarjeta
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setCoords({ x, y });
    
    // Calcular porcentajes de posición (de -0.5 a 0.5)
    const px = (x / rect.width) - 0.5;
    const py = (y / rect.height) - 0.5;
    
    // Calcular ángulos de rotación en 3D
    const rotateX = -py * maxRotation; // Eje vertical invertido
    const rotateY = px * maxRotation;
    
    setRotate({ x: rotateX, y: rotateY });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-2xl transition-all duration-300 ease-out tilt-card-wrapper ${className}`}
      style={{
        transform: isHovered 
          ? `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(1.02)` 
          : 'rotateX(0deg) rotateY(0deg) scale(1)',
        transformStyle: 'preserve-3d',
        boxShadow: isHovered 
          ? '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 25px rgba(26, 110, 255, 0.15)' 
          : '0 8px 30px rgba(0, 0, 0, 0.2)',
      }}
    >
      {/* Halo de luz de neón magnético que sigue al cursor dentro de la tarjeta */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 220px at ${coords.x}px ${coords.y}px, rgba(26, 110, 255, 0.16), transparent)`,
        }}
      />
      
      {/* Contenedor del contenido que respeta 3D depth */}
      <div 
        className="h-full w-full relative z-20 no-blur-text"
        style={{ 
          transform: 'translate3d(0,0,0)',
          WebkitFontSmoothing: 'antialiased'
        }}
      >
        {children}
      </div>
    </div>
  );
};
