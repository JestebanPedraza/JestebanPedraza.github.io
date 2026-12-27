# Portafolio de Juan Esteban Pedraza

Sitio estático bilingüe (español e inglés) hecho con [Astro](https://astro.build) y TypeScript.

## Desarrollo

Requiere Node 24 y pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # revisa los tipos y compila en dist/
pnpm preview   # sirve lo compilado
```

## Dónde se edita cada cosa

| Contenido | Archivo |
| --- | --- |
| Presentación y contacto | `src/data/profile.ts` |
| Servicios | `src/data/services.ts` |
| Experiencia, educación e idiomas | `src/data/experience.ts` |
| Stack | `src/data/skills.ts` |
| Fila de repos de GitHub | `src/data/repos.ts` |
| Textos de la interfaz | `src/i18n/ui.ts` |
| Proyectos | `src/content/projects/{es,en}/` |
| Colores y estilos | `src/styles/global.css` |
| HV descargable | `public/cv-juan-esteban-pedraza.pdf` |

La HV publicada no lleva teléfono. Al actualizarla, quítalo antes de exportar el PDF.

## Añadir un proyecto

Crea un archivo con el **mismo nombre** en `src/content/projects/es/` y en `src/content/projects/en/`:

```md
---
title: Pipeline Medallion
summary: Qué resuelve, en una o dos frases.
category: data            # web, backend o data
context: Proyecto personal, 2027
stack: [PySpark, Databricks, SQL]
order: 2                  # posición en la lista
repo: https://github.com/JestebanPedraza/mi-repo
caseStudy: true           # opcional: crea una página con el texto de abajo
---

## El reto
...
```

Las capturas van en `src/assets/projects/` y se enlazan con `desktopImage` y `mobileImage`. Sin captura, la
miniatura usa un dibujo: `cover: app`, `data`, `system` o `layers` (estos dos con textos en `coverLabels`).

## Publicación

Cada push a `main` publica el sitio con GitHub Actions (`.github/workflows/deploy.yml`).
En el repositorio: **Settings → Pages → Source → GitHub Actions**.
