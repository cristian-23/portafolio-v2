import type { Locale } from "./config";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    home: string;
    experience: string;
    projects: string;
    contact: string;
    cv: string;
    openMenu: string;
    closeMenu: string;
    switchLocaleLabel: string;
  };
  hero: {
    greetingPrefix: string;
    taglineSmall: string;
    taglineLine1: string;
    taglineLine2Prefix: string;
    taglineHighlight: string;
    taglineSub: string;
    roleHeading: string;
    companyPrefix: string;
    companyRole: string;
    companyLinkLabel: string;
    bio: string;
  };
  experience: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    pillars: {
      id: string;
      image: string;
      title: string;
      description: string;
      href: string;
    }[];
  };
  stackOrbit: {
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subline: string;
  };
  projects: {
    featuredLabel: string;
    personalLabel: string;
    viewCaseStudy: string;
    liveDemo: string;
    sourceCode: string;
    ndaBadge: string;
  };
  caseStudy: {
    backToProjects: string;
    overview: string;
    problem: string;
    solution: string;
    architecture: string;
    highlights: string;
    impact: string;
    stack: string;
    privateNoticeTitle: string;
    privateNoticeBody: string;
    nextProject: string;
    allProjects: string;
  };
  contact: {
    title: string;
    description: string;
    copyEmail: string;
    emailCopied: string;
    cvLabel: string;
    certificatesLabel: string;
  };
  footer: {
    builtWith: string;
  };
}

