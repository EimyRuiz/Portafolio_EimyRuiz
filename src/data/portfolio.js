/* =========================================================
   Todo el contenido editable del portafolio está aquí.
   Cambia textos, enlaces y proyectos sin tocar los componentes.
   ========================================================= */

export const PORTFOLIO = {
  // ---- Contacto (deja "" lo que no quieras mostrar) ----
  contact: {
    email: "tucorreo@gmail.com",                   // <-- CAMBIA ESTO por tu correo real
    github: "https://github.com/eimyruiz",
    linkedin: "",                                   // ej: "https://www.linkedin.com/in/tu-usuario"
    whatsapp: "",                                   // solo números con indicativo, ej: "573001234567"
    cv: "",                                         // ej: "assets/CV-Eimy-Ruiz.pdf"
  },

  // ---- Frases que rotan en el hero ----
  roles: [
    "Desarrolladora de software",
    "Backend con Django",
    "Interfaces limpias",
    "Calidad de software",
  ],

  // ---- Habilidades por categoría ----
  skills: [
    { id: "backend", label: "Backend", items: [
      ["Python", "Lenguaje principal"], ["Django", "Framework web"], ["Django REST Framework", "APIs REST"],
      ["Node.js", "JavaScript en servidor"], ["drf-spectacular", "Swagger / Redoc"],
    ]},
    { id: "frontend", label: "Frontend", items: [
      ["HTML5", "Estructura semántica"], ["CSS3", "Diseño responsive"], ["JavaScript", "Interactividad"], ["Bootstrap 5", "Componentes"],
    ]},
    { id: "datos", label: "Datos", items: [
      ["SQLite", "ORM de Django"], ["PostgreSQL", "Relacional"], ["MySQL", "Relacional"], ["MongoDB", "NoSQL"], ["Supabase", "Backend como servicio"],
    ]},
    { id: "calidad", label: "Calidad", items: [
      ["Playwright", "Pruebas E2E"], ["JMeter", "Pruebas de carga"], ["OWASP ZAP", "Seguridad"], ["Postman", "Pruebas de API"],
    ]},
    { id: "herramientas", label: "Herramientas", items: [
      ["Git y GitHub", "Control de versiones"], ["Trello", "Gestión de tareas"],
    ]},
  ],

  // ---- Proyectos ----
  // cats: web | backend | calidad   ·   status: "En curso" (opcional)
  projects: [
    {
      title: "HI-TRAMATIC",
      status: "En curso",
      cats: ["web", "backend"],
      summary: "Sitio web y tienda para el taller de mecánica automotriz de mi familia. Proyecto personal en construcción.",
      description: "Proyecto personal que estoy construyendo para el taller de mi familia, especializado en cajas automáticas, repuestos y diagnóstico. Lo desarrollo con lo que aprendí en el SENA y con lo que sigo aprendiendo.",
      tags: ["Django", "PostgreSQL", "HTMX", "Alpine.js"],
      highlights: [
        "Agendamiento de citas y sitio público con los servicios del taller",
        "Tienda con carrito, registro de clientes y comprobante de compra",
        "Panel para el cliente (perfil, pedidos y citas) y panel de administración",
        "Desarrollo por fases: sitio y citas, tienda y pagos, y después facturación",
      ],
      demo: "",
      code: "",
    },
    {
      title: "EDUCAN",
      cats: ["web", "backend"],
      summary: "Plataforma de adiestramiento canino que conecta dueños con entrenadores, con tienda y blog social.",
      description: "Nació de mi experiencia real como adiestradora. Reúne servicios de entrenamiento, una tienda de productos para mascotas y un blog donde los usuarios comparten casos de sus perros.",
      tags: ["Python", "Django", "DRF", "Bootstrap 5", "SQLite"],
      highlights: [
        "Tres roles de usuario: cliente, adiestrador y administrador",
        "API REST con CRUD por recurso y documentación automática",
        "Tienda con carrito, detalle de compra y descuentos",
        "Blog tipo red social con reacciones y comentarios",
      ],
      demo: "https://eimyruiz.github.io/EDUCAN__/",
      code: "https://github.com/eimyruiz",
    },
    {
      title: "ALQUIPC",
      cats: ["web"],
      summary: "Software para gestionar el alquiler de equipos de cómputo.",
      description: "Aplicación desarrollada durante mi formación en ADSO para administrar el préstamo y alquiler de equipos de cómputo de forma ordenada.",
      tags: ["Gestión", "ADSO"],
      highlights: ["Registro y control de equipos", "Gestión de alquileres", "Evaluada con un cuestionario de calidad en uso"],
      demo: "",
      code: "",
    },
    {
      title: "Alquiler de habitaciones",
      cats: ["web", "calidad"],
      summary: "Mini app para alquilar habitaciones y apartamentos, probada de punta a punta.",
      description: "Plataforma de alquiler construida con Node.js y Supabase, con pruebas end-to-end automatizadas usando Playwright.",
      tags: ["Node.js", "Supabase", "Playwright"],
      highlights: ["Flujos principales automatizados con Playwright", "Datos y autenticación con Supabase", "Investigación y documentación de la herramienta de pruebas"],
      demo: "",
      code: "",
    },
    {
      title: "Calidad y seguridad",
      cats: ["calidad"],
      summary: "Pruebas de carga y de seguridad aplicadas sobre EDUCAN.",
      description: "Plan de pruebas para medir el rendimiento con JMeter y detectar vulnerabilidades con OWASP ZAP, con su respectiva documentación.",
      tags: ["JMeter", "OWASP ZAP", "Postman"],
      highlights: ["Pruebas de carga con JMeter", "Análisis de vulnerabilidades con OWASP ZAP", "Informes y evidencias documentadas"],
      demo: "",
      code: "",
    },
    {
      title: "Pasarela de pagos",
      cats: ["backend"],
      summary: "Integración de pagos en línea con Wompi para un taller.",
      description: "Trabajo real para un negocio: primero se prueba el flujo de pago en el entorno de pruebas (sandbox) y después se pasa a producción.",
      tags: ["Wompi", "API", "Sandbox"],
      highlights: ["Integración con la API de Wompi", "Pruebas en sandbox antes de producción", "Pensada para un negocio real"],
      demo: "",
      code: "",
    },
  ],
};

