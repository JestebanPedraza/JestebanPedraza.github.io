import type { Localized } from '../i18n/ui';

export const profile = {
  name: 'Juan Esteban Pedraza',
  email: 'juanes.pedraza23@gmail.com',
  linkedin: 'https://www.linkedin.com/in/juan-esteban-pedraza-4861971b0/',
  github: 'https://github.com/JestebanPedraza',
  cv: '/cv-juan-esteban-pedraza.pdf',
  location: 'Cúcuta, Colombia',
  role: {
    es: 'Desarrollador backend e ingeniero de datos',
    en: 'Backend developer and data engineer',
  } satisfies Localized,
  intro: {
    es: 'Construyo soluciones tecnológicas a la medida: sistemas que simplifican el trabajo diario, tiendas que venden y datos que ayudan a decidir.',
    en: 'I build tailored technology solutions: systems that simplify daily work, stores that sell and data that helps you decide.',
  } satisfies Localized,
};
