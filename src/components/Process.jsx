import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Layers, Cpu, CheckCircle } from 'lucide-react';

export const Process = () => {
  const steps = [
    {
      step: '01',
      icon: <HelpCircle className="w-8 h-8 text-jdev-blue" />,
      title: 'Consulta Inicial',
      subtitle: 'Entendemos tu necesidad',
      description: 'Analizamos a fondo tu negocio, tus metas y tu audiencia para estructurar un plan tecnológico óptimo. Definimos el alcance, las integraciones y los plazos.'
    },
    {
      step: '02',
      icon: <Layers className="w-8 h-8 text-jdev-blue" />,
      title: 'Diseño y Prototipo',
      subtitle: 'Apruebas antes de desarrollar',
      description: 'Diseñamos la interfaz en Figma (wireframes interactivos). Validamos el diseño gráfico, los colores de marca y la disposición del contenido antes de programar.'
    },
    {
      step: '03',
      icon: <Cpu className="w-8 h-8 text-jdev-blue" />,
      title: 'Desarrollo Optimizado',
      subtitle: 'Construimos con lo mejor',
      description: 'Programamos tu portal o aplicación utilizando la pila tecnológica idónea (PHP, Laravel, HTML5, CSS3, JS o React), garantizando velocidad, robustez y rendimiento excepcionales.'
    },
    {
      step: '04',
      icon: <CheckCircle className="w-8 h-8 text-jdev-blue" />,
      title: 'Entrega y Soporte',
      subtitle: 'Publicamos y te acompañamos',
      description: 'Desplegamos en servidores VPS, cPanel, hosting dedicado o plataformas cloud, vinculamos tu dominio premium y entregamos soporte post-firma para tu tranquilidad.'
    }
  ];

  return (
    <section 
      id="proceso" 
      className="relative py-24 bg-jdev-black px-6 overflow-hidden border-t border-white/5"
    >
      {/* Resplandor neón decorativo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-jdev-blue/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cabecera de Sección */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-blue-400 font-mono"
          >
            Metodología de Trabajo
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sora mt-3"
          >
            Cómo Construimos <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jdev-blue to-blue-300">
              Tu Solución
            </span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[4px] bg-gradient-to-r from-jdev-blue to-jdev-darkblue rounded-full mx-auto mt-6"
          />
        </div>

        {/* TIMELINE DE PROCESOS */}
        <div className="relative mt-16">
          {/* Línea horizontal en Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-white/10 dark:bg-white/10 z-0">
            {/* Barra de progreso de neón decorativa */}
            <div className="w-[80%] h-full bg-gradient-to-r from-jdev-blue to-jdev-darkblue shadow-[0_0_8px_rgba(26,110,255,0.8)] rounded-full"></div>
          </div>

          {/* Grid de Pasos */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left group"
              >
                {/* Circulo del número e icono */}
                <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-jdev-dark border border-white/10 group-hover:border-jdev-blue group-hover:shadow-[0_0_20px_rgba(26,110,255,0.35)] transition-all duration-300 mb-6">
                  {/* Número superior flotante */}
                  <span className="absolute -top-3 -right-3 text-xs font-black bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white px-2 py-0.5 rounded-md font-mono select-none">
                    {item.step}
                  </span>
                  {item.icon}
                </div>

                {/* Subtítulo decorativo del paso */}
                <span className="text-[10px] tracking-wider text-blue-400 uppercase font-mono mb-2 font-semibold">
                  {item.subtitle}
                </span>

                {/* Título del paso */}
                <h3 className="text-xl font-bold text-white font-sora mb-3 group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>

                {/* Descripción del paso */}
                <p className="text-sm text-white/60 leading-relaxed font-sans max-w-[280px]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
