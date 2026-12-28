export interface NavLink {
  id: 'experiencia' | 'proyectos' | 'sobre-mi' | 'contacto';
  label: string;
  href: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  datetime: string;
  periodLabel: string;
  location: string;
  highlights: readonly string[];
}

export type ProjectSlug = 'kovexo' | 'ledgerflow-api' | 'codesync-ai' | 'gitops-helm-app';

export interface TextSegment {
  text: string;
  kind?: 'plain' | 'code' | 'italic' | 'strong';
}

export interface ProjectHighlight {
  label: string;
  segments: readonly TextSegment[];
}

export interface ProjectAccessNote {
  accountRole: string;
  privilegedRoles: readonly [string, string];
}

export interface ProjectItem {
  slug: ProjectSlug;
  index: string;
  badge?: string;
  shortName: string;
  title: string;
  description: string;
  highlights?: readonly ProjectHighlight[];
  stack: readonly string[];
  imageFile: string;
  imageAlt: string;
  displayUrl: string;
  demoUrl?: string;
  videoUrl?: string;
  swaggerUrl?: string;
  architectureUrl?: string;
  repoUrl: string;
  accessNote?: ProjectAccessNote;
}

export interface StackGroup {
  domain: string;
  icon: 'server' | 'layout' | 'database' | 'cloud';
  items: readonly string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  tag?: string;
}

export const PROFILE = {
  name: 'Gabriel Mejía',
  monogram: 'GM',
  title: 'Gabriel Mejía — Ingeniero de Software | Full-Stack, Backend & IA',
  subtitle:
    'Ingeniero de Software enfocado en arquitectura Backend, aplicaciones Full-Stack e Inteligencia Artificial aplicada.',
  description:
    'Portafolio profesional de Gabriel Mejía, Ingeniero de Software enfocado en arquitectura Backend, aplicaciones Full-Stack e Inteligencia Artificial aplicada.',
  availabilityText: 'Disponible para oportunidades',
  email: 'magabriel1604@gmail.com',
  linkedin: 'https://linkedin.com/in/gabriel-mejia-acosta-7258962aa',
  github: 'https://github.com/ADRDevp',
  location: 'Santo Domingo, RD',
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { id: 'experiencia', label: 'Experiencia', href: '#experiencia' },
  { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
  { id: 'sobre-mi', label: 'Sobre mí', href: '#sobre-mi' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
] as const;

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    role: 'Pasante de Software y Sistemas',
    company: 'Pontezuela / SPN Software',
    datetime: '2026-11',
    periodLabel: 'Noviembre 2026 – Actualidad',
    location: 'Santo Domingo, RD',
    highlights: [
      'Aseguramiento de calidad (QA) en módulos empresariales de Recursos Humanos y Reclutamiento (SIC), documentando defectos y flujos críticos.',
      'Despliegue y actualización de sistemas en entornos de clientes corporativos y redacción de manuales operativos.',
      'Gestión de inventario tecnológico en bases de datos tipo CMDB y desarrollo de reportes geográficos interactivos en Power BI.',
    ],
  },
] as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: 'kovexo',
    index: '01',
    shortName: 'Kovexo',
    title: 'Kovexo — Plataforma E-Commerce & Motor Híbrido de Recomendaciones ML',
    description:
      'Plataforma de comercio electrónico con panel administrativo, carrito persistente en Redis con TTL, pagos con PayPal REST API e idempotencia transaccional, integrada con un microservicio en Python que combina Filtrado Colaborativo Item-Item (similitud del coseno) y TF-IDF.',
    stack: [
      'TypeScript',
      'React',
      'Node.js',
      'Express',
      'Python',
      'FastAPI',
      'scikit-learn',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'PayPal API',
    ],
    imageFile: 'kovexo.webp',
    imageAlt:
      'Vista previa de la interfaz de Kovexo, plataforma e-commerce con motor híbrido de recomendaciones',
    displayUrl: 'kovexo.vercel.app',
    demoUrl: 'https://kovexo.vercel.app/',
    videoUrl: 'https://youtu.be/AmVdIsIcVvY',
    repoUrl: 'https://github.com/ADRDevp/Kovexo',
  },
  {
    slug: 'ledgerflow-api',
    index: '02',
    badge: '100% Backend · Arquitectura Pura',
    shortName: 'LedgerFlow API',
    title: 'LedgerFlow API — Motor Contable Multi-Moneda y Arquitectura REST',
    description:
      'API REST empresarial en Java 21 y Spring Boot diseñada bajo arquitectura de partida doble inmutable, transferencias idempotentes con locks pesimistas ordenados anti-deadlock, integración resiliente a tasas de cambio externas (Resilience4j + Redis TLS), webhooks salientes firmados con HMAC-SHA256, métricas Prometheus y documentación interactiva OpenAPI 3 / ADRs.',
    highlights: [
      {
        label: 'Integridad financiera',
        segments: [
          { text: 'Partida doble ' },
          { text: 'append-only', kind: 'italic' },
          { text: ' (' },
          { text: 'DEBIT', kind: 'code' },
          { text: '/' },
          { text: 'CREDIT', kind: 'code' },
          { text: '), reversiones por asiento inverso y aritmética exacta con ' },
          { text: 'BigDecimal', kind: 'code' },
          { text: ' (' },
          { text: 'RoundingMode.HALF_EVEN', kind: 'code' },
          { text: ').' },
        ],
      },
      {
        label: 'Idempotencia y concurrencia',
        segments: [
          { text: 'Cabecera ' },
          { text: 'Idempotency-Key', kind: 'code' },
          { text: ' validada con SHA-256 (' },
          { text: '409 Conflict', kind: 'code' },
          { text: ' ante payload distinto) y bloqueo pesimista ordenado por ' },
          { text: 'account.id', kind: 'code' },
          { text: ' para evitar ' },
          { text: 'deadlocks', kind: 'italic' },
          { text: ' y ' },
          { text: 'double-spending', kind: 'italic' },
          { text: '.' },
        ],
      },
      {
        label: 'Resiliencia y seguridad',
        segments: [
          { text: '@CircuitBreaker', kind: 'code' },
          { text: ' con ' },
          { text: 'Resilience4j', kind: 'strong' },
          { text: ' y fallback a PostgreSQL (' },
          { text: 'stale: true', kind: 'code' },
          { text: '), degradación elegante de Redis TLS, webhooks ' },
          { text: 'HMAC-SHA256', kind: 'code' },
          { text: ' tras ' },
          { text: 'AFTER_COMMIT', kind: 'code' },
          { text: ' y errores estandarizados ' },
          { text: 'ProblemDetail', kind: 'code' },
          { text: ' (RFC 7807).' },
        ],
      },
    ],
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'PostgreSQL',
      'Flyway',
      'Redis',
      'Resilience4j',
      'OpenAPI 3',
      'Prometheus',
      'Docker',
      'JUnit 5',
    ],
    imageFile: 'ledgerflow-api.webp',
    imageAlt:
      'Vista previa de LedgerFlow API en Swagger UI con endpoints REST y arquitectura contable',
    displayUrl: 'ledgerflow-api-3fdg.onrender.com',
    swaggerUrl: 'https://ledgerflow-api-3fdg.onrender.com/',
    architectureUrl: 'https://github.com/ADRDevp/LedgerFlow-API/blob/main/docs/ARCHITECTURE.md',
    repoUrl: 'https://github.com/ADRDevp/LedgerFlow-API',
    accessNote: {
      accountRole: 'USER',
      privilegedRoles: ['AUDITOR', 'ADMIN'],
    },
  },
  {
    slug: 'codesync-ai',
    index: '03',
    shortName: 'CodeSync AI',
    title: 'CodeSync AI — Plataforma Colaborativa de Entrevistas Técnicas en Tiempo Real',
    description:
      'Sala de entrevistas técnicas con edición colaborativa libre de conflictos mediante Monaco + Yjs CRDT, videollamada y pantalla compartida multi-navegador con WebRTC, control de integridad y evaluación automatizada de código con Gemini AI.',
    stack: [
      'TypeScript',
      'React',
      'Node.js',
      'Socket.io',
      'Yjs',
      'WebRTC',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'Gemini API',
    ],
    imageFile: 'codesync-ai.webp',
    imageAlt:
      'Vista previa de CodeSync AI mostrando el editor colaborativo en tiempo real y evaluación con Gemini AI',
    displayUrl: 'code-sync-ai-eight.vercel.app',
    demoUrl: 'https://code-sync-ai-eight.vercel.app/',
    videoUrl: 'https://youtu.be/xd8IG2K6KOw?si=IIlz7_2j7seyiQrZ',
    repoUrl: 'https://github.com/ADRDevp/CodeSync_AI',
  },
  {
    slug: 'gitops-helm-app',
    index: '04',
    shortName: 'GitOps Helm App',
    title: 'GitOps Helm App — Pipeline Declarativo de Entrega Continua en Kubernetes',
    description:
      'Infraestructura GitOps automatizada con despliegue continuo, detección de desviaciones (drift detection), reconciliación declarativa y auto-recuperación de servicios contenerizados.',
    stack: ['Kubernetes', 'Helm', 'Argo CD', 'Docker', 'GitOps'],
    imageFile: 'gitops-helm-app.webp',
    imageAlt:
      'Diagrama de reconciliación declarativa y despliegue continuo en Kubernetes con Helm y Argo CD',
    displayUrl: 'argocd.cluster.local/gitops-helm-app',
    repoUrl: 'https://github.com/ADRDevp/gitops-helm-app',
  },
] as const;

