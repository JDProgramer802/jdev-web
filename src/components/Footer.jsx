import React from 'react';
import { ArrowUp, Send } from 'lucide-react';

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export const Footer = () => {
  const socialLinks = [
    { icon: <LinkedinIcon className="w-5 h-5" />, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <GithubIcon className="w-5 h-5" />, url: 'https://github.com', label: 'GitHub' },
    { icon: <InstagramIcon className="w-5 h-5" />, url: 'https://instagram.com', label: 'Instagram' }
  ];

  const quickLinks = [
    { label: 'Inicio', target: 'inicio' },
    { label: 'Servicios', target: 'servicios' },
    { label: 'Precios', target: 'precios' },
    { label: 'Sobre Mí', target: 'sobre-mi' },
    { label: 'Contacto', target: 'contacto' }
  ];

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (target) => {
    const element = document.getElementById(target);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = element.getBoundingClientRect().top;
      window.scrollTo({
        top: elRect - bodyRect - offset,
        behavior: 'smooth'
      });
    }
  };

  const email = import.meta.env.VITE_EMAIL || 'joeldaviddearcos@gmail.com';

  return (
    <footer className="relative bg-jdev-black text-white px-6 pt-16 pb-8 border-t border-white/5 overflow-hidden">
      {/* Luz neón inferior */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-jdev-blue/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* FILA SUPERIOR: LOGO, ENLACES Y BOLETÍN */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Columna 1: Info Empresa */}
          <div className="md:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4 select-none">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg border border-jdev-blue/30 bg-jdev-blue/5">
                <span className="text-base font-bold text-jdev-blue font-sora">JD</span>
              </div>
              <span className="text-xl font-bold tracking-wider text-white font-sora">DeArco Dev</span>
            </div>
            
            <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-sm mb-6 font-sans">
              Diseño y desarrollo web premium, aplicaciones móviles nativas y automatización con bots inteligentes. Diseñamos el futuro digital de tu negocio hoy mismo.
            </p>

            {/* Redes Sociales */}
            <div className="flex items-center gap-3.5 select-none">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-jdev-blue/10 text-white/60 hover:text-jdev-blue flex items-center justify-center border border-white/5 hover:border-jdev-blue/20 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold tracking-widest text-white uppercase font-mono mb-4 select-none">
              Enlaces Rápidos
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.target)}
                    className="text-sm text-white/50 hover:text-jdev-blue transition-colors font-sans text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Boletín / Contacto rápido */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold tracking-widest text-white uppercase font-mono mb-4 select-none">
              ¿Listo para Conversar?
            </h4>
            <p className="text-xs text-white/50 leading-relaxed mb-4 font-sans">
              Déjanos un correo directo para cotizaciones especiales o propuestas de consultoría técnica.
            </p>
            
            {/* Input simulado de envío */}
            <div className="flex rounded-xl overflow-hidden bg-white/5 border border-white/5 p-1 relative">
              <input 
                type="text" 
                readOnly
                value={email}
                className="bg-transparent border-none text-xs text-blue-300 font-mono focus:outline-none flex-grow pl-3 pr-2 select-all cursor-default"
              />
              <a 
                href={`mailto:${email}`}
                className="w-10 h-10 rounded-lg bg-gradient-to-r from-jdev-blue to-jdev-darkblue text-white flex items-center justify-center shadow-md cursor-pointer active:scale-95 transition-transform"
                title="Enviar Correo"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Divisor */}
        <div className="h-[1px] bg-white/5 mb-8" />

        {/* FILA INFERIOR: LEGALES Y BOTÓN DE ARRIBA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="text-xs text-white/40 font-medium font-sans">
              © {new Date().getFullYear()} DeArco Dev. Todos los derechos reservados.
            </span>
            <span className="text-[10px] text-white/30 font-mono mt-1">
              Desarrollado con amor por Joel David De Arco Serrano.
            </span>
          </div>

          {/* Tagline y Botón de Volver Arriba */}
          <div className="flex items-center gap-6 select-none">
            <span className="hidden sm:inline text-xs tracking-widest uppercase text-blue-400/50 font-mono font-semibold">
              Building Digital Future
            </span>
            
            <button
              onClick={handleScrollToTop}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center border border-white/10 hover:border-white/20 transition-all cursor-pointer group"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-5 h-5 transition-transform group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
