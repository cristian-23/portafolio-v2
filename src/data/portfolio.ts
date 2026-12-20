import type { Locale } from "@/i18n/config";

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export type ProjectCategory = "production" | "web" | "mobile";

export interface ProjectItem {
  slug: string;
  featured: boolean;
  isPrivate: boolean;
  categories: ProjectCategory[];
  year: string;
  role: LocalizedText;
  title: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  architecture: LocalizedList;
  highlights: LocalizedList;
  impact: LocalizedText;
  stack: string[];
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  product: string;
  period: string;
  location: string;
  role: LocalizedText;
  summary: LocalizedText;
  achievements: LocalizedList;
  stack: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: { name: string; core?: boolean }[];
}

export interface EducationItem {
  id: string;
  title: LocalizedText;
  institution: string;
  period: LocalizedText;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  year: string;
  href: string;
  icon: "graduation" | "smartphone" | "cpu";
}

export const portfolioData = {
  profile: {
    name: "Jonn Cristian Blanco Leandro",
    shortName: "Cristian Blanco",
    role: "Full Stack Developer",
    experienceYears: "2.5+",
    location: "Santa Cruz, Bolivia",
    email: "cristianblancoleandro@gmail.com",
    phone: "+591 62091221",
    whatsappUrl: "https://api.whatsapp.com/send?phone=59162091221",
    githubUrl: "https://github.com/Cristian-23",
    linkedinUrl: "https://www.linkedin.com/in/cristian-blanco-l23/",
    avatarUrl: "/images/avatar.jpg",
    cvUrl: "/cv.html",
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL || "https://cristian-blanco.netlify.app",
  },
  experience: [
    {
      id: "fos-condaty",
      company: "FOS",
      product: "Condaty — Plataforma de gestión de condominios y accesos",
      period: "Sep 2023 – Feb 2026",
      location: "Bolivia · Remoto / Híbrido",
      role: {
        es: "Desarrollador Frontend / Full Stack Web & Mobile",
        en: "Frontend / Full Stack Web & Mobile Developer",
      },
      summary: {
        es: "Desarrollo integral de la plataforma web administrativa en Next.js y las aplicaciones móviles nativas en React Native para guardias y residentes.",
        en: "End-to-end development of the administrative Next.js web platform and native React Native mobile apps for security guards and residents.",
      },
      achievements: {
        es: [
          "Colaboré en la creación desde cero de la aplicación web de administración utilizando Next.js y CSS Modules (evolucionando desde React y Tailwind).",
          "Adquirí dominio para desarrollar y gestionar aplicaciones móviles nativas en React Native en tan solo un mes, participando desde cero en la app de guardias y residentes.",
          "Construí el sistema de control de accesos mediante códigos QR e integré Cloudinary para la gestión eficiente de archivos multimedia.",
          "Implementé módulos clave de negocio: reservas de áreas sociales, encuestas, publicaciones, roles/permisos y sincronización de contactos.",
          "Optimicé el rendimiento de las vistas principales, reduciendo notablemente los tiempos de carga en dispositivos de gama media.",
          "Trabajé bajo metodología Scrum con Git, GitHub, Jira y Figma manteniendo estándares de Clean Code y Code Review.",
        ],
        en: [
          "Co-built the administrative web application from scratch using Next.js and CSS Modules (evolving from an earlier React and Tailwind codebase).",
          "Ramped up to production native mobile development in React Native within one month, building both the security guard and resident apps from the ground up.",
          "Engineered the QR code access control flow and integrated Cloudinary for reliable multimedia upload and optimization.",
          "Delivered core product modules: social area reservations, surveys, community posts, role-based permissions, and contact synchronization.",
          "Optimized rendering and data fetching across key screens, noticeably reducing load times on mid-range devices.",
          "Collaborated in Scrum sprints using Git, GitHub, Jira, and Figma under Clean Code and Code Review practices.",
        ],
      },
      stack: [
        "Next.js",
        "React Native",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "Cloudinary",
        "REST APIs",
        "Scrum",
        "Jira",
        "Figma",
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      slug: "condaty",
      featured: true,
      isPrivate: true,
      categories: ["production", "web", "mobile"],
      year: "2023 – 2026",
      role: {
        es: "Frontend & Mobile Developer @ FOS",
        en: "Frontend & Mobile Developer @ FOS",
      },
      title: {
        es: "Condaty · Ecosistema Web & Mobile",
        en: "Condaty · Web & Mobile Ecosystem",
      },
      tagline: {
        es: "Plataforma integral para administración de condominios, reservas y control de accesos con QR.",
        en: "Comprehensive platform for condominium management, amenity bookings, and QR access control.",
      },
      summary: {
        es: "Suite multiplataforma compuesta por un panel administrativo en Next.js y aplicaciones nativas en React Native para residentes y personal de portería.",
        en: "Cross-platform suite combining a Next.js administration dashboard with native React Native apps for residents and security guards.",
      },
      problem: {
        es: "Los condominios necesitaban centralizar la gestión administrativa, autorizaciones de visitas en tiempo real y reservas comunitarias sin depender de procesos manuales en portería.",
        en: "Residential communities needed to centralize admin operations, real-time visitor authorization, and shared amenity bookings without slow paper-based gate workflows.",
      },
      solution: {
        es: "Participé en la construcción desde cero tanto del panel web administrativo (Next.js) como de las apps móviles nativas (React Native), unificando flujos de QR, roles y multimedia.",
        en: "Co-built both the administrative web dashboard (Next.js) and native mobile apps (React Native) from scratch, unifying QR access, role permissions, and media handling.",
      },
      architecture: {
        es: [
          "Panel Web Administrativo (Next.js): gestión de residentes, roles/permisos, publicaciones, encuestas y reservas.",
          "App Nativa Residentes (React Native): generación de pases QR de invitación, reservas de áreas sociales y avisos.",
          "App Nativa Guardias (React Native): escaneo y validación ágil de códigos QR en control de acceso.",
          "Capa Multimedia: integración con Cloudinary para carga segura y optimizada de evidencias y perfiles.",
        ],
        en: [
          "Admin Web Panel (Next.js): resident directory, RBAC permissions, announcements, surveys, and amenity scheduling.",
          "Resident Mobile App (React Native): instant visitor QR pass generation, bookings, and community feed.",
          "Guard Mobile App (React Native): fast QR verification and gate access logging.",
          "Media Pipeline: Cloudinary integration for optimized photo uploads and asset delivery.",
        ],
      },
      highlights: {
        es: [
          "Dominio productivo de React Native alcanzado en el primer mes para lanzar apps nativas iOS/Android.",
          "Reducción notable de tiempos de carga mediante optimización de componentes y manejo eficiente de recursos.",
          "Sincronización fluida de contactos del dispositivo para emitir pases de visita con mínima fricción.",
        ],
        en: [
          "Ramped up on React Native within 30 days to ship production iOS and Android workflows.",
          "Noticeably improved perceived speed and load times across data-heavy administrative views.",
          "Integrated native device contact sync so residents issue guest QR passes in seconds.",
        ],
      },
      impact: {
        es: "Operación diaria en múltiples condominios conectando administración, residentes y garitas en tiempo real.",
        en: "Daily production usage across residential communities connecting management, residents, and gatekeepers in real time.",
      },
      stack: [
        "Next.js",
        "React Native",
        "TypeScript",
        "Cloudinary",
        "CSS Modules",
        "Xcode",
        "Android Studio",
      ],
    },
    {
      slug: "control-de-gastos",
      featured: false,
      isPrivate: false,
      categories: ["web"],
      year: "2023",
      role: {
        es: "Frontend Developer",
        en: "Frontend Developer",
      },
      title: {
        es: "Control de Gastos",
        en: "Expense Tracker & Budget Planner",
      },
      tagline: {
        es: "Planificador visual de presupuesto personal con categorización de gastos y métricas en tiempo real.",
        en: "Visual personal budget planner with expense categorization and live spending metrics.",
      },
      summary: {
        es: "Aplicación web interactiva para definir un presupuesto inicial, registrar movimientos por categoría, filtrar gastos y visualizar el porcentaje disponible al instante.",
        en: "Interactive web app to set a monthly budget, log categorized expenses, filter records, and visualize remaining balance in real time.",
      },
      problem: {
        es: "Llevar el control de gastos diarios suele fracasar cuando las herramientas son lentas o complejas para registrar movimientos rápidos desde el navegador.",
        en: "Daily expense tracking often fails when tools require heavy setup for quick browser entries.",
      },
      solution: {
        es: "Diseñé una interfaz directa con estado persistente en el navegador, barra de progreso circular del presupuesto y edición/eliminación fluida por gestos o clic.",
        en: "Built a clean interface with persistent browser state, circular budget progress visualization, and instant category filtering.",
      },
      architecture: {
        es: [
          "Gestión de estado reactivo para presupuesto, disponible, gastado y porcentaje consumido.",
          "Filtros dinámicos por categoría (ahorro, comida, casa, ocio, salud, suscripciones).",
          "Persistencia automática en localStorage sin fricción de registro.",
        ],
        en: [
          "Reactive state calculations for total budget, remaining balance, and spent percentage.",
          "Instant category filtering across savings, food, housing, health, and subscriptions.",
          "Zero-friction localStorage persistence.",
        ],
      },
      highlights: {
        es: [
          "Feedback visual inmediato cuando el gasto supera umbrales críticos del presupuesto.",
          "Interfaz responsiva adaptable a escritorio y móvil.",
        ],
        en: [
          "Immediate visual cues as spending approaches budget thresholds.",
          "Responsive layout tailored for desktop and mobile browsers.",
        ],
      },
      impact: {
        es: "Herramienta ligera de finanzas personales con respuesta instantánea en cliente.",
        en: "Lightweight personal finance tool with instant client-side responsiveness.",
      },
      stack: ["React", "JavaScript", "CSS3", "Vite", "LocalStorage"],
      image: "/images/projects/control-de-gastos.png",
      demoUrl: "https://planificador-de-gasto.netlify.app/",
      repoUrl: "https://github.com/cristian-23/Planificador-De-Gastos",
    },
    {
      slug: "eventpass-qr",
      featured: true,
      isPrivate: true,
      categories: ["production", "web", "mobile"],
      year: "2026",
      role: {
        es: "Full Stack Developer",
        en: "Full Stack Developer",
      },
      title: {
        es: "EventPass QR · Eventos & Control de Accesos",
        en: "EventPass QR · Ticketing & Access Control",
      },
      tagline: {
        es: "Plataforma Full Stack para gestión de eventos, emisión de entradas QR firmadas y check-in anti-duplicados en vivo.",
        en: "Full Stack platform for event management, signed QR ticket issuance, and real-time duplicate-proof check-in.",
      },
      summary: {
        es: "Sistema web completo con panel operativo en tiempo real (KPIs, ingresos, tasa de asistencia y gráfico comparativo), escáner QR en vivo, portal público por evento y acceso demo en un clic para probar todo sin registrarse.",
        en: "Complete web platform featuring a real-time organizer dashboard (KPIs, revenue, attendance rate, and bar chart analytics), live QR scanner, public event portals, and one-click demo access.",
      },
      problem: {
        es: "Muchos eventos pierden control en puerta por entradas falsificables, listas en papel o escaneos duplicados cuando ingresan varios asistentes simultáneamente.",
        en: "Events often struggle at the gate with forgeable tickets, paper checklists, and duplicate entries when multiple staff scan concurrently.",
      },
      solution: {
        es: "Construí EventPass QR con generación de tickets QR únicos, validación en servidor anti-duplicados, dashboard de métricas por lote/evento y modo organizador demo reiniciable en un clic.",
        en: "Built EventPass QR with unique QR ticket issuance, server-side duplicate-proof validation, per-event analytics dashboards, and a resettable one-click demo organizer mode.",
      },
      architecture: {
        es: [
          "Panel de Organizador (/dashboard): KPIs de entradas emitidas, check-ins validados, tasa de asistencia e ingresos estimados.",
          "Gráfico comparativo Emitidas vs. Check-ins por evento con tooltip interactivo.",
          "Escáner QR en vivo (/dashboard/scanner) y gestión/creación de eventos (/dashboard/events/new).",
          "Portal público por evento (/e/[slug]) y acceso instantáneo 'Entrar como organizador demo' con botón 'Reiniciar demo'.",
        ],
        en: [
          "Organizer Dashboard (/dashboard): KPIs for issued tickets, validated check-ins, attendance rate, and estimated revenue.",
          "Grouped Issued vs. Check-ins bar chart comparing real door attendance per event.",
          "Live QR Scanner (/dashboard/scanner) and event creation/management (/dashboard/events/new).",
          "Public event portal (/e/[slug]) and instant one-click demo organizer access with a 'Reset demo' control.",
        ],
      },
      highlights: {
        es: [
          "Validación de check-in anti-duplicados para evitar ingresos repetidos en puerta.",
          "Experiencia inmediata para reclutadores mediante cuenta demo sin registro previo.",
          "Interfaz oscura limpia orientada a operación rápida en escritorio y móvil.",
        ],
        en: [
          "Duplicate-proof check-in validation preventing repeated gate entries.",
          "Instant recruiter experience via one-click demo organizer account.",
          "Clean dark operational interface built for fast desktop and mobile workflows.",
        ],
      },
      impact: {
        es: "Demostración pública y desplegada en vivo de un flujo real de emisión y control de accesos QR de extremo a extremo.",
        en: "Public, live-deployed showcase of an end-to-end QR ticketing and access control workflow.",
      },
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "QR Code"],
      image: "/images/projects/eventpass-qr.webp",
      demoUrl: "https://eventpass-qr-eta.vercel.app/",
    },
    {
      slug: "citas-veterinaria",
      featured: false,
      isPrivate: false,
      categories: ["web"],
      year: "2023",
      role: {
        es: "Frontend Developer",
        en: "Frontend Developer",
      },
      title: {
        es: "Citas Veterinaria",
        en: "Veterinary Appointments Manager",
      },
      tagline: {
        es: "Aplicación CRUD para clínicas veterinarias con seguimiento ágil de pacientes y citas.",
        en: "CRUD patient and appointment scheduling app built for veterinary clinics.",
      },
      summary: {
        es: "Sistema web que permite al personal administrativo y veterinario registrar pacientes, editar fichas clínicas, detallar síntomas y gestionar altas con persistencia local.",
        en: "Web system enabling veterinary staff to register pets, edit clinical intake notes, track symptoms, and manage appointments with local persistence.",
      },
      problem: {
        es: "Las clínicas pequeñas necesitan registrar turnos y síntomas de mascotas de forma rápida sin depender de hojas de cálculo desordenadas.",
        en: "Small clinics need a fast way to log pet visits and symptoms without juggling messy spreadsheets.",
      },
      solution: {
        es: "Creé un flujo completo de alta, edición y eliminación de pacientes con validación de formulario y sincronización en LocalStorage.",
        en: "Created a full create/edit/delete patient workflow with form validation and LocalStorage synchronization.",
      },
      architecture: {
        es: [
          "Formulario controlado con modo dual creación/edición de registros.",
          "Listado reactivo de pacientes con acciones rápidas de editar y eliminar.",
          "Persistencia automática en LocalStorage para conservar citas entre sesiones.",
        ],
        en: [
          "Controlled form supporting dual create/edit modes.",
          "Reactive patient list with quick edit and delete actions.",
          "Automatic LocalStorage persistence across sessions.",
        ],
      },
      highlights: {
        es: [
          "Flujo simple e intuitivo pensado para uso diario en recepción.",
          "Validación previa al guardado para evitar fichas incompletas.",
        ],
        en: [
          "Simple, intuitive workflow designed for front-desk speed.",
          "Pre-submit validation preventing incomplete patient records.",
        ],
      },
      impact: {
        es: "Registro ágil y ordenado de pacientes veterinarios en segundos.",
        en: "Fast, structured veterinary patient intake in seconds.",
      },
      stack: ["React", "Tailwind CSS", "JavaScript", "Vite", "LocalStorage"],
      image: "/images/projects/citas-veterinaria.png",
      demoUrl: "https://citas-veterianria.netlify.app/",
      repoUrl: "https://github.com/cristian-23/cistas_veterinaria_react",
    },
  ] satisfies ProjectItem[],
  skills: [
    {
      id: "languages",
      title: { es: "Lenguajes", en: "Languages" },
      items: [
        { name: "TypeScript", core: true },
        { name: "JavaScript", core: true },
        { name: "Python" },
        { name: "PHP" },
      ],
    },
    {
      id: "frontend-mobile",
      title: { es: "Frontend & Mobile", en: "Frontend & Mobile" },
      items: [
        { name: "Next.js", core: true },
        { name: "React", core: true },
        { name: "React Native", core: true },
        { name: "Tailwind CSS", core: true },
        { name: "Angular" },
      ],
    },
    {
      id: "backend-db",
      title: { es: "Backend & Bases de Datos", en: "Backend & Databases" },
      items: [
        { name: "Node.js", core: true },
        { name: "PostgreSQL", core: true },
        { name: "Express" },
        { name: "Laravel" },
        { name: "REST APIs", core: true },
      ],
    },
    {
      id: "tools-workflow",
      title: { es: "Herramientas & Metodologías", en: "Tools & Workflow" },
      items: [
        { name: "Git & GitHub", core: true },
        { name: "Vercel", core: true },
        { name: "Cloudinary" },
        { name: "Figma" },
        { name: "Jira" },
        { name: "Xcode" },
        { name: "Android Studio" },
        { name: "Scrum" },
        { name: "Clean Code" },
        { name: "Git Flow" },
        { name: "Code Review" },
      ],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      id: "plataforma-5",
      title: {
        es: "Bootcamp Full Stack (+800 horas)",
        en: "Full Stack Coding Bootcamp (+800 hours)",
      },
      institution: "Plataforma 5",
      period: { es: "2022 – 2023", en: "2022 – 2023" },
    },
    {
      id: "especializaciones",
      title: {
        es: "Cursos especializados Web, Mobile e IA",
        en: "Specialized Web, Mobile & AI Courses",
      },
      institution: "DevTalles · Udemy",
      period: { es: "Continuo", en: "Ongoing" },
    },
  ] satisfies EducationItem[],
  languages: [
    {
      name: { es: "Español", en: "Spanish" },
      level: { es: "Nativo", en: "Native" },
    },
    {
      name: { es: "Inglés", en: "English" },
      level: { es: "Básico", en: "Basic" },
    },
  ],
  certificates: [
    {
      id: "bootcamp",
      title: {
        es: "Certificado de Bootcamp Full Stack",
        en: "Full Stack Bootcamp Certificate",
      },
      issuer: "Plataforma 5",
      year: "2023",
      href: "/certificados/certificado-bootcamp-fullstack.pdf",
      icon: "graduation",
    },
    {
      id: "react-native",
      title: {
        es: "React Native: Aplicaciones Nativas",
        en: "React Native: Native Mobile Applications",
      },
      issuer: "Udemy / DevTalles",
      year: "2023",
      href: "/certificados/certificado-react-native.pdf",
      icon: "smartphone",
    },
    {
      id: "ai-course",
      title: {
        es: "Especialización en Inteligencia Artificial",
        en: "Artificial Intelligence Specialization",
      },
      issuer: "Cursos y Especialidades",
      year: "2023 – 2026",
      href: "/certificados/certificado-inteligencia-artificial.pdf",
      icon: "cpu",
    },
  ] satisfies CertificateItem[],
};
