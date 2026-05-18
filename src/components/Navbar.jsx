import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const navLinks = [
    { label: 'Inicio', target: 'inicio' },
    { label: 'Servicios', target: 'servicios' },
    { label: 'Precios', target: 'precios' },
    { label: 'Sobre Mí', target: 'sobre-mi' },
    { label: 'Contacto', target: 'contacto' }
  ];

  // Detectar scroll para cambiar opacidad del Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detectar sección activa en el viewport
      const scrollPosition = window.scrollY + 200;
      for (const link of navLinks) {
        const el = document.getElementById(link.target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.target);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target) => {
    setIsOpen(false);
    const element = document.getElementById(target);
    if (element) {
      // Ajustar compensación del Navbar sticky (~80px)
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const phone = import.meta.env.VITE_WHATSAPP_PHONE || '573019075458';
  const ctaUrl = `https://wa.me/${phone}?text=Hola%20Joel,%20me%20gustar%C3%ADa%20solicitar%20un%20proyecto%20con%20DeArco%20Dev.`;

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
      scrolled 
        ? 'py-4 glass-nav bg-jdev-black/80 dark:bg-jdev-black/80 shadow-[0_4px_30px_rgba(0,0,0,0.1)]' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => handleNavClick('inicio')} 
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 overflow-hidden rounded-xl border border-jdev-blue/30 bg-jdev-blue/5 transition-all duration-300 group-hover:border-jdev-blue group-hover:shadow-[0_0_15px_rgba(26,110,255,0.4)]">
            <span className="text-xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-white to-jdev-blue font-sora">
              JD
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-wider text-white dark:text-white font-sora">
              DeArco Dev
            </span>
            <span className="text-[9px] tracking-[0.18em] uppercase text-blue-400 font-mono">
              Building Digital Future
            </span>
          </div>
        </div>

        {/* LINKS DESKTOP */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => handleNavClick(link.target)}
              className={`relative py-1 text-sm font-medium transition-colors duration-300 hover:text-jdev-blue select-none font-sora ${
                activeSection === link.target 
                  ? 'text-jdev-blue font-semibold' 
                  : 'text-white/70 dark:text-white/70'
              }`}
            >
              {link.label}
              {activeSection === link.target && (
                <motion.span 
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-jdev-blue to-jdev-darkblue rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* ACCIONES DESKTOP */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Toggle de Tema */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-white/10 dark:border-white/10 text-white/80 dark:text-white/80 bg-white/5 transition-colors hover:text-jdev-blue hover:border-jdev-blue/40"
            aria-label="Cambiar tema"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.button>

          {/* Botón CTA */}
          <motion.a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative overflow-hidden group px-5 py-2.5 rounded-xl bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white text-sm font-bold tracking-wide shadow-[0_0_15px_rgba(26,110,255,0.25)] hover:shadow-[0_0_25px_rgba(26,110,255,0.5)] transition-all duration-300 flex items-center gap-2 select-none"
          >
            Solicitar Proyecto
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </div>

        {/* CONTROLES MOBILE */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Toggle de Tema Mobile */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-white/10 text-white/80 bg-white/5"
            aria-label="Cambiar tema"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg border border-white/10 text-white/80 bg-white/5"
            aria-label="Abrir menú"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* MENÚ HAMBURGUESA MOBILE */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full glass-nav bg-jdev-black/95 dark:bg-jdev-black/95 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => handleNavClick(link.target)}
                  className={`text-left text-lg font-medium py-2 border-b border-white/5 transition-colors select-none font-sora ${
                    activeSection === link.target ? 'text-jdev-blue' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3.5 rounded-xl bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white text-base font-bold tracking-wide shadow-lg select-none flex items-center justify-center gap-2"
              >
                Solicitar Proyecto
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
