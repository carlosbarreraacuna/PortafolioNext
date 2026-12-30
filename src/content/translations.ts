// Contenido del portafolio. No hay API ni BD en este proyecto: este archivo es la unica fuente de datos
// y las secciones solo leen de aqui. Regla de redaccion: sin guiones largos, un separador por linea.

export type Lang = "es" | "en";

// Texto con resaltados: cada tramo es texto plano o [texto, color del marcador].

const es = {
  nav: { about: "Sobre mí", skills: "Servicios", work: "Proyectos", career: "Trayectoria", stack: "Stack", contact: "Contacto", cta: "Hablemos" },
  hero: {
    name: "Carlos Barrera",
    nameTop: "Carlos",
    nameBottom: "Barrera",
    role: "Desarrollador Full Stack en Cartagena",
    cta: "Ver proyectos",
    hint: "Mueve el cursor para llamarme",
    hintTouch: "Tócame para saludarte",
    messages: {
      left: "¿Hay alguien a la izquierda?",
      right: "¿Hay alguien a la derecha?",
      hey: "¡Hey, eres tú!",
      hi: "¡Holaaa!",
      check: "Mira mi portafolio",
    },
    photoAlt: "Personaje 3D de Carlos Barrera trabajando en su laptop con audífonos; saluda al visitante y señala el portafolio",
  },
  about: {
    head: ["Detrás del", "teclado"],
    intro: "Soy Carlos, Ingeniero de Sistemas en Cartagena de Indias. Construyo y mantengo plataformas web que la gente usa todos los días.",
    facts: [
      { value: "3+", label: "años de experiencia" },
      { value: "10+", label: "plataformas" },
    ],
    blocks: [
      { title: "Qué construyo", text: "Gestión documental, mesas de ayuda, expedientes sancionatorios y sistemas universitarios, con modelos de IA para clasificar y analizar documentos." },
      { title: "Con qué trabajo", text: "De punta a punta, desde la base de datos hasta la interfaz.", tags: ["Laravel", "Next.js", "PostgreSQL", "Node.js", "NestJS", "APIs REST", "OAuth 2.0", "Gmail y Calendar"] },
      { title: "Qué me importa", text: "Software estable, roles y permisos bien pensados y que nadie tenga que llamar para usarlo. Antes de programar hice soporte técnico y administré dominios." },
    ],
    close: "Cuéntame tu problema",
  },
  pictures: {
    arch: { alt: "Carlos en 3D dibujando en una pizarra de vidrio la arquitectura de un sistema: API, Auth, PostgreSQL, Queue y Next.js" },
    desk: { alt: "Carlos en 3D trabajando en dos monitores, uno con código y otro con un panel administrativo con tablas y gráficos", caption: "El panel que usa el equipo todos los días." },
    wave: { alt: "Carlos en 3D saludando con una mano y una taza de café en la otra" },
  },
  services: {
    head: ["Software que sostiene", "la operación"],
    text: "Cuatro frentes que cubro solo o con tu equipo. Todo queda documentado y listo para crecer.",
    cta: "Cuéntame tu proyecto",
    rows: [
      { t: "Desarrollo full stack", d: "Aplicaciones web de punta a punta: Laravel o NestJS en el backend, Next.js o React en el frontend y PostgreSQL bien indexado.", items: ["Laravel", "Next.js", "NestJS"] },
      { t: "Interfaces y experiencia", d: "Pantallas claras, accesibles y responsivas para gente que trabaja en ellas ocho horas al día.", items: ["Tailwind CSS", "ShadCN UI", "Accesibilidad"] },
      { t: "Integraciones e IA", d: "Asistentes con IA, clasificación de documentos y chat conectado a tus datos, además de Gmail, Google Calendar, OAuth 2.0 y webhooks.", items: ["Claude y Gemini", "OAuth 2.0", "Gmail API"] },
      { t: "Soporte y operación TI", d: "Soporte a usuarios, gestión de accesos, escalamiento de incidentes y monitoreo para que todo siga en pie.", items: ["Help Desk", "Microsoft 365", "Monitoreo"] },
    ],
  },
  work: {
    head: ["Proyectos", "seleccionados"],
    items: [
      { name: "Expedientes sancionatorios", kind: "NestJS, Next.js", title: "Sistema de Expedientes Sancionatorios", where: "FUNDATICS", year: "2025", tags: ["NestJS", "Next.js", "PostgreSQL", "Python"], text: "Gestión de procesos disciplinarios: expedientes, etapas, asignación de casos y seguimiento de plazos vencidos.", image: "/sancionatorio.png", w: 1918, h: 855, alt: "Captura del sistema de expedientes sancionatorios" },
      { name: "Help Desk institucional", kind: "Laravel, Gmail API", title: "Help Desk Institucional", where: "FUNDATICS", year: "2025", tags: ["Laravel", "Next.js", "PostgreSQL", "OAuth 2.0", "Gmail API"], text: "Mesa de ayuda con tickets, asignación y estados, conectada en ambos sentidos con Gmail y Google Calendar.", image: "/helpdesk.png", w: 1918, h: 757, alt: "Captura del portal Help Desk institucional" },
      { name: "Gestión documental", kind: "Laravel, IA", title: "Sistema de Gestión Documental", where: "FUNDATICS", year: "2025", tags: ["Laravel", "React", "PostgreSQL", "IA"], text: "Clasificación, procesamiento y análisis de documentos con modelos de IA integrados al flujo de trabajo.", image: "/gd.png", w: 1883, h: 885, alt: "Captura del sistema de gestión documental" },
      { name: "Atención psicológica", kind: "Laravel, Tailwind", title: "Sistema de Atención Psicológica", where: "Tecnológico Comfenalco", year: "2024", tags: ["Laravel", "Tailwind", "PostgreSQL", "Spatie"], text: "Atención psicológica universitaria con validaciones robustas y acceso controlado por roles.", image: "/sap.png", w: 1868, h: 626, alt: "Captura del sistema de atención psicológica" },
    ],
  },
  career: {
    head: ["Dónde he", "trabajado"],
    jobs: [
      { role: "Desarrollador Full Stack y Soporte TI", org: "FUNDATICS", period: "2025 a 2026",
        bullets: ["Sistema de gestión documental, Help Desk y portales administrativos con Laravel y Next.js.", "Servicios backend en Node.js y NestJS para integraciones y APIs REST institucionales.", "Gmail y Google Calendar integrados a tickets y agenda; roles y permisos en todas las plataformas.", "Asistentes con IA que clasifican tickets, sugieren respuestas y resumen casos en el Help Desk.", "Clasificación de expedientes en PDF y chat con acceso a datos del sistema, con control de uso y costos."] },
      { role: "Desarrollador Full Stack", org: "Tecnológico Comfenalco", period: "2023 a 2024",
        bullets: ["Sistema de Atención Psicológica y Software para Prácticas Universitarias.", "Optimización de consultas PostgreSQL y validaciones en backend y frontend.", "Roles y permisos con Spatie para controlar el acceso por función."] },
      { role: "Auxiliar de Sistemas", org: "ETEC S.A.", period: "2022 a 2023",
        bullets: ["Mantenimiento y actualización de equipos.", "Administración del dominio: usuarios, contraseñas y permisos.", "Soporte en Windows, sistemas operativos y bases de datos."] },
    ],
    eduHead: "Formación",
    edu: [
      { b: "Ingeniería de Sistemas", s: "Tecnológico Comfenalco", y: "2025" },
      { b: "Introducción al Desarrollo Front-End", s: "Coursera", y: "2025" },
      { b: "Tecnólogo en Desarrollo de Software", s: "Tecnológico Comfenalco", y: "2022" },
      { b: "Microsoft 365: Servicios y Productividad", s: "SENA", y: "2022" },
      { b: "Bases de datos y sistemas de gestión", s: "SENA", y: "2022" },
      { b: "Curso Profesional de Git y GitHub", s: "Platzi", y: "2022" },
    ],
  },
  stack: {
    head: ["Con qué", "construyo"],
    text: "Lo que uso a diario en producción, y lo que mantiene todo funcionando alrededor.",
    groups: [
      { title: "Lenguajes", tools: ["PHP", "JavaScript", "TypeScript", "SQL"] },
      { title: "Frameworks", tools: ["Laravel", "Next.js", "React", "Node.js", "NestJS", "Tailwind CSS"] },
      { title: "Datos e integraciones", tools: ["PostgreSQL", "REST APIs", "OAuth 2.0", "Webhooks", "Gmail API", "Google Calendar"] },
      { title: "Inteligencia artificial", tools: ["Claude API", "Gemini", "Vertex AI", "Groq (Llama)", "Function calling", "Python", "FastAPI"] },
      { title: "Herramientas", tools: ["Git", "GitHub", "GitLab", "Postman", "Microsoft 365"] },
    ],
  },
  contact: {
    head: "Construyamos algo",
    lead: "¡Hola! ¿Qué tienes en mente? Cuéntamelo como se lo contarías a un colega.",
    formHead: "¿En qué te ayudo?",
    direct: "Si prefieres, búscame directo",
    note: "Lo leo y te respondo yo.",
    topic: "Tema",
    topics: [
      { label: "Un proyecto nuevo", hint: "Quiero crear una plataforma para..." },
      { label: "Mejorar algo", hint: "Tengo un sistema y me gustaría que..." },
      { label: "Soporte", hint: "Algo dejó de funcionar y..." },
      { label: "Solo saludar", hint: "¡Hola, Carlos! Vi tu portafolio y..." },
    ],
    copy: "Copiar correo",
    copied: "Correo copiado",
    phone: "Teléfono",
    basedValue: "Cartagena de Indias, Colombia",
    hoursValue: "GMT-5, lunes a viernes",
    form: {
      name: "¿Cómo te llamas?", email: "¿A qué correo te respondo?", phone: "Teléfono, si prefieres que te llame (opcional)", message: "Tu mensaje",
      send: "Enviar mensaje", sending: "Enviando",
      success: "¡Gracias! Tu mensaje ya me llegó. Te respondo pronto.",
      error: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
      required: "Me falta este dato.",
      invalidEmail: "Escribe un correo válido.",
    },
  },
  footer: { reach: "Contacto directo", sections: "Secciones", social: "Redes", legal: "© 2026 Carlos Barrera Acuña", top: "Volver arriba" },
  ui: { skip: "Saltar al contenido", menu: "Abrir menú", close: "Cerrar menú", toLight: "Cambiar a modo claro", toDark: "Cambiar a modo oscuro", language: "Idioma" },
};

