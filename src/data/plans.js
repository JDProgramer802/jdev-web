export const plans = [
  {
    id: 'basico',
    name: 'Plan Básico',
    priceMonthly: 80000,
    priceAnnual: 800000,
    popular: false,
    description: 'Ideal para emprendedores y pequeños negocios que buscan presencia digital profesional e interactiva.',
    ctaText: 'Solicitar Plan Básico',
    features: [
      { text: '1 página web hasta 5 secciones', included: true },
      { text: 'Diseño responsive (móvil, tablet, desktop)', included: true },
      { text: 'Formulario de contacto', included: true },
      { text: 'Integración de WhatsApp y redes', included: true },
      { text: 'SEO básico on-page indexado', included: true },
      { text: '1 revisión de diseño completa', included: true },
      { text: 'Dominio y Hosting premium incluido', included: true }
    ]
  },
  {
    id: 'plus',
    name: 'Plan Plus',
    priceMonthly: 100000,
    priceAnnual: 1000000,
    popular: true,
    description: 'Ideal para negocios en crecimiento y marcas personales que quieren destacar de la competencia.',
    ctaText: 'Solicitar Plan Plus',
    features: [
      { text: 'Todo lo del Plan Básico', included: true },
      { text: 'Hasta 8 secciones o páginas', included: true },
      { text: 'Animaciones y microinteracciones', included: true },
      { text: 'Google Analytics + mapa del sitio', included: true },
      { text: 'SEO avanzado con meta tags y Open Graph', included: true },
      { text: '2 revisiones de diseño completas', included: true },
      { text: 'Velocidad optimizada (Core Web Vitals)', included: true },
      { text: 'Dominio y Hosting premium incluido', included: true }
    ]
  },
  {
    id: 'pro',
    name: 'Plan Pro',
    priceMonthly: 130000,
    priceAnnual: 1300000,
    popular: false,
    description: 'Ideal para empresas, tiendas online y portafolios con necesidades avanzadas y autogestionables.',
    ctaText: 'Solicitar Plan Pro',
    features: [
      { text: 'Todo lo del Plan Plus', included: true },
      { text: 'Páginas/secciones ilimitadas', included: true },
      { text: 'Panel de administración básico (CMS)', included: true },
      { text: 'Blog o catálogo de productos', included: true },
      { text: 'Integración con pasarela de pagos', included: true },
      { text: 'Formularios avanzados con validación', included: true },
      { text: '3 revisiones de diseño completas', included: true },
      { text: 'Soporte prioritario post-entrega', included: true },
      { text: 'Dominio y Hosting premium incluido', included: true }
    ]
  },
  {
    id: 'empresarial',
    name: 'Plan Empresarial',
    priceMonthly: null,
    priceAnnual: null,
    popular: false,
    description: 'Proyectos a gran escala, plataformas complejas, CRMs, ERPs o sistemas automatizados a medida.',
    ctaText: 'Hablar con Joel',
    features: [
      { text: 'Proyecto personalizado desde cero', included: true },
      { text: 'Análisis detallado de requerimientos', included: true },
      { text: 'Diseño UI/UX exclusivo en Figma', included: true },
      { text: 'Desarrollo de CRM, ERP o plataforma web', included: true },
      { text: 'Integración con pasarelas de pago y APIs', included: true },
      { text: 'Bot de automatización (WhatsApp / Telegram)', included: true },
      { text: 'Soporte prioritario y mantenimiento 24/7', included: true },
      { text: 'Dominio y Hosting premium incluido', included: true }
    ]
  }
];
