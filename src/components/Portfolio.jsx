import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TiltCard } from './TiltCard';
import { Layout, MessageSquare, ChevronLeft, ChevronRight, Star, ExternalLink } from 'lucide-react';

export const Portfolio = () => {
  // Proyectos representativos de la agencia
  const projects = [
    {
      title: 'Fundación Azulanza Bq',
      category: 'Plataforma Web / Fundación',
      description: 'Sitio web oficial y sistema institucional para la Fundación Azulanza en Barranquilla. Diseñado con interfaz moderna, adaptable e interacciones fluidas orientadas a la captación de apoyo social.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Tailwind CSS'],
      image: '/azulanza-screenshot.png',
      demoUrl: 'https://fundacionazulanzabq.org'
    },
    {
      title: 'I.E. San Pedro Claver',
      category: 'Web Institucional / Colegio',
      description: 'Plataforma educativa y portal web oficial para la Institución Educativa San Pedro Claver. Ofrece portal de información académica, matrículas e integraciones informativas institucionales.',
      tech: ['PHP', 'Laravel', 'MySQL', 'Bootstrap', 'JavaScript'],
      image: '/iesanpc-screenshot.png',
      demoUrl: 'https://iesanpc.edu.co'
    },
    {
      title: 'I.E. Madre Laura Apartadó',
      category: 'Web Institucional / Colegio',
      description: 'Portal web oficial e institucional para la I.E. Madre Laura Apartadó. Diseñado sobre una arquitectura robusta, rápida y de fácil autogestión para noticias y trámites de acudientes.',
      tech: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      image: '/iemadrelaura-screenshot.png',
      demoUrl: 'https://iemadrelauraapartado.edu.co'
    }
  ];

  // Testimoniales de clientes representativos
  const testimonials = [
    {
      name: 'Andrés Mendoza',
      role: 'CEO de InmoTech',
      comment: 'Joel es sumamente detallista y profesional. Nuestro CRM inmobiliario Aura superó con creces nuestras expectativas de velocidad, permitiendo a los agentes gestionar prospectos en segundos directamente desde sus teléfonos.',
      stars: 5
    },
    {
      name: 'Mariana Rojas',
      role: 'Fundadora de Tienda Bloom',
      comment: 'El bot de WhatsApp que integró DeArco Dev automatizó el 70% de nuestras consultas iniciales y procesamiento de pedidos. La inversión se recuperó en el primer mes de operaciones debido al ahorro de tiempo y cierres automáticos.',
      stars: 5
    },
    {
      name: 'Carlos Gaviria',
      role: 'Consultor de Finanzas & Marca Personal',
      comment: 'La landing page de mi consultora financiera es rápida, hermosa y reacciona de maravilla en dispositivos móviles. Los clientes se maravillan con las microinteracciones y el SEO on-page comenzó a posicionarme rápidamente.',
      stars: 5
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto slide para testimoniales cada 6 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section 
      id="portafolio" 
      className="relative py-24 bg-jdev-black px-6 overflow-hidden border-t border-white/5"
    >
      {/* Luces neón flotantes */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-jdev-blue/10 blur-[130px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-jdev-darkblue/10 blur-[130px] pointer-events-none animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cabecera de Sección Proyectos */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-blue-400 font-mono"
          >
            Casos de Éxito
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sora mt-3"
          >
            Nuestros Proyectos <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jdev-blue to-blue-300">
              Destacados
            </span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[4px] bg-gradient-to-r from-jdev-blue to-jdev-darkblue rounded-full mx-auto mt-6"
          />
        </div>

        {/* MUESTRA DE PROYECTOS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex"
            >
              <TiltCard maxRotation={4} className="w-full flex">
                <div className="flex flex-col justify-between overflow-hidden bg-[#0A0A0E] rounded-2xl h-full border border-white/10 group shadow-2xl no-blur-text hover:border-jdev-blue/30 transition-all duration-300">
                  
                  {/* Foto de Portada con filtro e overlay */}
                  <div className="relative h-48 overflow-hidden select-none">
                    <div className="absolute inset-0 bg-jdev-blue/15 mix-blend-overlay z-10 transition-opacity duration-300 group-hover:opacity-0" />
                    <img 
                      src={project.image} 
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute bottom-3 left-3 z-20 text-[10px] font-bold tracking-wider uppercase bg-jdev-blue text-white px-2.5 py-1 rounded-md shadow-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Cuerpo del Contenido */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-xl font-bold text-white font-sora mb-3 group-hover:text-blue-300 transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-white/85 dark:text-white/90 leading-relaxed font-sans mb-6 min-h-[64px]">
                        {project.description}
                      </p>
                      
                      {/* Chips */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.map((t, index) => (
                          <span key={index} className="neon-badge text-[9px] px-2.5 py-1">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-white font-bold text-xs tracking-wider uppercase hover:bg-white/5 transition-colors mt-auto select-none"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-jdev-blue" />
                      Visitar Sitio Web
                    </a>
                  </div>

                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* SECCIÓN TESTIMONIALES SLIDER */}
        <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 border border-white/5 bg-white/[0.02] backdrop-blur-xl relative overflow-hidden">
          {/* Luz de neón sutil de fondo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-jdev-blue/5 blur-[50px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-jdev-blue/10 flex items-center justify-center border border-jdev-blue/20 text-jdev-blue mb-6 select-none">
              <MessageSquare className="w-5 h-5" />
            </div>

            {/* Carrusel con AnimatePresence */}
            <div className="min-h-[160px] sm:min-h-[120px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="flex flex-col items-center"
                >
                  {/* Estrellas */}
                  <div className="flex gap-1 mb-4 select-none">
                    {Array.from({ length: testimonials[activeIndex].stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-jdev-blue text-jdev-blue" />
                    ))}
                  </div>

                  {/* Testimonial */}
                  <p className="text-base sm:text-lg text-white/80 leading-relaxed font-sans italic max-w-2xl px-4">
                    "{testimonials[activeIndex].comment}"
                  </p>

                  {/* Nombre y Cargo */}
                  <span className="text-sm font-bold text-white font-sora mt-6 uppercase tracking-wider">
                    {testimonials[activeIndex].name}
                  </span>
                  <span className="text-xs text-blue-400 font-medium font-mono mt-1">
                    {testimonials[activeIndex].role}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controles del Slider */}
            <div className="flex items-center gap-4 mt-8 select-none">
              <button
                onClick={handlePrevTestimonial}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                aria-label="Testimonial anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {/* Indicadores de bolitas */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      activeIndex === i ? 'w-6 bg-jdev-blue' : 'bg-white/20'
                    }`}
                    aria-label={`Ir al testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextTestimonial}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                aria-label="Siguiente testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
