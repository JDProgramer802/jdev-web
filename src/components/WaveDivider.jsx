import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const WaveDivider = ({ 
  type = 'wave1', 
  color = 'fill-jdev-black', 
  bgColor = 'bg-transparent',
  flipped = false 
}) => {
  const containerRef = useRef(null);
  
  // Track scroll position of this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Transform scroll progress to a horizontal parallax shift
  const xTranslation1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const xTranslation2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full overflow-hidden leading-[0] ${bgColor} ${flipped ? 'rotate-180' : ''}`}
    >
      {type === 'wave1' && (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-[60px] md:h-[90px]"
        >
          {/* Capa trasera de onda con movimiento parallax invertido */}
          <motion.path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.62,83.18,22.81,149.66,37.44,220.53,65.12,321.39,56.44Z" 
            className={`${color} opacity-40`}
            style={{ x: xTranslation1 }}
          />
          {/* Capa frontal principal de onda con movimiento parallax */}
          <motion.path 
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86C220.53,65.12,149.66,37.44,83.18,22.81,55.05,16.62,26.9,8.75,0,0V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" 
            className={color}
            style={{ x: xTranslation2 }}
          />
        </svg>
      )}

      {type === 'wave2' && (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-[50px] md:h-[80px]"
        >
          <motion.path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1082.3,11.08,1176,33.91,1184,35.85,1192,38,1200,40.32V0Z" 
            className={color}
            style={{ x: xTranslation1 }}
          />
        </svg>
      )}

      {type === 'slant' && (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-[40px] md:h-[70px]"
        >
          <path 
            d="M1200,120L0,0V120H1200Z" 
            className={color}
          />
        </svg>
      )}
      
      {type === 'curve' && (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-[50px] md:h-[80px]"
        >
          <motion.path 
            d="M600,112.77C268.63,112.77,0,65.81,0,7.23V120H1200V7.23C1200,65.81,931.37,112.77,600,112.77Z" 
            className={color}
            style={{ scaleY: useTransform(scrollYProgress, [0, 0.5], [1, 1.25]) }}
          />
        </svg>
      )}
    </div>
  );
};
