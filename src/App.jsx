import React, { useState } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { motion, useScroll } from 'framer-motion';

// Componentes Core
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { WaveDivider } from './components/WaveDivider';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Secciones de la Landing
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { About } from './components/About';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  // Hook para barra de progreso superior de lectura
  const { scrollYProgress } = useScroll();

  // Datos estructurados de Google (JSON-LD) para LocalBusiness y Person (Joel David)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://jdev.vercel.app/#organization",
        "name": "DeArco Dev — Building Digital Future",
        "url": "https://jdev.vercel.app/",
        "logo": "https://jdev.vercel.app/joel-profile.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+57-301-907-5458",
          "contactType": "ventas",
          "areaServed": "CO",
          "availableLanguage": "Spanish"
        },
        "founder": {
          "@type": "Person",
          "name": "Joel David De Arco Serrano"
        },
        "description": "Empresa líder de desarrollo web en Colombia. Diseño de páginas web rápidas, apps móviles nativas, bots automatizados de WhatsApp y CRMs a la medida de tu flujo de trabajo."
      },
      {
        "@type": "Person",
        "@id": "https://jdev.vercel.app/#person",
        "name": "Joel David De Arco Serrano",
        "jobTitle": "Fundador & Lead Developer",
        "worksFor": {
          "@id": "https://jdev.vercel.app/#organization"
        },
        "url": "https://jdev.vercel.app/",
        "sameAs": [
          "https://github.com",
          "https://linkedin.com",
          "https://instagram.com"
        ]
      }
    ]
  };

  return (
    <HelmetProvider>
      <ThemeProvider>
        
        {/* SEO Metadatos Dinámicos */}
        <Helmet>
          <title>DeArco Dev | Diseño Web, Apps y Automatización en Colombia</title>
          <meta name="description" content="Empresa de desarrollo web en Colombia. Diseño de páginas web, apps móviles, bots automatizados y CRM personalizados. Joel David De Arco Serrano." />
          <meta name="keywords" content="diseño web Colombia, desarrollo de apps, bots WhatsApp, CRM personalizado, DeArco Dev, Joel David De Arco Serrano, páginas web Barranquilla, desarrollo web Bogotá" />
          <meta name="google-site-verification" content="soTG_K6QOdo7OtQ8sZikF1AW06krjuFwSseuO45kShc" />
          
          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://jdev.vercel.app/" />
          <meta property="og:title" content="DeArco Dev | Diseño Web, Apps y Automatización en Colombia" />
          <meta property="og:description" content="Empresa de desarrollo web liderada por Joel David De Arco Serrano. Creamos sitios veloces, apps nativas iOS/Android, bots inteligentes de WhatsApp y CRMs a medida." />
          <meta property="og:image" content="https://jdev.vercel.app/joel-profile.png" />

          {/* Twitter */}
          <meta property="twitter:card" content="summary_large_image" />
          <meta property="twitter:url" content="https://jdev.vercel.app/" />
          <meta property="twitter:title" content="DeArco Dev | Desarrollo Web & Apps en Colombia" />
          <meta property="twitter:description" content="Diseño de páginas web, apps móviles, bots WhatsApp y CRM personalizados. Joel David De Arco Serrano." />
          <meta property="twitter:image" content="https://jdev.vercel.app/joel-profile.png" />

          {/* Datos Estructurados JSON-LD */}
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        </Helmet>

        {loading ? (
          <LoadingScreen onComplete={() => setLoading(false)} />
        ) : (
          <div className="relative w-full bg-jdev-black text-white selection:bg-jdev-blue selection:text-white dark:bg-jdev-black transition-colors duration-300 overflow-x-hidden">
            
            {/* Barra de Progreso de Lectura Superior */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-jdev-blue via-blue-400 to-jdev-darkblue z-50 origin-left shadow-[0_0_10px_rgba(26,110,255,0.7)]"
              style={{ scaleX: scrollYProgress }}
            />

            {/* Cursor Personalizado Neón (Activo en resoluciones grandes) */}
            <CustomCursor />

            {/* Navbar Transparente / Glass */}
            <Navbar />

            {/* Secciones */}
            <Hero />
            
            <WaveDivider type="wave1" color="fill-[#0D0D0D]" bgColor="bg-transparent" />
            
            <Services />
            
            <WaveDivider type="slant" color="fill-[#0D0D0D]" flipped={true} />
            
            <Pricing />
            
            <WaveDivider type="wave2" color="fill-[#0D0D0D]" />
            
            <About />
            
            <WaveDivider type="curve" color="fill-[#0D0D0D]" flipped={true} />
            
            <Process />
            
            <Portfolio />
            
            <CTA />
            
            <Footer />

            {/* Botón flotante permanente */}
            <FloatingWhatsApp />

          </div>
        )}

      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