const dictionaries: Record<Locale, Dictionary> = {
  es: {
    meta: {
      title: "Cristian Blanco · Full Stack Developer (Web & Mobile)",
      description:
        "Portafolio de Jonn Cristian Blanco Leandro. Desarrollador Full Stack con 2.5+ años de experiencia construyendo productos en producción con Next.js, React Native, TypeScript, Node.js y PostgreSQL.",
      keywords: [
        "Cristian Blanco",
        "Full Stack Developer",
        "Next.js",
        "React Native",
        "TypeScript",
        "Bolivia",
        "Portafolio",
      ],
    },
    nav: {
      home: "Inicio",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
      cv: "CV",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú",
      switchLocaleLabel: "Switch to English",
    },
    hero: {
      greetingPrefix: "Hola, soy ",
      taglineSmall: "Un desarrollador que",
      taglineLine1: "Cuida cada detalle",
      taglineLine2Prefix: "en ",
      taglineHighlight: "código y UI",
      taglineSub: "Porque si la interfaz no se siente fluida, la experiencia se pierde.",
      roleHeading: "Soy Full Stack Developer.",
      companyPrefix: "Última experiencia: ",
      companyRole: "Frontend & Mobile en ",
      companyLinkLabel: "FOS · Condaty",
      bio: "Desarrollador Full Stack con más de 2.5 años de experiencia creando plataformas administrativas y aplicaciones móviles nativas. Construyo productos digitales rápidos, mantenibles y pensados para usuarios reales.",
    },
    experience: {
      title: "Experiencia laboral",
      subtitle: "FOS · Condaty — Sep 2023 – Feb 2026",
      ctaLabel: "VER MÁS",
      pillars: [
        {
          id: "admin-web",
          image: "/images/exp-admin-web.webp",
          title: "Panel Web Administrativo",
          description:
            "Construí desde cero la app web de gestión con Next.js, TypeScript, roles/permisos, reservas y encuestas.",
          href: "/es/projects/condaty",
        },
        {
          id: "mobile-apps",
          image: "/images/exp-mobile-apps.webp",
          title: "Apps Móviles Nativas",
          description:
            "Desarrollé apps en React Native para guardias y residentes, dominando el flujo nativo en un mes.",
          href: "/es/projects/condaty",
        },
        {
          id: "qr-access",
          image: "/images/exp-qr-access.webp",
          title: "Control de Accesos QR",
          description:
            "Implementé generación y validación de pases QR en tiempo real con sincronización de contactos.",
          href: "/es/projects/condaty",
        },
        {
          id: "cloud-perf",
          image: "/images/exp-cloud-perf.webp",
          title: "Cloud y Rendimiento",
          description:
            "Integré Cloudinary para multimedia y optimicé vistas clave reduciendo notablemente la carga.",
          href: "/es/projects/condaty",
        },
      ],
    },
    stackOrbit: {
      headlinePrefix: "Actualmente busco sumarme a un equipo ",
      headlineHighlight: "multidisciplinario",
      headlineSuffix: "",
      subline:
        "que valore crear productos digitales claros, rápidos y con impacto real.",
    },
    projects: {
      featuredLabel: "Proyecto destacado",
      personalLabel: "Proyecto web",
      viewCaseStudy: "Ver caso de estudio",
      liveDemo: "Demo en vivo",
      sourceCode: "GitHub",
      ndaBadge: "Código privado (NDA)",
    },
    caseStudy: {
      backToProjects: "Volver a proyectos",
      overview: "Resumen ejecutivo",
      problem: "El desafío",
      solution: "Solución implementada",
      architecture: "Arquitectura y módulos",
      highlights: "Logros destacados",
      impact: "Impacto técnico",
      stack: "Tecnologías utilizadas",
      privateNoticeTitle: "Proyecto empresarial bajo confidencialidad",
      privateNoticeBody:
        "El código fuente y el panel interno pertenecen a FOS / Condaty. Este caso de estudio documenta mi aporte técnico, decisiones de arquitectura y módulos construidos.",
      nextProject: "Siguiente proyecto",
      allProjects: "Ver todos los proyectos",
    },
    contact: {
      title: "Contacto",
      description:
        "Estoy disponible para posiciones Full Stack / Frontend, desarrollo móvil con React Native o proyectos freelance. Si tienes una idea o vacante, escríbeme directamente.",
      copyEmail: "Copiar correo",
      emailCopied: "Correo copiado al portapapeles",
      cvLabel: "Ver CV imprimible",
      certificatesLabel: "Certificados",
    },
    footer: {
      builtWith: "Diseñado con estética carbón/plata · Next.js, TypeScript & GSAP.",
    },
  },
  en: {
    meta: {
      title: "Cristian Blanco · Full Stack Developer (Web & Mobile)",
      description:
        "Portfolio of Jonn Cristian Blanco Leandro. Full Stack Developer with 2.5+ years of production experience building Next.js web platforms, React Native apps, and TypeScript backends.",
      keywords: [
        "Cristian Blanco",
        "Full Stack Developer",
        "Next.js",
        "React Native",
        "TypeScript",
        "Portfolio",
      ],
    },
    nav: {
      home: "Home",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      cv: "CV",
      openMenu: "Open navigation menu",
      closeMenu: "Close menu",
      switchLocaleLabel: "Cambiar a Español",
    },
    hero: {
      greetingPrefix: "Hello! I am ",
      taglineSmall: "A developer who",
      taglineLine1: "Cares about detail",
      taglineLine2Prefix: "in ",
      taglineHighlight: "code & UI",
      taglineSub: "Because if the interface doesn't feel effortless, the experience falls flat.",
      roleHeading: "I'm a Full Stack Developer.",
      companyPrefix: "Most recently: ",
      companyRole: "Frontend & Mobile at ",
      companyLinkLabel: "FOS · Condaty",
      bio: "Full Stack Developer with 2.5+ years of experience building administrative platforms and native mobile apps. I craft fast, maintainable digital products designed for real users.",
    },
    experience: {
      title: "Work Experience",
      subtitle: "FOS · Condaty — Sep 2023 – Feb 2026",
      ctaLabel: "LEARN MORE",
      pillars: [
        {
          id: "admin-web",
          image: "/images/exp-admin-web.webp",
          title: "Admin Web Platform",
          description:
            "Built the management dashboard from scratch with Next.js, TypeScript, RBAC permissions, bookings, and surveys.",
          href: "/en/projects/condaty",
        },
        {
          id: "mobile-apps",
          image: "/images/exp-mobile-apps.webp",
          title: "Native Mobile Apps",
          description:
            "Delivered React Native apps for guards and residents, mastering native workflows within one month.",
          href: "/en/projects/condaty",
        },
        {
          id: "qr-access",
          image: "/images/exp-qr-access.webp",
          title: "QR Access Control",
          description:
            "Engineered real-time QR pass generation and verification with seamless device contact sync.",
          href: "/en/projects/condaty",
        },
        {
          id: "cloud-perf",
          image: "/images/exp-cloud-perf.webp",
          title: "Cloud & Performance",
          description:
            "Integrated Cloudinary for media delivery and optimized key screens to reduce load times.",
          href: "/en/projects/condaty",
        },
      ],
    },
    stackOrbit: {
      headlinePrefix: "I'm currently looking to join a ",
      headlineHighlight: "cross-functional",
      headlineSuffix: " team",
      subline:
        "that values building fast, thoughtful digital products with real-world impact.",
    },
    projects: {
      featuredLabel: "Featured Project",
      personalLabel: "Web Project",
      viewCaseStudy: "Read case study",
      liveDemo: "Live demo",
      sourceCode: "GitHub",
      ndaBadge: "Private codebase (NDA)",
    },
    caseStudy: {
      backToProjects: "Back to projects",
      overview: "Executive summary",
      problem: "The challenge",
      solution: "Implemented solution",
      architecture: "Architecture & modules",
      highlights: "Key achievements",
      impact: "Technical impact",
      stack: "Tech stack",
      privateNoticeTitle: "Enterprise project under confidentiality",
      privateNoticeBody:
        "Source code and internal dashboards belong to FOS / Condaty. This case study documents my technical contributions, architecture choices, and delivered modules.",
      nextProject: "Next project",
      allProjects: "View all projects",
    },
    contact: {
      title: "Contact",
      description:
        "Available for Full Stack or Frontend roles, React Native mobile development, or high-impact freelance work. Have a project or role in mind? Let's connect.",
      copyEmail: "Copy email",
      emailCopied: "Email copied to clipboard",
      cvLabel: "View printable CV",
      certificatesLabel: "Certificates",
    },
    footer: {
      builtWith: "Crafted in charcoal & silver · Next.js, TypeScript & GSAP.",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
