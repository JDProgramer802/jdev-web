import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Users, Award, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

// Componente contador animado individual
const StatCounter = ({ targetValue, label, suffix = '', icon }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(targetValue, 10);
      if (start === end) return;

      const duration = 2000; // 2 segundos
      const stepTime = Math.abs(Math.floor(duration / end));
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          clearInterval(timer);
        }
      }, Math.max(stepTime, 20)); // Garantizar mínimo 20ms de intervalo

      return () => clearInterval(timer);
    }
  }, [isInView, targetValue]);

  return (
    <div ref={ref} className="glass-card glass-card-hover flex flex-col items-center p-6 rounded-2xl border border-white/10 shadow-lg relative group transition-all duration-300">
      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-jdev-blue/10 border border-jdev-blue/20 text-jdev-blue mb-4 group-hover:scale-110 group-hover:bg-jdev-blue/20 transition-all duration-300">
        {icon}
      </div>
      <span className="text-3xl sm:text-4xl font-extrabold text-white font-sora">
        {count}{suffix}
      </span>
      <span className="text-xs text-white/80 font-bold tracking-wider uppercase font-mono mt-2 text-center group-hover:text-blue-300 transition-colors">
        {label}
      </span>
    </div>
  );
};

export const About = () => {
  const techBadges = [
    'HTML5 & CSS3', 'JavaScript', 'PHP', 'Laravel', 'WordPress', 'Elementor', 
    'React 18', 'Tailwind CSS', 'Framer Motion', 'MySQL & SQL', 'cPanel & VPS Hosting', 
    'Figma UI/UX', 'WhatsApp API'
  ];

  const handleEmailContact = () => {
    const email = import.meta.env.VITE_EMAIL || 'joeldaviddearcos@gmail.com';
    window.location.href = `mailto:${email}?subject=Cotización%20Proyecto%20DeArco%20Dev&body=Hola%20Joel,%20me%20gustaría%20solicitar%20un%20proyecto.`;
  };

  return (
    <section 
      id="sobre-mi" 
      className="relative py-24 bg-jdev-black px-6 overflow-hidden"
    >
      {/* Resplandores de neón */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-jdev-blue/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-jdev-darkblue/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cabecera de Sección */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-blue-400 font-mono"
          >
            Sobre Mí
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sora mt-3"
          >
            El Desarrollador <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jdev-blue to-blue-300">
              Detrás del Código
            </span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[4px] bg-gradient-to-r from-jdev-blue to-jdev-darkblue rounded-full mx-auto mt-6"
          />
        </div>

        {/* CONTENIDO PRINCIPAL: FOTO + DESCRIPCIÓN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* COLUMNA 1: FOTO DE PERFIL CON BORDES GIRATORIOS */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 select-none">
              {/* Aro de luz de neón exterior giratorio */}
              <div className="absolute inset-[-10px] rounded-full border border-dashed border-jdev-blue/40 animate-spin" style={{ animationDuration: '20s' }}></div>
              
              {/* Aro de degradado interior */}
              <div className="absolute inset-[-6px] rounded-full bg-gradient-to-r from-jdev-blue to-jdev-darkblue opacity-70 animate-pulse shadow-[0_0_20px_rgba(26,110,255,0.4)]"></div>
              
              {/* Contenedor circular de la imagen */}
              <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-jdev-black bg-jdev-dark relative z-10">
                <img 
                  src="/joel-profile.png" 
                  alt="Joel David De Arco Serrano - Fundador de DeArco Dev" 
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </motion.div>

          {/* COLUMNA 2: TEXTO, CHIPS Y METADATOS */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <span className="text-sm font-semibold tracking-wider text-jdev-blue font-mono uppercase mb-2">
              Joel David De Arco Serrano
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sora mb-6">
              Diseñador, Desarrollador & Consultor Tecnológico
            </h3>
            
            <p className="text-base text-white/85 dark:text-white/90 leading-relaxed font-sans mb-6">
              Soy un desarrollador fullstack senior especializado en crear productos digitales interactivos y robustos con dominio experto de HTML, CSS, JavaScript, PHP y Laravel. Además, junto a mi equipo experto en WordPress y Elementor, damos vida a portales institucionales autogestionables, sitios web corporativos de alta conversión, automatizaciones con bots y CRMs robustos a la medida.
            </p>

            <p className="text-base text-white/85 dark:text-white/90 leading-relaxed font-sans mb-8">
              Me apasiona escribir código limpio, configurar bases de datos relacionales MySQL optimizadas, garantizar despliegues estables en servidores VPS dedicados, cPanel o Vercel y estructurar esquemas de SEO técnico avanzado para que tu sitio posicione orgánicamente desde el primer día.
            </p>

            {/* Badges de Tecnologías */}
            <h4 className="text-xs font-bold tracking-widest text-white uppercase font-mono mb-4 select-none">
              TECNOLOGÍAS QUE DOMINO:
            </h4>
            <div className="flex flex-wrap gap-2.5 mb-10">
              {techBadges.map((tech, index) => (
                <span 
                  key={index} 
                  className="neon-badge text-xs px-4 py-2"
                >
                  #{tech}
                </span>
              ))}
            </div>

            {/* Botón CTA Email */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEmailContact}
              className="px-6 py-3.5 rounded-xl border border-white/10 text-white font-bold text-sm tracking-wide self-start transition-all hover:bg-white/5 flex items-center gap-2 group cursor-pointer"
            >
              <Mail className="w-4 h-4 text-jdev-blue group-hover:scale-110 transition-transform" />
              Escríbeme por Correo
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.div>

        </div>

        {/* CONTADORES ANIMADOS - GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <StatCounter 
            targetValue="50" 
            label="Proyectos Entregados" 
            suffix="+" 
            icon={<Award className="w-6 h-6" />} 
          />
          <StatCounter 
            targetValue="30" 
            label="Clientes Satisfechos" 
            suffix="+" 
            icon={<Users className="w-6 h-6" />} 
          />
          <StatCounter 
            targetValue="4" 
            label="Años de Experiencia" 
            suffix="+" 
            icon={<ShieldCheck className="w-6 h-6" />} 
          />
          <StatCounter 
            targetValue="15" 
            label="Tecnologías Dominadas" 
            suffix="+" 
            icon={<Code className="w-6 h-6" />} 
          />
        </div>

      </div>
    </section>
  );
};
