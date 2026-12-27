import type { Localized } from '../i18n/ui';

interface Service {
  title: Localized;
  text: Localized;
  tools: string;
  /** Trabajo que respalda el servicio. */
  proof: { label: Localized; href: Localized };
}

export const services: Service[] = [
  {
    title: { es: 'Sistemas a la medida', en: 'Custom systems' },
    text: {
      es: 'Aplicaciones web que siguen tu proceso real: solicitudes, aprobaciones, permisos y seguimiento en un solo lugar.',
      en: 'Web applications that follow your actual process: requests, approvals, permissions and tracking in one place.',
    },
    tools: 'Java, Spring Boot, Django, Angular',
    proof: {
      label: { es: 'Gestión de casos jurídicos', en: 'Legal case management' },
      href: { es: '#casos-juridicos', en: '#casos-juridicos' },
    },
  },
  {
    title: { es: 'Sitios y tiendas en línea', en: 'Websites and online stores' },
    text: {
      es: 'Tu negocio abierto todo el día, con catálogo, pagos y envíos configurados y listos para vender.',
      en: 'Your business open around the clock, with catalog, payments and shipping set up and ready to sell.',
    },
    tools: 'WordPress, WooCommerce, React, Angular',
    proof: {
      label: { es: 'Repuestos Arenas', en: 'Repuestos Arenas' },
      href: { es: '/proyectos/repuestos-arenas/', en: '/en/projects/repuestos-arenas/' },
    },
  },
  {
    title: { es: 'APIs e integraciones', en: 'APIs and integrations' },
    text: {
      es: 'Conecto tus sistemas para que compartan información de forma segura, sin copiar datos a mano.',
      en: 'I connect your systems so they share information securely, with no copying data by hand.',
    },
    tools: 'REST, RabbitMQ, Power Automate, n8n',
    proof: {
      label: { es: 'API de reservas con microservicio', en: 'Booking API with a microservice' },
      href: {
        es: 'https://github.com/JestebanPedraza/reservas-salon',
        en: 'https://github.com/JestebanPedraza/reservas-salon',
      },
    },
  },
  {
    title: { es: 'Ingeniería de datos', en: 'Data engineering' },
    text: {
      es: 'Reúno, limpio y automatizo tus datos para que los reportes salgan a tiempo. En CENS eso ahorró entre 3 y 4 días hábiles de procesamiento.',
      en: 'I gather, clean and automate your data so reports come out on time. At CENS, that saved 3 to 4 business days of processing.',
    },
    tools: 'Python, PySpark, Databricks, Airflow, SQL, Power BI',
    proof: {
      label: { es: 'Análisis de datos en CENS', en: 'Data analysis at CENS' },
      href: { es: '#cens-datos', en: '#cens-datos' },
    },
  }
];
