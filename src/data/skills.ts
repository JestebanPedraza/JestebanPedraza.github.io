import type { Localized } from '../i18n/ui';

export const skills: { group: Localized; items: string[] }[] = [
  { group: { es: 'Backend', en: 'Backend' }, items: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'Python', 'Django'] },
  { group: { es: 'Datos', en: 'Data' }, items: ['Databricks', 'PySpark', 'Airflow', 'Pandas', 'SQL', 'Power BI', 'Power Query'] },
  { group: { es: 'Bases de datos', en: 'Databases' }, items: ['Oracle', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { group: { es: 'Integración', en: 'Integration' }, items: ['REST', 'RabbitMQ', 'Power Automate', 'n8n'] },
  { group: { es: 'Arquitectura', en: 'Architecture' }, items: ['SOLID', 'Hexagonal', 'DDD', 'CQRS', 'Medallion'] },
  { group: { es: 'Seguridad', en: 'Security' }, items: ['JWT', 'RBAC', 'Keycloak'] },
  { group: { es: 'Frontend', en: 'Frontend' }, items: ['TypeScript', 'Angular', 'React'] },
  { group: { es: 'Pruebas y entrega', en: 'Testing and delivery' }, items: ['JUnit', 'Mockito', 'ArchUnit', 'Docker', 'Git'] },
];