export const STACK_GROUPS: readonly StackGroup[] = [
  {
    domain: 'Backend & APIs',
    icon: 'server',
    items: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Resilience4j',
      'OpenAPI 3',
      'TypeScript',
      'Node.js',
      'Express',
      'Python',
      'FastAPI',
      'Socket.io',
      'Prisma',
    ],
  },
  {
    domain: 'Frontend',
    icon: 'layout',
    items: ['React', 'Astro', 'Tailwind CSS', 'WebRTC', 'HTML5 / CSS3'],
  },
  {
    domain: 'Datos & ML',
    icon: 'database',
    items: ['PostgreSQL', 'Flyway', 'Redis', 'MariaDB', 'scikit-learn', 'Gemini API', 'Power BI'],
  },
  {
    domain: 'DevOps & Cloud',
    icon: 'cloud',
    items: [
      'Docker',
      'Kubernetes',
      'Helm',
      'Argo CD',
      'Prometheus',
      'GitHub Actions',
      'GitOps',
      'Git',
    ],
  },
] as const;

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    title: 'Ingeniería de Software',
    issuer: 'INTEC',
    tag: 'En curso',
  },
  {
    title: 'Fortinet Certified Associate (FCA)',
    issuer: 'Fortinet',
  },
  {
    title: 'Fortinet Certified Fundamentals (FCF)',
    issuer: 'Fortinet',
  },
  {
    title: 'Oracle Next Education (Data Science)',
    issuer: 'Oracle & Alura',
  },
  {
    title: 'Big Data (Python & MariaDB)',
    issuer: 'INFOTEP',
  },
] as const;
