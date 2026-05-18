import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';

export const Hero = () => {
  // Typewriter effect states
  const words = ['Portales Escolares', 'Sistemas en Laravel', 'Sitios en PHP y MySQL', 'Bots Automatizados', 'CRMs a tu Medida'];
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const handleType = () => {
      const fullWord = words[wordIndex];
      if (!isDeleting) {
        // Escribiendo
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pausa al terminar de escribir la palabra
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Borrando
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex]);

  // Canvas particle network reacting to cursor coordinates
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null, radius: 150 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Crear partículas
    const particleCount = Math.min(Math.floor(window.innerWidth / 12), 120);
    const particles = [];
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#1A6EFF' : '#0A2AFF';
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        // Movimiento básico
        this.x += this.vx;
        this.y += this.vy;

        // Rebotes
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Atracción magnética al cursor
        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          const dx = mouseRef.current.x - this.x;
          const dy = mouseRef.current.y - this.y;
          const distance = Math.hypot(dx, dy);

          if (distance < mouseRef.current.radius) {
            const force = (mouseRef.current.radius - distance) / mouseRef.current.radius;
            // Atraer ligeramente hacia el cursor
            this.x += dx * force * 0.03;
            this.y += dy * force * 0.03;
          }
        }
      }
    }

    // Inicializar
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Bucle de renderizado
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Dibujar líneas entre partículas cercanas
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            // Hacer la línea más transparente cuanto más lejos estén
            ctx.strokeStyle = `rgba(26, 110, 255, ${0.12 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollTo = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      window.scrollTo({
        top: elRect - bodyRect - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="inicio" 
      className="relative w-full min-h-screen flex-center flex-col bg-jdev-black overflow-hidden px-6 pt-24"
    >
      {/* Canvas Interactivo para Red de Partículas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 pointer-events-none opacity-60 dark:opacity-60"
      />

      {/* Luces de neón flotantes */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-jdev-blue/15 blur-[130px] animate-float-1 pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-jdev-darkblue/15 blur-[130px] animate-float-2 pointer-events-none"></div>

      {/* Contenedor de Contenido Principal */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        
        {/* Badge / Chip superior interactivo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-jdev-blue/20 bg-jdev-blue/5 text-xs text-blue-400 font-semibold tracking-wider uppercase mb-8 font-mono select-none"
        >
          <CheckCircle2 className="w-4 h-4 text-jdev-blue animate-pulse" />
          Building Digital Future
        </motion.div>

        {/* TÍTULO PRINCIPAL CON EFECTO DEGRADADO */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-sora leading-tight"
        >
          Transformamos tus ideas en <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-jdev-blue via-blue-400 to-white text-glow-blue">
            Soluciones Digitales
          </span>
        </motion.h1>

        {/* MÁQUINA DE ESCRIBIR */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-6 text-xl sm:text-3xl font-bold font-sora h-10 select-none text-blue-300"
        >
          <span>Desarrollamos </span>
          <span className="text-white typewriter-cursor font-semibold bg-jdev-blue/10 px-2 py-0.5 rounded-lg border border-jdev-blue/30">
            {currentText}
          </span>
        </motion.div>

        {/* SUBTÍTULO */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-8 text-base sm:text-xl text-white/80 max-w-2xl leading-relaxed font-sans"
        >
          Creamos páginas web, aplicaciones móviles, automatización de bots de mensajería y CRMs personalizados de alto rendimiento para maximizar tus ingresos y eficiencia.
        </motion.p>

        {/* BOTONES DE CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-5 items-center justify-center w-full"
        >
          {/* Botón Primario */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScrollTo('precios')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white font-bold tracking-wide shadow-[0_0_20px_rgba(26,110,255,0.3)] hover:shadow-[0_0_30px_rgba(26,110,255,0.6)] transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer group"
          >
            Ver Planes y Precios
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>

          {/* Botón Secundario Outline */}
          <motion.button
            whileHover={{ scale: 1.06, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScrollTo('servicios')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-white/10 text-white font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer"
          >
            Conocer más servicios
          </motion.button>
        </motion.div>

      </div>

      {/* Flecha de desplazamiento hacia abajo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.4, y: 0 }}
        transition={{ delay: 1.2, repeat: Infinity, repeatType: 'reverse', duration: 1.5 }}
        onClick={() => handleScrollTo('servicios')}
        className="absolute bottom-10 z-10 cursor-pointer p-2 rounded-full border border-white/10 hover:border-white/30 text-white transition-colors"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>

    </section>
  );
};
