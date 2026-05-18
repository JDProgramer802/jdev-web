import React from 'react';
import { motion } from 'framer-motion';
import { TiltCard } from './TiltCard';
import { Globe, Smartphone, MessageSquareCode, Users, ArrowUpRight } from 'lucide-react';

export const Services = () => {
  const servicesList = [
    {
      id: 'web',
      icon: <Globe className="w-10 h-10 text-jdev-blue" />,
      title: 'Diseño Web Premium',
      description: 'Sitios web ultrarrápidos, interactivos e institucionales. Desarrollamos a medida o utilizando WordPress y Elementor para entregar portales educativos de colegios, landing pages y blogs corporativos de fácil edición y administración.',
      badge: 'Garantía Core Web Vitals',
      features: ['WordPress & Elementor', 'Diseño Exclusivo', 'SEO Avanzado']
    },
    {
      id: 'mobile',
      icon: <Smartphone className="w-10 h-10 text-jdev-blue" />,
      title: 'Aplicaciones Móviles',
      description: 'Aplicaciones nativas e híbridas intuitivas y fluidas para iOS y Android. Construimos experiencias móviles inolvidables con interfaces UI/UX pulidas que cautivan a los usuarios desde el primer toque.',
      badge: 'iOS & Android',
      features: ['UI/UX Avanzado', 'Funcionalidades Offline', 'Notificaciones Push']
    },
    {
      id: 'bots',
      icon: <MessageSquareCode className="w-10 h-10 text-jdev-blue" />,
      title: 'Bots Automatizados',
      description: 'Sistemas inteligentes de conversación y bots automatizados para WhatsApp Business, Telegram, Facebook Messenger y más. Reduce tus tiempos de respuesta y automatiza flujos de venta 24/7.',
      badge: 'Automatización Inteligente',
      features: ['WhatsApp API Oficial', 'Respuestas Inteligentes', 'Webhook Integración']
    },
    {
      id: 'crm',
      icon: <Users className="w-10 h-10 text-jdev-blue" />,
      title: 'CRM Personalizados',
      description: 'Sistemas a medida para la gestión de clientes, control de inventario y optimización de flujos de trabajo internos de tu equipo. Centraliza tus datos y toma decisiones estratégicas basadas en analítica en tiempo real.',
      badge: 'Soluciones Cloud',
      features: ['Paneles Analíticos', 'Multi-roles de Acceso', 'Soporte y Seguridad']
    }
  ];

  // Contenedor Framer Motion para efecto stagger (revelar tarjetas uno a uno)
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  const handleContactService = (serviceName) => {
    const phone = import.meta.env.VITE_WHATSAPP_PHONE || '573019075458';
    const msg = encodeURIComponent(`Hola Joel, estoy interesado en tu servicio de: ${serviceName}. Me gustaría recibir información de cotización.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  };

  return (
    <section 
      id="servicios" 
      className="relative py-24 bg-jdev-black px-6 overflow-hidden"
    >
      {/* Luz neón lateral */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-jdev-blue/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-jdev-darkblue/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cabecera de Sección */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-blue-400 font-mono"
          >
            Nuestros Servicios
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sora mt-3"
          >
            Diseñamos el futuro digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jdev-blue to-blue-300">
              de tu negocio
            </span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[4px] bg-gradient-to-r from-jdev-blue to-jdev-darkblue rounded-full mx-auto mt-6"
          />
        </div>

        {/* GRID DE TARJETAS DE SERVICIOS */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {servicesList.map((service) => (
            <motion.div key={service.id} variants={cardVariants}>
              <TiltCard maxRotation={6} className="h-full">
                {/* Estilos del Glassmorphism interno de la tarjeta */}
                <div className="glass-card h-full p-8 md:p-10 flex flex-col justify-between group transition-colors duration-300">
                  <div>
                    {/* Fila del Icono e Indicador de Hover */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-jdev-blue/10 border border-jdev-blue/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-jdev-blue/20 group-hover:border-jdev-blue/50">
                        {service.icon}
                      </div>
                      <span className="text-[10px] tracking-wider text-blue-400/80 font-mono uppercase bg-jdev-blue/5 border border-jdev-blue/10 px-3 py-1 rounded-full select-none">
                        {service.badge}
                      </span>
                    </div>

                    {/* Título de Servicio */}
                    <h3 className="text-2xl font-bold tracking-tight text-white font-sora mb-4 group-hover:text-blue-300 transition-colors">
                      {service.title}
                    </h3>

                    {/* Descripción de Servicio */}
                    <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>

                    {/* Chips de características */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {service.features.map((feature, idx) => (
                        <span 
                          key={idx} 
                          className="neon-badge text-xs px-3.5 py-1"
                        >
                          ✓ {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Enlace de Acción Directo */}
                  <button
                    onClick={() => handleContactService(service.title)}
                    className="flex items-center gap-2 text-sm font-bold text-white hover:text-jdev-blue transition-colors self-start mt-4 group/btn"
                  >
                    Cotizar {service.title}
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
