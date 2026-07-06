# Statistical Rethinking Interactive

Aplicación web educativa interactiva basada en el libro **Statistical Rethinking** de **Richard McElreath**. Permite leer teoría, visualizar fórmulas matemáticas y ejecutar código R directamente en el navegador, con soporte bilingüe (inglés/español).

## Características

- **Contenido bilingüe** (EN/ES) — 14 capítulos traducidos al español
- **Código R ejecutable** en el navegador mediante [WebR](https://docs.r-wasm.org/)
- **Fórmulas matemáticas** renderizadas con KaTeX
- **Modo oscuro/claro** con persistencia de preferencias
- **Navegación lateral** con índice de capítulos y secciones
- **Tabla de contenidos** dinámica por sección
- **Paginación** entre secciones consecutivas
- **Diseño responsive** para móvil, tablet y escritorio

## Stack tecnológico

| Tecnología                                                | Uso                                 |
| --------------------------------------------------------- | ----------------------------------- |
| [Next.js 15](https://nextjs.org/)                         | Framework React (App Router)        |
| [TypeScript](https://www.typescriptlang.org/)             | Tipado estático                     |
| [TailwindCSS](https://tailwindcss.com/)                   | Estilos                             |
| [MDX](https://mdxjs.com/)                                 | Contenido con componentes embebidos |
| [WebR](https://docs.r-wasm.org/)                          | R en el navegador via WebAssembly   |
| [KaTeX](https://katex.org/)                               | Renderizado de matemáticas          |
| [lucide-react](https://lucide.dev/)                       | Iconos                              |
| [next-themes](https://github.com/pacocoursey/next-themes) | Modo oscuro                         |

## Estructura del proyecto

```
stat_rethinking/
├── app/                    # App Router (rutas, layout, páginas)
│   ├── [locale]/           # Rutas localizadas (en, es)
│   │   ├── chapter-*/      # Páginas por capítulo
│   │   └── layout.tsx      # Layout con sidebar y footer
│   ├── globals.css         # Estilos globales
│   └── layout.tsx          # Layout raíz
├── components/             # Componentes React
│   ├── CodeRunner/         # Ejecutor de R (WebR)
│   ├── Content/            # Renderizado de contenido MDX
│   ├── Layout/             # Header, Sidebar, Footer, Paginación
│   ├── Navigation/         # Lista de capítulos
│   └── UI/                 # Componentes UI reutilizables
├── content/                # Contenido MDX
│   ├── en/                 # Contenido en inglés
│   └── es/                 # Contenido en español
├── lib/                    # Utilidades y configuración
│   ├── content/            # chapters.json y carga de contenido
│   └── i18n/               # Diccionarios de internacionalización
└── types/                  # Definiciones de tipos
```

## Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd stat_rethinking

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts disponibles

| Script          | Descripción                 |
| --------------- | --------------------------- |
| `pnpm dev`      | Servidor de desarrollo      |
| `pnpm build`    | Build de producción         |
| `pnpm start`    | Servidor de producción      |
| `pnpm lint`     | Linter (ESLint)             |
| `pnpm test`     | Tests unitarios (Jest)      |
| `pnpm test:e2e` | Tests E2E (Playwright)      |
| `pnpm format`   | Formatear código (Prettier) |

## Contenido

El contenido se organiza en archivos MDX dentro de `content/{locale}/chapter-*/`. Cada archivo incluye:

- **Frontmatter**: metadata (`title`, `chapter`, `section`, `slug`, `prev`, `next`, `toc`)
- **Componentes MDX**: `<CodeRunner>`, `<Rethinking>`, `<Overthinking>`, `<Practice>`
- **Fórmulas LaTeX**: inline (`$...$`) y bloque (`$$...$$`)
- **Código R**: ejecutable en el navegador via WebR

## Internacionalización

El sitio soporta dos locales:

- **Inglés** (`/en`) — contenido original
- **Español** (`/es`) — traducción completa de los 14 capítulos

Los diccionarios de UI están en `lib/i18n/dictionaries.ts`.

## Créditos

- **Libro original**: _Statistical Rethinking_ por [Richard McElreath](https://xcelab.net/rm/)
- **Traducción y desarrollo**: Esneider Ríos — Estadístico, Universidad Nacional de Colombia - Sede Medellín
- **Contacto**: [eariosb@unal.edu.co](mailto:eariosb@unal.edu.co) · WhatsApp: +57 304 457 5399

## Licencia

Este proyecto es de uso educativo. El contenido del libro original pertenece a Richard McElreath.
