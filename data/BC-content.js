/**
 * CONTENIDO EDITABLE — Balance Consultores (demo conceptual ficticia)
 * --------------------------------------------------------------------
 * Todo el texto y los datos de contacto viven acá, separados del diseño.
 * Para personalizar la demo, editá solo este archivo.
 */

export const site = {
  name: "Balance Consultores",
  tagline: "Estudio contable",
  // Datos de contacto FICTICIOS — reemplazables.
  whatsapp: "5491145678901", // solo dígitos, formato internacional
  phoneDisplay: "+54 11 4567-8901",
  email: "contacto@balanceconsultores.com.ar",
  address: "Av. del Libertador 5678, Piso 4 — CABA, Argentina",
  hours: "Lunes a viernes, 9:00 a 18:00 h",
  social: {
    linkedin: "#",
    instagram: "#",
  },
  whatsappMessage:
    "Hola Balance Consultores, quisiera solicitar asesoramiento contable.",
};

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Para quiénes", href: "#para-quienes" },
  { label: "Equipo", href: "#equipo" },
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  eyebrow: "Estudio contable",
  title:
    "Gestión contable clara para empresas que necesitan orden, previsión y respaldo profesional.",
  subtitle:
    "Hablás siempre con el mismo profesional, sin jerga y con respuestas a tiempo. Acompañamos a profesionales, PyMEs y empresas a tener sus números en orden.",
  primaryCta: "Consultar por WhatsApp",
  secondaryCta: "Ver servicios",
  stats: [
    { value: "+180", label: "clientes activos" },
    { value: "12", label: "años de experiencia" },
    { value: "100%", label: "obligaciones al día" },
  ],
  // Tarjeta visual del panel (decorativa, datos ilustrativos)
  panel: {
    title: "Resumen del mes",
    period: "Período actual",
    rows: [
      { label: "Obligaciones presentadas", value: "8 / 8" },
      { label: "Vencimientos próximos", value: "3" },
      { label: "Documentación al día", value: "100%" },
    ],
    chart: [38, 52, 44, 66, 58, 74, 69],
  },
};

export const services = {
  index: "01",
  eyebrow: "Servicios",
  title: "Soluciones contables para tu negocio",
  subtitle:
    "Un servicio integral y ordenado, pensado para que dejes de improvisar y tomes decisiones con respaldo.",
  items: [
    {
      title: "Impuestos y presentaciones",
      description:
        "Cálculo, liquidación y presentación de impuestos, DDJJ y regímenes informativos en tiempo y forma.",
    },
    {
      title: "Contabilidad mensual",
      description:
        "Registración ordenada y estados contables claros, mes a mes.",
    },
    {
      title: "Monotributo y autónomos",
      description:
        "Altas, recategorizaciones y control de tu situación ante AFIP.",
    },
    {
      title: "Sueldos y cargas sociales",
      description:
        "Liquidación de haberes y obligaciones laborales sin errores.",
    },
    {
      title: "Constitución de sociedades",
      description:
        "Asesoramiento y gestión integral para constituir tu empresa.",
    },
    {
      title: "Consultoría y finanzas",
      description:
        "Análisis de números y acompañamiento estratégico para ordenar y hacer crecer tu negocio.",
    },
  ],
};

export const audience = {
  index: "02",
  eyebrow: "Para quiénes trabajamos",
  title: "Acompañamos a cada tipo de negocio",
  subtitle:
    "Adaptamos el servicio al tamaño y la etapa de cada cliente, con la misma claridad y orden.",
  items: [
    {
      title: "Profesionales independientes",
      description: "Orden fiscal simple para que te enfoques en tu actividad.",
    },
    {
      title: "Emprendedores",
      description: "Bases contables claras desde el primer día.",
    },
    {
      title: "PyMEs",
      description: "Gestión integral para crecer con previsibilidad.",
    },
    {
      title: "Empresas familiares",
      description: "Orden y planificación para sostener el negocio en el tiempo.",
    },
    {
      title: "Sociedades",
      description: "Cumplimiento societario y contable sin sobresaltos.",
    },
    {
      title: "Comercios",
      description: "Control de impuestos, sueldos y números del día a día.",
    },
  ],
};

export const benefits = {
  index: "03",
  eyebrow: "Beneficios",
  title: "Lo que ganás al trabajar con nosotros",
  subtitle:
    "Más que cumplir obligaciones: orden, tranquilidad y mejores decisiones.",
  items: [
    {
      title: "Información clara, sin jerga",
      description: "Te explicamos tus números en palabras simples.",
    },
    {
      title: "Cumplimiento fiscal",
      description: "Obligaciones presentadas en tiempo y forma.",
    },
    {
      title: "Orden administrativo",
      description: "Tu documentación organizada y siempre accesible.",
    },
    {
      title: "Planificación",
      description: "Previsión de vencimientos, costos e impuestos.",
    },
    {
      title: "Siempre la misma persona",
      description: "Te atiende quien conoce tu caso, no un call center.",
    },
    {
      title: "Menos improvisación",
      description: "Decisiones basadas en datos, no en estimaciones.",
    },
  ],
};

