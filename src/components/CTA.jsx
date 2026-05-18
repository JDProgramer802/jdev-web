import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Clock, Shield } from 'lucide-react';

export const CTA = () => {
  const phone = import.meta.env.VITE_WHATSAPP_PHONE || '573019075458';
  const email = import.meta.env.VITE_EMAIL || 'joeldaviddearcos@gmail.com';
  
  const whatsappUrl = `https://wa.me/${phone}?text=Hola%20Joel,%20vi%20tu%20landing%20page%20de%20DeArco%20Dev%20y%20me%20gustar%C3%ADa%20iniciar%20un%20proyecto%20digital.`;
  const emailUrl = `mailto:${email}?subject=Cotización%20Proyecto%20DeArco%20Dev&body=Hola%20Joel,%20me%20gustaría%20solicitar%20un%20proyecto.`;

  return (
    <section 
      id="contacto" 
      className="relative py-24 bg-jdev-black px-6 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Caja del Banner Principal con Degradado */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl p-8 sm:p-16 bg-gradient-to-br from-jdev-blue/30 via-jdev-darkblue/20 to-black border border-jdev-blue/30 shadow-[0_0_40px_rgba(26,110,255,0.2)] text-center flex flex-col items-center"
        >
          {/* Círculo luminoso de fondo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-jdev-blue/15 blur-[100px] pointer-events-none animate-pulse-slow"></div>

          {/* Subtítulo decorativo */}
          <span className="text-xs font-black tracking-[0.25em] text-blue-400 uppercase font-mono mb-4">
            ¿Listo para Transformar tu Negocio?
          </span>

          {/* Título de Conversión */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white font-sora leading-tight max-w-4xl">
            ¿Listo para llevar tu negocio al <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-jdev-blue">
              Siguiente Nivel?
            </span>
          </h2>

          {/* Descripción del beneficio */}
          <p className="mt-6 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed font-sans">
            No dejes tus ideas en el papel. Vamos a construir un sitio web ultra veloz, una aplicación nativa fluida o a integrar automatización inteligente para aumentar tus conversiones y liberar tu tiempo de tareas repetitivas.
          </p>

          {/* Fila de beneficios rápidos */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 mb-12 text-xs font-mono text-white/50">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-jdev-blue" />
              Respuesta en menos de 2 horas
            </span>
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-jdev-blue" />
              100% de Satisfacción Garantizada
            </span>
          </div>

          {/* BOTONES PRINCIPALES DE CONTACTO */}
          <div className="flex flex-col sm:flex-row gap-5 items-center justify-center w-full max-w-md select-none">
            {/* WhatsApp */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white font-bold tracking-wide shadow-[0_0_20px_rgba(26,110,255,0.3)] hover:shadow-[0_0_30px_rgba(26,110,255,0.6)] flex items-center justify-center gap-2.5 transition-all duration-300"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
              </svg>
              Comenzar Ahora (WhatsApp)
            </motion.a>

            {/* Email */}
            <motion.a
              href={emailUrl}
              whileHover={{ scale: 1.06, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/10 text-white font-bold tracking-wide transition-colors flex items-center justify-center gap-2.5"
            >
              <Mail className="w-5 h-5 text-jdev-blue" />
              Escríbenos por Email
            </motion.a>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
