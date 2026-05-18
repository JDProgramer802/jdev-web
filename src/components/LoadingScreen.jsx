import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400); // Pequeño retraso después de 100% para suavidad
          return 100;
        }
        return prev + 1;
      });
    }, 15); // ~1.5 segundos de carga completa

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-jdev-black text-white select-none">
      {/* Círculos de luz de neón en el fondo */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-jdev-blue/10 blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-jdev-darkblue/10 blur-[120px] animate-pulse-slow"></div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Contenedor del Logo con Animación de Escala y Resplandor */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative flex items-center justify-center w-28 h-28 mb-6"
        >
          {/* Hexágono / Rombo de neón de fondo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-jdev-blue to-jdev-darkblue rounded-3xl rotate-45 opacity-20 blur-md animate-pulse"></div>
          
          {/* Borde del logo */}
          <div className="absolute inset-0 border-2 border-jdev-blue/40 rounded-3xl rotate-45 shadow-[0_0_20px_rgba(26,110,255,0.3)]"></div>
          
          {/* Letra del Logo */}
          <span className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-jdev-blue font-sora select-none">
            JD
          </span>
        </motion.div>

        {/* Nombre de la Empresa */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-3xl font-extrabold tracking-widest text-white uppercase font-sora"
        >
          DeArco Dev
        </motion.h1>
        
        {/* Lema de la Empresa */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-2 text-xs tracking-[0.3em] uppercase text-blue-200 font-mono"
        >
          Building Digital Future
        </motion.p>

        {/* Barra de Progreso Digital */}
        <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden mt-10 relative">
          <motion.div 
            className="h-full bg-gradient-to-r from-jdev-blue to-jdev-darkblue shadow-[0_0_8px_rgba(26,110,255,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Indicador de porcentaje */}
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          className="mt-2 text-[10px] tracking-wider text-white font-mono"
        >
          CARGANDO MÓDULOS... {progress}%
        </motion.span>
      </div>
    </div>
  );
};