export type Dict = typeof es;

const en: Dict = {
  nav: { about: "About", skills: "Services", work: "Work", career: "Career", stack: "Stack", contact: "Contact", cta: "Let's talk" },
  hero: {
    name: "Carlos Barrera",
    nameTop: "Carlos",
    nameBottom: "Barrera",
    role: "Full Stack Developer in Cartagena",
    cta: "View work",
    hint: "Move cursor to call me!",
    hintTouch: "Tap me to say hi",
    messages: {
      left: "Anyone here on the left?",
      right: "Anyone here on the right?",
      hey: "Hey, it's you!",
      hi: "Hiiii!",
      check: "Check out the portfolio",
    },
    photoAlt: "3D character of Carlos Barrera working on his laptop with headphones; he waves at the visitor and points to the portfolio",
  },
  about: {
    head: ["Behind the", "keyboard"],
    intro: "I'm Carlos, a Systems Engineer in Cartagena, Colombia. I build and maintain web platforms that people use every day.",
    facts: [
      { value: "3+", label: "years of experience" },
      { value: "10+", label: "platforms" },
    ],
    blocks: [
      { title: "What I build", text: "Document management, help desks, disciplinary case files and university systems, with AI models to classify and analyse documents." },
      { title: "What I use", text: "End to end, from the database to the interface.", tags: ["Laravel", "Next.js", "PostgreSQL", "Node.js", "NestJS", "REST APIs", "OAuth 2.0", "Gmail and Calendar"] },
      { title: "What I care about", text: "Stable software, well-planned roles and permissions, and nobody needing to call for help to use it. Before coding I did IT support and ran domains." },
    ],
    close: "Tell me your problem",
  },
  pictures: {
    arch: { alt: "3D Carlos drawing a system architecture on a glass whiteboard: API, Auth, PostgreSQL, Queue and Next.js" },
    desk: { alt: "3D Carlos working on two monitors, one with code and one with an admin dashboard of tables and charts", caption: "The dashboard the team uses every day." },
    wave: { alt: "3D Carlos waving with one hand and holding a coffee mug in the other" },
  },
  services: {
    head: ["Software that keeps", "the work running"],
    text: "Four fronts I cover alone or with your team. Everything is documented and ready to grow.",
    cta: "Tell me about your project",
    rows: [
      { t: "Full stack development", d: "End-to-end web apps: Laravel or NestJS on the backend, Next.js or React on the frontend and well-indexed PostgreSQL.", items: ["Laravel", "Next.js", "NestJS"] },
      { t: "Interfaces and UX", d: "Clear, accessible, responsive screens for people who work in them eight hours a day.", items: ["Tailwind CSS", "ShadCN UI", "Accessibility"] },
      { t: "Integrations and AI", d: "AI assistants, document classification and chat connected to your data, plus Gmail, Google Calendar, OAuth 2.0 and webhooks.", items: ["Claude and Gemini", "OAuth 2.0", "Gmail API"] },
      { t: "IT support and operations", d: "User support, access management, incident escalation and monitoring to keep everything up.", items: ["Help Desk", "Microsoft 365", "Monitoring"] },
    ],
  },
  work: {
    head: ["Selected", "work"],
    items: [
      { name: "Disciplinary case files", kind: "NestJS, Next.js", title: "Disciplinary Case Management System", where: "FUNDATICS", year: "2025", tags: ["NestJS", "Next.js", "PostgreSQL", "Python"], text: "Disciplinary process management: case files, stages, case assignment and overdue deadline tracking.", image: "/sancionatorio.png", w: 1918, h: 855, alt: "Screenshot of the disciplinary case management system" },
      { name: "Institutional help desk", kind: "Laravel, Gmail API", title: "Institutional Help Desk", where: "FUNDATICS", year: "2025", tags: ["Laravel", "Next.js", "PostgreSQL", "OAuth 2.0", "Gmail API"], text: "Help desk with tickets, assignment and statuses, connected both ways with Gmail and Google Calendar.", image: "/helpdesk.png", w: 1918, h: 757, alt: "Screenshot of the institutional help desk portal" },
      { name: "Document management", kind: "Laravel, AI", title: "Document Management System", where: "FUNDATICS", year: "2025", tags: ["Laravel", "React", "PostgreSQL", "AI"], text: "Document classification, processing and analysis with AI models built into the workflow.", image: "/gd.png", w: 1883, h: 885, alt: "Screenshot of the document management system" },
      { name: "Psychological care", kind: "Laravel, Tailwind", title: "Psychological Care System", where: "Tecnológico Comfenalco", year: "2024", tags: ["Laravel", "Tailwind", "PostgreSQL", "Spatie"], text: "University psychological care with robust validations and role-based access.", image: "/sap.png", w: 1868, h: 626, alt: "Screenshot of the psychological care system" },
    ],
  },
  career: {
    head: ["Where I've", "worked"],
    jobs: [
      { role: "Full Stack Developer and IT Support", org: "FUNDATICS", period: "2025 to 2026",
        bullets: ["Document management system, Help Desk and admin portals with Laravel and Next.js.", "Node.js and NestJS backend services for integrations and institutional REST APIs.", "Gmail and Google Calendar wired into tickets and scheduling; roles and permissions everywhere.", "AI assistants that classify tickets, suggest replies and summarise cases in the Help Desk.", "PDF case file classification and a chat with access to system data, with usage and cost controls."] },
      { role: "Full Stack Developer", org: "Tecnológico Comfenalco", period: "2023 to 2024",
        bullets: ["Psychological Care System and University Practices Software.", "PostgreSQL query optimization and validations on backend and frontend.", "Roles and permissions with Spatie for function-based access."] },
      { role: "Systems Assistant", org: "ETEC S.A.", period: "2022 to 2023",
        bullets: ["Equipment maintenance and updates.", "Domain administration: users, passwords and permissions.", "Windows, operating system and database support."] },
    ],
    eduHead: "Education",
    edu: [
      { b: "Systems Engineering", s: "Tecnológico Comfenalco", y: "2025" },
      { b: "Intro to Front-End Development", s: "Coursera", y: "2025" },
      { b: "Software Development Technologist", s: "Tecnológico Comfenalco", y: "2022" },
      { b: "Microsoft 365: Services and Productivity", s: "SENA", y: "2022" },
      { b: "Databases and management systems", s: "SENA", y: "2022" },
      { b: "Professional Git and GitHub Course", s: "Platzi", y: "2022" },
    ],
  },
  stack: {
    head: ["What I", "build with"],
    text: "What I use in production every day, and what keeps everything running around it.",
    groups: [
      { title: "Languages", tools: ["PHP", "JavaScript", "TypeScript", "SQL"] },
      { title: "Frameworks", tools: ["Laravel", "Next.js", "React", "Node.js", "NestJS", "Tailwind CSS"] },
      { title: "Data and integrations", tools: ["PostgreSQL", "REST APIs", "OAuth 2.0", "Webhooks", "Gmail API", "Google Calendar"] },
      { title: "Artificial intelligence", tools: ["Claude API", "Gemini", "Vertex AI", "Groq (Llama)", "Function calling", "Python", "FastAPI"] },
      { title: "Tools", tools: ["Git", "GitHub", "GitLab", "Postman", "Microsoft 365"] },
    ],
  },
  contact: {
    head: "Let's build something",
    lead: "Hi! What do you have in mind? Tell me the way you would tell a colleague.",
    formHead: "How can I help?",
    direct: "Or reach me directly",
    note: "I read it and reply myself.",
    topic: "Topic",
    topics: [
      { label: "A new project", hint: "I want to build a platform for..." },
      { label: "Improve something", hint: "I have a system and I would like it to..." },
      { label: "Support", hint: "Something stopped working and..." },
      { label: "Just saying hi", hint: "Hi Carlos! I saw your portfolio and..." },
    ],
    copy: "Copy email",
    copied: "Email copied",
    phone: "Phone",
    basedValue: "Cartagena de Indias, Colombia",
    hoursValue: "GMT-5, Monday to Friday",
    form: {
      name: "What is your name?", email: "Where should I reply?", phone: "Phone, if you prefer a call (optional)", message: "Your message",
      send: "Send message", sending: "Sending",
      success: "Thanks! Your message reached me. I'll reply soon.",
      error: "The message could not be sent. Please try again.",
      required: "I still need this one.",
      invalidEmail: "Enter a valid email.",
    },
  },
  footer: { reach: "Reach me", sections: "Sections", social: "Social", legal: "© 2026 Carlos Barrera Acuña", top: "Back to top" },
  ui: { skip: "Skip to content", menu: "Open menu", close: "Close menu", toLight: "Switch to light mode", toDark: "Switch to dark mode", language: "Language" },
};

export const TRANSLATIONS: Record<Lang, Dict> = { es, en };

// Datos de contacto y redes (los mismos que usaba la home anterior).
export const CONTACT = {
  email: "carlos.barreraacuna@gmail.com",
  phone: "+57 301 350 2893",
  phoneHref: "tel:+573013502893",
  linkedin: "https://www.linkedin.com/in/carlosbarrera2/",
  github: "https://github.com/carlosbarreraacuna",
  instagram: "https://instagram.com",
};

// Logos del stack disponibles en /public/habilidades (el resto de herramientas va solo como texto).
export const TOOL_LOGOS: Record<string, string> = {
  PHP: "php",
  JavaScript: "javascript",
  TypeScript: "typescript",
  Laravel: "laravel",
  "Next.js": "next-js",
  React: "react",
  PostgreSQL: "postgresql",
};
