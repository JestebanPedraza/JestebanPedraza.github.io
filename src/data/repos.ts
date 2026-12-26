import type { Localized } from '../i18n/ui';

export const repos: { name: Localized; url: string; text: Localized; stack: string }[] = [
  {
    name: { es: 'Reservas de salones', en: 'Venue booking' },
    url: 'https://github.com/JestebanPedraza/reservas-salon',
    text: {
      es: 'API para reservar salones en varias sucursales, con roles, aprobación de reservas de alto valor y un microservicio de notificaciones.',
      en: 'API for booking venues across branches, with roles, approval of high-value bookings and a notification microservice.',
    },
    stack: 'Spring Boot, PostgreSQL, JWT, NestJS, Docker',
  },
  {
    name: { es: 'To-Do hexagonal', en: 'Hexagonal to-do' },
    url: 'https://github.com/JestebanPedraza/todo-hexagonal',
    text: {
      es: 'Proyecto de estudio sobre puertos y adaptadores, con persistencia en memoria o JPA.',
      en: 'Study project on ports and adapters, with in-memory or JPA persistence.',
    },
    stack: 'Java, Spring Boot, H2',
  },
  {
    name: { es: 'Gestión de clínica', en: 'Clinic management' },
    url: 'https://github.com/JestebanPedraza/java-database-capstone-mejorado',
    text: {
      es: 'Citas y pacientes en MySQL, recetas en MongoDB, con API REST y vistas en Thymeleaf.',
      en: 'Appointments and patients in MySQL, prescriptions in MongoDB, with a REST API and Thymeleaf views.',
    },
    stack: 'Spring Boot, MySQL, MongoDB',
  },
  {
    name: { es: 'Inventario por consola', en: 'Command-line inventory' },
    url: 'https://github.com/JestebanPedraza/CLI-inventory-manager-',
    text: {
      es: 'Aplicación de consola con los patrones Factory y Strategy y pruebas unitarias.',
      en: 'Console application using the Factory and Strategy patterns, with unit tests.',
    },
    stack: 'Java, Maven, JUnit, Docker',
  },
];
