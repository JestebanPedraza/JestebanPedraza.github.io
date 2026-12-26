import type { Localized } from '../i18n/ui';

export const services: { title: Localized; text: Localized; tools: string }[] = [
  {
    title: { es: 'Sistemas a la medida', en: 'Custom systems' },
    text: {
      es: 'Aplicaciones web que siguen tu proceso real: solicitudes, aprobaciones, permisos y seguimiento en un solo lugar.',
      en: 'Web applications that follow your actual process: requests, approvals, permissions and tracking in one place.',
    },
    tools: 'Java, Spring Boot, Django, Angular',
  },
  {
    title: { es: 'Sitios y tiendas en línea', en: 'Websites and online stores' },
    text: {
      es: 'Tu negocio abierto todo el día, con catálogo, pagos y envíos configurados y listos para vender.',
      en: 'Your business open around the clock, with catalog, payments and shipping set up and ready to sell.',
    },
    tools: 'WordPress, WooCommerce, React, Angular',
  },
  {
    title: { es: 'APIs e integraciones', en: 'APIs and integrations' },
    text: {
      es: 'Conecto tus sistemas para que compartan información de forma segura, sin copiar datos a mano.',
      en: 'I connect your systems so they share information securely, with no copying data by hand.',
    },
    tools: 'REST, RabbitMQ, Power Automate, n8n',
  },
  {
    title: { es: 'Ingeniería de datos', en: 'Data engineering' },
    text: {
      es: 'Optimizo tus datos para que estén listos para análisis y reportes.',
      en: 'I optimize your data so it is ready for analysis and reporting.',
    },
    tools: 'Python, PySpark, Databricks, Airflow, SQL, Power BI',
  }
];
