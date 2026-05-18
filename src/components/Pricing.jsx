import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { plans } from '../data/plans';
import { TiltCard } from './TiltCard';
import { Check, X, Sparkles, MessageCircle } from 'lucide-react';

export const Pricing = () => {
  const [isMonthly, setIsMonthly] = useState(true);

  // Separar planes del core y plan corporativo
  const corePlans = plans.filter(p => p.id !== 'empresarial');
  const enterprisePlan = plans.find(p => p.id === 'empresarial');

  // Calcular precio basado en el toggle
  const getPlanPrice = (plan) => {
    if (plan.priceMonthly === null || plan.priceAnnual === null) {
      return { priceText: 'A convenir', periodText: 'Cotización personalizada' };
    }
    
    if (isMonthly) {
      return {
        priceText: `$${plan.priceMonthly.toLocaleString('es-CO')} COP`,
        periodText: 'mes (Hosting y Dominio incluido)'
      };
    } else {
      return {
        priceText: `$${plan.priceAnnual.toLocaleString('es-CO')} COP`,
        periodText: 'año (Hosting y Dominio incluido — Ahorra 17%)'
      };
    }
  };

  const handleOrderPlan = (planName) => {
    const phone = import.meta.env.VITE_WHATSAPP_PHONE || '573019075458';
    const paymentMode = isMonthly ? 'Plan Mensual (con Hosting y Dominio)' : 'Plan Anual (con Hosting y Dominio - 17% Descuento)';
    const msg = encodeURIComponent(`Hola Joel, me interesa contratar el *${planName}* en *${paymentMode}* para mi negocio.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  };

  return (
    <section 
      id="precios" 
      className="relative py-24 bg-jdev-black px-6 overflow-hidden"
    >
      {/* Resplandores neón decorativos de fondo */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-jdev-blue/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-jdev-darkblue/5 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cabecera de Sección */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] uppercase text-blue-400 font-mono"
          >
            Planes y Precios
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sora mt-3"
          >
            Invierte en tu <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jdev-blue via-blue-400 to-white text-glow-blue">
              Crecimiento Digital
            </span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[4px] bg-gradient-to-r from-jdev-blue to-jdev-darkblue rounded-full mx-auto mt-6 mb-10"
          />

          {/* TOGGLE INTERACTIVO MENSUAL / ANUAL */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => setIsMonthly(true)}
              className={`text-sm font-semibold transition-colors duration-300 font-sora cursor-pointer ${isMonthly ? 'text-white text-glow-blue' : 'text-white/40'}`}
            >
              Plan Mensual
            </button>
            <button
              onClick={() => setIsMonthly(!isMonthly)}
              className="relative w-16 h-8 rounded-full bg-white/10 border border-white/20 p-1 flex items-center transition-colors duration-300 cursor-pointer"
              aria-label="Alternar ciclo de facturación"
            >
              <motion.div
                layout
                className="w-6 h-6 rounded-full bg-gradient-to-tr from-jdev-blue to-jdev-darkblue shadow-[0_0_8px_rgba(26,110,255,0.7)]"
                animate={{ x: isMonthly ? 0 : 30 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <button
              onClick={() => setIsMonthly(false)}
              className={`text-sm font-semibold transition-colors duration-300 font-sora cursor-pointer flex items-center gap-2 ${!isMonthly ? 'text-white text-glow-blue' : 'text-white/40'}`}
            >
              Plan Anual
              <span className="text-[10px] bg-jdev-blue/15 text-blue-400 border border-jdev-blue/30 px-2 py-0.5 rounded-md font-mono select-none font-bold">
                Ahorra 17%
              </span>
            </button>
          </div>
        </div>

        {/* 1. GRID DE PLANES CORE (BÁSICO, PLUS, PRO) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
          {corePlans.map((plan) => {
            const { priceText, periodText } = getPlanPrice(plan);
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                className="flex relative pt-4"
              >
                {/* Badge Popular (Fuera del Tilt para evitar overflow-hidden clipping) */}
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white text-[10px] font-extrabold tracking-widest uppercase py-1.5 px-4 rounded-full flex items-center gap-1.5 shadow-[0_4px_15px_rgba(26,110,255,0.4)] border border-white/20 select-none z-30">
                    <Sparkles className="w-3.5 h-3.5 text-white animate-spin" style={{ animationDuration: '4s' }} />
                    Más Popular
                  </div>
                )}

                <TiltCard 
                  maxRotation={4} 
                  className={`w-full flex flex-col justify-between rounded-2xl ${
                    plan.popular 
                      ? 'border-2 border-jdev-blue shadow-[0_0_30px_rgba(26,110,255,0.2)]' 
                      : 'border border-white/10'
                  }`}
                >
                  {/* Tarjeta de Cristal / Oscura */}
                  <div className="flex flex-col justify-between bg-[#0A0A0E] p-6 sm:p-8 h-full relative no-blur-text group">

                    {/* Contenido Superior */}
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-white font-sora mb-2 group-hover:text-blue-300 transition-colors">
                        {plan.name}
                      </h3>
                      
                      <p className="text-xs text-white/85 min-h-[48px] leading-relaxed mb-6 font-sans">
                        {plan.description}
                      </p>

                      {/* Caja de Precio con Neón */}
                      <div className="mb-6 p-4 rounded-xl bg-jdev-blue/5 border border-jdev-blue/20 flex flex-col shadow-[inset_0_0_12px_rgba(26,110,255,0.05)]">
                        <span className="text-2xl sm:text-3xl font-black text-white font-sora tracking-tight text-glow-blue">
                          {priceText}
                        </span>
                        <span className="text-[10px] text-blue-300 font-semibold tracking-wider uppercase font-mono mt-1">
                          {periodText}
                        </span>
                      </div>

                      {/* Divisor */}
                      <div className="h-[1px] bg-white/10 mb-6" />

                      {/* Lista de características */}
                      <ul className="flex flex-col gap-3.5 mb-8">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm">
                            {feature.included ? (
                              <div className="flex-shrink-0 w-4 h-4 rounded-full bg-jdev-blue/20 flex items-center justify-center mt-0.5">
                                <Check className="w-3 h-3 text-jdev-blue stroke-[3px]" />
                              </div>
                            ) : (
                              <div className="flex-shrink-0 w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center mt-0.5">
                                <X className="w-3 h-3 text-red-400 stroke-[3px]" />
                              </div>
                            )}
                            <span className={`font-sans leading-tight ${feature.included ? 'text-white/90 font-medium' : 'text-white/40 line-through'}`}>
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleOrderPlan(plan.name)}
                      className={`w-full py-3.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer ${
                        plan.popular
                          ? 'bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white shadow-[0_0_15px_rgba(26,110,255,0.3)] hover:shadow-[0_0_25px_rgba(26,110,255,0.6)]'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                      }`}
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                      </svg>
                      {plan.ctaText}
                    </motion.button>

                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* 2. BANNER HORIZONTAL EXCLUSIVO PARA EL PLAN EMPRESARIAL */}
        {enterprisePlan && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard 
              maxRotation={2} 
              className="w-full border border-jdev-blue/30 shadow-[0_0_30px_rgba(26,110,255,0.15)] rounded-3xl"
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#0A0A0E] p-8 sm:p-10 flex flex-col lg:flex-row justify-between items-center gap-8 group no-blur-text">
                {/* Resplandor interno de la tarjeta */}
                <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-jdev-blue/10 blur-[100px] pointer-events-none group-hover:bg-jdev-blue/15 transition-all duration-500"></div>
                
                {/* Lado izquierdo - Título y Descripción */}
                <div className="flex-1 text-left w-full lg:max-w-[45%] z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-jdev-blue/10 border border-jdev-blue/30 text-blue-400 text-xs font-semibold tracking-wider uppercase font-mono mb-4 shadow-[0_0_15px_rgba(26,110,255,0.1)]">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse text-blue-300" />
                    Sistemas Especializados & CRM
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-sora mb-3">
                    {enterprisePlan.name}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 font-sans">
                    {enterprisePlan.description}
                  </p>

                  <div className="p-4 rounded-xl bg-jdev-blue/5 border border-jdev-blue/20 flex flex-col w-fit">
                    <span className="text-2xl font-black text-white font-sora tracking-tight text-glow-blue">
                      Cotización a Medida
                    </span>
                    <span className="text-[10px] text-blue-300 font-semibold tracking-wider uppercase font-mono mt-1">
                      Soporte y Consultoría Inicial Incluida
                    </span>
                  </div>
                </div>

                {/* Lado Medio - Características en dos columnas */}
                <div className="flex-1 w-full lg:max-w-[40%] z-10">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {enterprisePlan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-jdev-blue/20 flex items-center justify-center mt-0.5">
                          <Check className="w-3 h-3 text-jdev-blue stroke-[3px]" />
                        </div>
                        <span className="font-sans leading-tight text-white/90 font-medium">
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Lado Derecho - Botón de Acción */}
                <div className="w-full lg:w-auto flex-shrink-0 flex justify-center lg:justify-end z-10">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleOrderPlan(enterprisePlan.name)}
                    className="w-full sm:w-auto py-4 px-8 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white shadow-[0_0_20px_rgba(26,110,255,0.3)] hover:shadow-[0_0_30px_rgba(26,110,255,0.6)] border border-white/10"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                    </svg>
                    {enterprisePlan.ctaText}
                  </motion.button>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        )}

      </div>
    </section>
  );
};
