/* =========================================================
   Todo el contenido editable del portafolio está aquí.
   Cambia textos, enlaces y proyectos sin tocar los componentes.
   ========================================================= */

export const PORTFOLIO = {
  // ---- Contacto (deja "" lo que no quieras mostrar) ----
  contact: {
    email: "eimy319juliana@gmail.com",
    github: "https://github.com/EimyRuiz",
    linkedin: "",                                   // ej: "https://www.linkedin.com/in/tu-usuario"
    whatsapp: "573217337376",
    cv: "",                                         // ej: "assets/CV-Eimy-Ruiz.pdf"
    // Clave de https://web3forms.com (gratis): pega aquí la "Access Key" que te llega al correo.
    // Con la clave, el formulario envía el mensaje directo a tu correo. Sin ella, abre la app de correo del visitante.
    formKey: "2b0aa5b6-d8c0-4995-a8e4-6d4f7860c8fa",
  },

  // ---- Frases que rotan en el hero ----
  roles: [
    "Frontend con alma visual",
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
      title: "EDUCAN",
      subtitle: "Entrenamiento canino profesional",
      art: "dog",
      cats: ["web", "backend"],
      summary: "Plataforma de adiestramiento canino con tienda en línea y comunidad para dueños de mascotas.",
      description: "Mi proyecto más personal. Nace de mi experiencia como adiestradora: muchas personas buscan adiestramiento en lugares equivocados y no encuentran a alguien que entienda a su mascota. EDUCAN las conecta con adiestradores confiables, que incluso pueden mostrar su certificado para dar más seguridad.",
      tags: ["Python", "Django", "DRF", "Bootstrap 5", "SQLite"],
      highlights: [
        "Adiestradores verificados, con certificado visible para el cliente",
        "Tienda en línea con carrito, detalle de compra y descuentos",
        "Comunidad tipo red social con publicaciones, reacciones y comentarios",
        "Tres roles de usuario (cliente, adiestrador y administrador) y API REST documentada",
      ],
      demo: "https://eimyruiz.pythonanywhere.com",
      code: "https://github.com/EimyRuiz/EduCanSQlite",
    },
    {
      title: "HI-TRAMATIC",
      subtitle: "Taller de mecánica automotriz",
      art: "car",
      status: "En curso",
      cats: ["web", "backend"],
      summary: "Plataforma web para una empresa de mecánica automotriz: servicios, citas y venta de repuestos.",
      description: "Sitio y tienda para Hi-Tramatic, empresa de mecánica automotriz que ofrece scanner, diagnóstico profesional, mantenimiento completo, programación y reparación de módulos, reparación de computadoras automotrices y venta de repuestos.",
      tags: ["Django", "PostgreSQL", "HTMX", "Alpine.js"],
      highlights: [
        "Catálogo de servicios: scanner, diagnóstico, mantenimiento y programación de módulos",
        "Agendamiento de citas para los clientes del taller",
        "Tienda de repuestos con carrito y comprobante de compra",
        "Panel de cliente y panel de administración",
      ],
      demo: "",
      code: "https://github.com/EimyRuiz/Hi-Tramatic",
    },
    {
      title: "HOME TECNO",
      subtitle: "Servicio técnico de celulares",
      art: "phone",
      status: "En curso",
      cats: ["web"],
      summary: "Sitio web para un servicio técnico especializado en reparación de celulares en Sabaneta.",
      description: "Plataforma para Home Tecno, servicio técnico de celulares en Sabaneta (Antioquia), pensada para presentar sus servicios con claridad y facilitar que los clientes los contacten.",
      tags: ["Frontend", "Diseño web", "Responsive"],
      highlights: [
        "Servicios de pantallas: cambio de display y visores",
        "Carga y microelectrónica: puertos de carga, huella, sonido, táctil y micrófono",
        "Soporte adicional: blindajes y desbloqueo de cuentas",
        "Diseño adaptable a celular y enlace directo a sus redes",
      ],
      demo: "",
      code: "https://github.com/EimyRuiz/Hometecno",
    },
  ],
};

export const FILTER_LABELS = { todos: "Todos", web: "Web", backend: "Backend" };

export const ALL_SKILLS = [...new Set(PORTFOLIO.skills.flatMap((c) => c.items.map((i) => i[0])))];

export const TIMELINE = [
  { date: "En proceso", title: "Hi-Tramatic y Home Tecno", text: "Desarrollo de las plataformas web de dos negocios reales: un taller de mecánica automotriz y un servicio técnico de celulares." },
  { date: "2026", title: "Construcción de EDUCAN", text: "Plataforma de adiestramiento canino con tienda en línea, comunidad y adiestradores certificados." },
  { date: "2025 – 2026", title: "Tecnología en Análisis y Desarrollo de Software · SENA", text: "Desarrollo web full stack, bases de datos, calidad de software, seguridad y documentación técnica." },
  { date: "2026", title: "Construcción de bases de datos en MySQL", text: "Diseño, modelado y consultas de bases de datos relacionales." },
  { date: "Formación", title: "Bachillerato", text: "Bachiller académico." },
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