export const process = {
  index: "04",
  eyebrow: "Proceso de atención",
  title: "Cómo trabajamos con vos",
  subtitle:
    "Un proceso simple y ordenado para poner tu gestión contable en orden y mantenerla así.",
  steps: [
    {
      title: "Relevamos tu situación",
      description:
        "Analizamos tu actividad, obligaciones actuales y necesidades.",
    },
    {
      title: "Organizamos la documentación",
      description:
        "Ordenamos tu información contable y fiscal desde la base.",
    },
    {
      title: "Definimos prioridades",
      description:
        "Establecemos un plan claro con vencimientos y responsabilidades.",
    },
    {
      title: "Te acompañamos mes a mes",
      description:
        "Gestionamos y controlamos tu contabilidad de forma continua.",
    },
    {
      title: "Mejores decisiones",
      description:
        "Te damos información clara para decidir con respaldo.",
    },
  ],
};

export const team = {
  index: "05",
  eyebrow: "El equipo",
  title: "Quién va a llevar tus números",
  subtitle:
    "Trabajás directo con el profesional a cargo de tu cuenta. Sin intermediarios ni respuestas impersonales.",
  members: [
    {
      name: "Cra. Paula Bianchi",
      role: "Contadora · Socia titular",
      bio: "Lidera la relación con cada cliente y la estrategia impositiva. Más de 12 años con PyMEs y profesionales.",
      credential: "Matrícula CPCECABA · UBA",
      imageUrl:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Retrato de la Cra. Paula Bianchi, socia titular",
    },
    {
      name: "Cr. Diego Funes",
      role: "Contador · Impuestos y sueldos",
      bio: "A cargo de liquidaciones, sueldos y presentaciones. Foco en cumplimiento y plazos.",
      credential: "Matrícula CPCECABA · UADE",
      imageUrl:
        "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Retrato del Cr. Diego Funes, contador del estudio",
    },
  ],
};

export const testimonials = {
  index: "06",
  eyebrow: "Testimonios",
  title: "Lo que dicen quienes ya trabajan con nosotros",
  items: [
    {
      quote:
        "Tenía todo desordenado y atrasado. En dos meses pusieron mi situación al día y ahora sé exactamente qué pago y cuándo.",
      author: "Marina G.",
      role: "Monotributista — Diseño",
    },
    {
      quote:
        "Lo mejor es que siempre hablo con la misma persona y me explican sin vueltas. Dejé de vivir con miedo a AFIP.",
      author: "Estudio Norte",
      role: "PyME — 14 empleados",
    },
    {
      quote:
        "Migramos toda la contabilidad del comercio sin frenar la operación. Respuestas rápidas y claras.",
      author: "Almacén Belgrano",
      role: "Comercio — Responsable inscripto",
    },
  ],
};

export const faq = {
  index: "07",
  eyebrow: "Preguntas frecuentes",
  title: "Respuestas a lo que solés consultar",
  items: [
    {
      q: "¿Trabajan con monotributistas y responsables inscriptos?",
      a: "Sí. Atendemos ambos regímenes, desde monotributistas que recién empiezan hasta responsables inscriptos con operatoria compleja, adaptando el servicio a cada caso.",
    },
    {
      q: "¿Atienden empresas y profesionales independientes?",
      a: "Trabajamos con profesionales independientes, emprendedores, PyMEs, empresas familiares, sociedades y comercios. El servicio se adapta al tamaño y la etapa de cada negocio.",
    },
    {
      q: "¿Pueden ayudarme a ordenar mi situación fiscal?",
      a: "Sí. Uno de nuestros focos es justamente regularizar y ordenar situaciones fiscales: relevamos el estado actual, organizamos la documentación y definimos un plan claro.",
    },
    {
      q: "¿Ofrecen asesoramiento mensual?",
      a: "Sí. La mayoría de nuestros clientes trabaja con un acompañamiento mensual que incluye gestión, control de vencimientos y consultas, para mantener todo al día.",
    },
    {
      q: "¿Qué documentación necesito para empezar?",
      a: "Para una primera reunión alcanza con tus datos fiscales básicos y un panorama de tu actividad. Luego te indicamos con precisión qué documentación necesitamos según tu caso.",
    },
  ],
};

export const finalCta = {
  eyebrow: "Próximo paso",
  title: "Ordená la gestión contable de tu negocio.",
  text: "Escribinos por WhatsApp y te orientamos sobre el servicio más adecuado para tu situación. Sin compromiso.",
  primaryButton: "Consultar por WhatsApp",
  secondaryButton: "Completar formulario",
};

export const contact = {
  index: "08",
  eyebrow: "Contacto",
  title: "Solicitá tu asesoramiento",
  subtitle:
    "La forma más rápida es por WhatsApp. Si preferís, dejanos tu consulta por el formulario y te respondemos para coordinar una reunión.",
  formNote:
    "Al enviar este formulario aceptás ser contactado por Balance Consultores. Tus datos se tratan de forma confidencial.",
};