export const FILTER_LABELS = { todos: "Todos", web: "Web", backend: "Backend", calidad: "Calidad" };

export const ALL_SKILLS = [...new Set(PORTFOLIO.skills.flatMap((c) => c.items.map((i) => i[0])))];

export const TIMELINE = [
  { date: "Ahora", title: "HI-TRAMATIC · proyecto personal", text: "Sitio web y tienda para el taller de mi familia, construido con lo que aprendí en el SENA." },
  { date: "2026", title: "Etapa productiva (prácticas)", text: "Paso del aula a un entorno real de trabajo, aplicando todo lo construido durante la formación." },
  { date: "2025 – 2026", title: "Tecnólogo en Análisis y Desarrollo de Software · SENA", text: "Desarrollo web full stack, bases de datos, calidad de software, seguridad y documentación técnica." },
  { date: "En paralelo", title: "Adiestradora canina", text: "Valoración, clases y acompañamiento a dueños y mascotas. Una experiencia que inspiró EDUCAN." },
];

// "Cómo trabajo": pasos del proceso
export const PROCESS = [
  { title: "Entender", text: "Escucho el problema y aclaro qué se necesita antes de escribir una línea de código." },
  { title: "Planear", text: "Ordeno ideas, datos y fases para construir con calma y sin sorpresas." },
  { title: "Construir", text: "Código limpio y fácil de mantener, con Django, APIs y componentes reutilizables." },
  { title: "Probar", text: "Pruebas funcionales, de carga y de seguridad antes de entregar." },
];

// Etiqueta corta de cada proyecto (se deduce de sus categorías)
export const KIND_LABELS = { web: "Web", backend: "Backend", calidad: "Calidad" };

// Portada de cada proyecto: si guardas una imagen en public/assets/proyectos/ y la escribes en
// el campo `image` del proyecto (ej: image: "assets/proyectos/educan.jpg"), se usa en lugar del dibujo.
