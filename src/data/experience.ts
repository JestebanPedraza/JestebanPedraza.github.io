import type { Localized } from '../i18n/ui';

export interface Job {
  company: string;
  /** Ancla para enlazar desde Servicios. */
  id?: string;
  url?: string;
  role: Localized;
  period?: Localized;
  points: Localized<string[]>;
}

export const jobs: Job[] = [
  {
    company: 'Nelumbo Consultores',
    role: { es: 'Desarrollador backend Java e ingeniero de datos', en: 'Java backend developer and data engineer' },
    period: { es: 'Mayo de 2026 – actual', en: 'May 2026 – present' },
    points: {
      es: [
        'Servicios con Java y Spring Boot bajo DDD y arquitectura hexagonal, y APIs REST orientadas a microservicios con CQRS.',
        'Migración de procesos de analítica desde un sistema legacy hacia Databricks y PySpark.',
        'Pipelines y notebooks en capas Bronze, Silver y Gold, orquestados con Airflow y con modelado en estrella.',
        'Pruebas unitarias e integrales con JUnit, Mockito y ArchUnit, y entornos con Docker.',
      ],
      en: [
        'Java and Spring Boot services following DDD and hexagonal architecture, and microservice-oriented REST APIs with CQRS.',
        'Migration of analytics processes from a legacy system to Databricks and PySpark.',
        'Pipelines and notebooks across Bronze, Silver and Gold layers, orchestrated with Airflow, with star-schema modelling.',
        'Unit and integration tests with JUnit, Mockito and ArchUnit, and Docker environments.',
      ],
    },
  },
  {
    company: 'CENS',
    role: { es: 'Desarrollador full stack', en: 'Full stack developer' },
    period: { es: 'Enero – mayo de 2026', en: 'January – May 2026' },
    points: {
      es: [
        'Plataforma de gestión de casos jurídicos con Spring Boot, Angular y Oracle Database.',
        'Autenticación JWT, autorización por roles y manejo centralizado de errores y transacciones.',
      ],
      en: [
        'Legal case management platform with Spring Boot, Angular and Oracle Database.',
        'JWT authentication, role-based authorization, and centralized error and transaction handling.',
      ],
    },
  },
  {
    company: 'CENS',
    id: 'cens-datos',
    role: { es: 'Analista de datos', en: 'Data analyst' },
    period: { es: 'Junio – diciembre de 2023 y junio – diciembre de 2025', en: 'June – December 2023 and June – December 2025' },
    points: {
      es: [
        'Automatización de procesos con Python, Pandas y SQL que redujo entre 3 y 4 días hábiles los tiempos de procesamiento.',
        'Flujos automatizados con Power Automate y n8n.',
        'Dashboards en Power BI, transformación con Power Query y reportes automáticos con VBA.',
      ],
      en: [
        'Process automation with Python, Pandas and SQL that cut processing times by 3 to 4 business days.',
        'Automated workflows with Power Automate and n8n.',
        'Power BI dashboards, Power Query transformations and automated reports with VBA.',
      ],
    },
  },
  {
    company: 'IF Goiano, Brasil',
    role: { es: 'Desarrollador full stack, práctica profesional', en: 'Full stack developer, internship' },
    period: { es: 'Julio – diciembre de 2024', en: 'July – December 2024' },
    points: {
      es: ['Aplicación web completa con Django, con arquitectura por capas y autenticación.'],
      en: ['Complete Django web application with a layered architecture and authentication.'],
    },
  },
  {
    company: 'Repuestos Arenas',
    url: 'https://repuestosarenasco.com/',
    role: { es: 'Desarrollador freelance', en: 'Freelance developer' },
    points: {
      es: ['Tienda en línea completa con WordPress y WooCommerce, hoy en producción.'],
      en: ['Complete online store with WordPress and WooCommerce, now in production.'],
    },
  },
];

export const education: { title: Localized; place: string; period: string }[] = [
  {
    title: { es: 'Ingeniería de Sistemas', en: 'Systems Engineering degree' },
    place: 'Universidad Simón Bolívar',
    period: '2020 – 2024',
  },
  {
    title: { es: 'Certificado profesional Java Developer de IBM', en: 'IBM Java Developer Professional Certificate' },
    place: 'Coursera',
    period: '2026',
  },
];

export const languages: { name: Localized; level: Localized }[] = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
  { name: { es: 'Portugués', en: 'Portuguese' }, level: { es: 'C1', en: 'C1' } },
  { name: { es: 'Inglés', en: 'English' }, level: { es: 'A2', en: 'A2' } },
];
