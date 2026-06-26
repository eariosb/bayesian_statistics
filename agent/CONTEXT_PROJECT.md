
## Statistical Rethinking - Proyecto de WebApp Educativa
---
## 1. Propósito y Alcance
**Objetivo general:**  
Transformar el libro *Statistical Rethinking* de Richard McElreath en una aplicación web estática e interactiva que permita a los estudiantes leer teoría, visualizar fórmulas, y ejecutar código R directamente en el navegador, todo en una experiencia fluida y moderna.
**Público objetivo:**  
Estudiantes de posgrado, investigadores y profesionales de ciencias sociales y naturales que deseen aprender estadística bayesiana de manera práctica.
**Entorno institucional:**  
Proyecto diseñado para el Departamento de Estadística de la Universidad Nacional, con estándares de calidad académica y accesibilidad.
---
## 2. Stack Tecnológico
| Capa               | Tecnología                        | Justificación                                                                 |
|--------------------|-----------------------------------|-------------------------------------------------------------------------------|
| **Framework**      | Next.js 14 (App Router)           | Enrutamiento basado en archivos, soporte nativo MDX, SSG, excelente DX.       |
| **Lenguaje**       | TypeScript                        | Tipado estático, mantenibilidad, reducción de errores.                        |
| **Contenido**      | `@next/mdx` + `gray-matter`       | MDX integra JSX y Markdown; frontmatter para metadatos.                      |
| **Fórmulas**       | `remark-math` + `rehype-katex`    | Renderizado rápido de LaTeX con KaTeX (ligero, sin dependencias externas).    |
| **Resaltado código**| `shiki`                           | Resaltado sintáctico en tiempo de build o runtime, soporte para R y otros.    |
| **Ejecución R**    | `webr` (WebR)                     | R en WebAssembly, ejecución 100% cliente, sin servidor.                       |
| **Estilos**        | Tailwind CSS + `@tailwindcss/typography` | Utilidades para diseño rápido, tipografía consistente.                 |
| **UI Components**  | Componentes personalizados + `lucide-react` | Iconos ligeros y consistentes.                                      |
| **State Management**| React Context + hooks locales    | No se necesita estado global complejo; el estado de ejecución es local.      |
| **Build Tool**     | Next.js built-in + scripts Node.js | Generación de contenido desde el texto extraído.                             |
| **Testing**        | Jest + React Testing Library      | Pruebas unitarias de componentes y utilidades.                               |
| **CI/CD**          | GitHub Actions                    | Automatizar build, pruebas y despliegue a Vercel/Netlify.                    |
| **Hosting**        | Vercel (recomendado) o Netlify    | Soporte nativo para Next.js estático, CDN global.                            |
---
## 3. Arquitectura de Carpetas (Estructura del Proyecto)

```text
  
├── app/  
│ ├── [locale]/ # en, es (internacionalización)  
│ │ ├── chapter-1/  
│ │ │ ├── section-1-1/  
│ │ │ │ └── page.mdx # Contenido en el idioma correspondiente  
│ │ │ ├── section-1-2/  
│ │ │ │ └── page.mdx  
│ │ │ └── ...  
│ │ ├── chapter-2/  
│ │ │ └── ...  
│ │ ├── layout.jsx # Layout con navegación lateral  
│ │ └── page.jsx # Página de inicio (índice)  
│ ├── components/  
│ │ ├── CodeRunner/  
│ │ │ ├── CodeRunner.tsx  
│ │ │ └── useWebR.ts # Hook personalizado para WebR  
│ │ ├── Navigation/  
│ │ │ ├── Navigation.tsx  
│ │ │ └── ChapterList.tsx  
│ │ ├── Layout/  
│ │ │ └── MainLayout.tsx  
│ │ ├── Math/  
│ │ │ └── MathBlock.tsx # Para fórmulas en bloque  
│ │ └── UI/  
│ │ ├── Button.tsx  
│ │ └── Spinner.tsx  
│ ├── lib/  
│ │ ├── webr/  
│ │ │ ├── index.ts # Exporta funciones de inicialización y ejecución  
│ │ │ ├── init.ts  
│ │ │ └── run.ts  
│ │ ├── content/  
│ │ │ └── chapters.json # Índice de capítulos y secciones  
│ │ └── utils/  
│ │ └── string.ts  
│ ├── styles/  
│ │ └── globals.css  
│ └── types/  
│ └── index.d.ts # Tipos globales (Chapter, Section, etc.)  
├── public/  
│ ├── images/ # Imágenes del libro (diagramas, figuras)  
│ └── fonts/ # (opcional)  
├── scripts/  
│ ├── generate-content.ts # Script principal de conversión texto → MDX  
│ ├── extract-chapters.ts # Extrae capítulos y secciones  
│ ├── parse-r-code.ts # Identifica bloques de código R  
│ ├── translate-content.ts # Traducción automática al español  
│ └── utils.ts  
├── content/ # (Alternativa) Fuente de los MDX generados  
│ └── chapters/  
│ └── chapter-1.mdx  
├── next.config.mjs  
├── tailwind.config.js  
├── tsconfig.json  
├── package.json  
├── .eslintrc.json  
├── .prettierrc  
├── .husky/  
├── .github/  
│ └── workflows/  
│ ├── ci.yml  
│ └── deploy.yml  
└── README.md
```


---
## 4. Componentes Clave
### 4.1. CodeRunner (Componente Cliente)
- **Propósito:** Ejecutar código R en el navegador usando WebR.
- **Funcionalidades:**
  - Mostrar código con resaltado de sintaxis.
  - Botón "Ejecutar" que inicia WebR (lazy loading).
  - Captura de salida de texto, gráficos (PNG en base64) y errores.
  - Estado de carga y manejo de timeouts.
  - Colapsable/expandible por defecto (mejora la legibilidad).
- **Hook `useWebR`:**
  - Inicialización única de WebR.
  - Instalación y caché de paquetes (`rethinking`, `ellipse`, etc.) en IndexedDB.
  - Ejecución de código y retorno de resultados.
### 4.2. Navigation (Componente Servidor)
- Lee el índice de capítulos desde `lib/content/chapters.json`.
- Renderiza la barra lateral con capítulos y secciones.
- Resalta la sección activa usando `usePathname`.
### 4.3. Layout (Componente Servidor)
- Estructura la página con navegación lateral y área de contenido.
- Incluye breadcrumbs para mostrar la ubicación actual.
### 4.4. MathBlock (Componente Cliente o Servidor)
- Para fórmulas en bloque que no sean manejadas automáticamente por KaTeX.
- Contenedor con estilos Tailwind para centrado y formato.
---
## 5. Flujo de Datos y Generación de Contenido
### 5.1. Generación de MDX (Build-time)
1. **Extracción:** El script `extract-chapters.ts` lee el PDF o el texto extraído y lo parsea.
2. **Detección de estructura:** Usa expresiones regulares para identificar capítulos (`Chapter X.`), secciones (`X.Y.`), bloques de código R, ecuaciones y cajas especiales (Rethinking/Overthinking).
3. **Transformación:**
   - Convierte títulos a Markdown.
   - Convierte bloques de código R en `<CodeRunner code="..."/>`.
   - Convierte ecuaciones a sintaxis LaTeX para KaTeX.
   - Envuelve Rethinking/Overthinking en componentes personalizados.
   - Maneja imágenes (referencias a archivos en `public/images/`).
4. **Escritura:** Genera archivos `.mdx` en `app/[locale]/chapter-X/section-X-Y/page.mdx` con su frontmatter.
5. **Índice:** Crea `lib/content/chapters.json` con el índice de capítulos y secciones.
### 5.2. Traducción (Build-time)
- El script `translate-content.ts` lee los MDX en `app/en/...`, traduce el cuerpo (excepto código y fórmulas) usando API (Google Translate/DeepL) y guarda los archivos en `app/es/...`.
- Se realiza una revisión manual de los primeros capítulos para ajustar la calidad.
### 5.3. Flujo de Solicitud del Usuario (Runtime)
1. El usuario navega a una URL con locale (ej. `/en/chapter-2/2-1`).
2. Next.js renderiza el componente de página correspondiente al MDX (Server Component).
3. El MDX se convierte en HTML estático (en build time).
4. En el cliente, los componentes interactivos (CodeRunner) se hidratan.
5. El usuario hace clic en "Ejecutar" → WebR se inicializa (si no está ya) y ejecuta el código R.
6. La salida (texto y/o gráfico) se muestra en el mismo bloque.
---
## 6. Diseño y UX
### 6.1. Principios de Diseño
- **Claridad radical:** El contenido es el protagonista; sin decoración innecesaria.
- **Consistencia sistemática:** Un único sistema de diseño (colores, espaciado, tipografía).
- **Navegación siempre presente:** Sidebar visible, breadcrumbs y paginación.
- **Inmersión sin fricción:** Lectura fluida y ejecución de código inmediata.
- **Accesibilidad como base:** WCAG 2.1 AA, contraste ≥ 4.5:1, targets táctiles ≥ 44pt, soporte para teclado y lectores de pantalla.
### 6.2. Tokens de Diseño
| Token | Valor | Uso |
|-------|-------|-----|
| `--color-bg` | `#FAFAF9` | Fondo general |
| `--color-bg-secondary` | `#F5F5F4` | Alternancia de secciones |
| `--color-text` | `#1C1917` | Texto principal |
| `--color-text-secondary` | `#57534E` | Texto secundario |
| `--color-accent` | `#D97706` (ámbar) | Enlaces, botones primarios |
| `--color-accent-hover` | `#B45309` | Hover de elementos interactivos |
| `--color-code-bg` | `#1E1E1E` | Fondo de bloques de código |
| `--color-code-text` | `#D4D4D4` | Texto en bloques de código |
| `--color-border` | `#E7E5E4` | Separadores |
| `--color-shadow` | `rgba(0,0,0,0.06)` | Sombras suaves |
### 6.3. Tipografía
- **Cuerpo:** `ui-serif` (Georgia, Times New Roman), tamaño base 18px, line-height 1.75, max-width 48rem.
- **Código:** `ui-monospace` (JetBrains Mono, Fira Code), tamaño 14px, line-height 1.6.
- **Jerarquía:** h1: 2.5rem/1.2, h2: 1.8rem/1.3, h3: 1.4rem/1.4, body: 1.125rem/1.75, small: 0.9rem/1.5.
### 6.4. Componentes de Navegación
- **Sidebar:** Fija (280px) en desktop, colapsable en móvil (drawer). Muestra índice con capítulos expandibles.
- **Breadcrumbs:** `Inicio / Capítulo X / Sección X.Y`, con `aria-current="page"`.
- **Paginación:** Botones "Anterior" y "Siguiente" al final de cada sección.
- **Barra de progreso de lectura:** Indicador sutil en la parte superior.
### 6.5. Responsividad
| Breakpoint | Sidebar | Layout | Tamaño texto |
|------------|---------|--------|--------------|
| ≥ 1024px   | Visible fijo | 2 columnas | 18px |
| 768–1023px | Colapsable (toggle) | 2 columnas | 17px |
| < 768px    | Drawer (oculto) | 1 columna | 16px |
---
## 7. Metodología de Desarrollo
### 7.1. Gestión de Código y Calidad
- **TypeScript:** `strict: true` en `tsconfig.json`.
- **ESLint:** Configuración con `@next/eslint-plugin-next` y reglas de accesibilidad.
- **Prettier:** Formateo automático.
- **Husky + lint-staged:** Verificaciones pre-commit (lint, formato).
- **Commitlint:** Conventional Commits.
- **GitHub Actions:** CI (lint, test, build) y CD (despliegue a Vercel/Netlify).
### 7.2. Pruebas
- **Unitarias:** Jest + React Testing Library para componentes y utilidades.
- **Integración:** Generación de MDX y ejecución de código con WebR (mocks).
- **E2E:** Playwright para flujos críticos (navegación, ejecución de código).
- **Accesibilidad:** axe-core.
### 7.3. Uso de Agentes de IA
| Agente | Responsabilidad | Herramientas |
|--------|-----------------|--------------|
| **Planner** | Descomponer tareas, crear issues. | GitHub Projects, Claude Code. |
| **Code Editor** | Implementar componentes, scripts. | Cursor, Copilot, Claude Code. |
| **Debugger** | Resolver errores. | Claude Code, ChatGPT. |
| **Reviewer** | Revisar PRs, calidad y cobertura. | GitHub, Claude Code. |
| **Docs Writer** | Mantener documentación. | Claude Code. |
---
## 8. Plan de Sprints (5 Sprints de 2 semanas)
| Sprint | Período | Objetivo Principal | Entregables Clave |
|--------|---------|---------------------|-------------------|
| **Sprint 0** | Semanas 1‑2 | Preparación y configuración del proyecto | Repositorio, Next.js + Tailwind + MDX, layout base, herramientas de calidad, diseño de componentes. |
| **Sprint 1** | Semanas 3‑4 | Generación de contenido estático en inglés | Script de extracción del PDF, parseo de capítulos/secciones, generación de MDX en `app/en/...`, índice de navegación. |
| **Sprint 2** | Semanas 5‑6 | Integración de interactividad (WebR y CodeRunner) | Componente CodeRunner con ejecución de R, captura de salida y gráficos, lazy loading, caché de paquetes. |
| **Sprint 3** | Semanas 7‑8 | Internacionalización y contenido en español | Script de traducción automática, archivos MDX en `app/es/...`, toggle de idioma, ajustes de UI. |
| **Sprint 4** | Semanas 9‑10 | Pulido, pruebas, optimización y despliegue | Pruebas integrales, optimización de rendimiento, documentación final, CI/CD, despliegue en producción. |
---
## 9. Estructura del Contenido (Capítulos y Secciones)
El contenido se divide en 15 capítulos, con secciones numeradas. A continuación se listan los capítulos principales (ver `sintesis_contenido.md` para la lista completa).
| Capítulo | Título | Secciones clave |
|----------|--------|-----------------|
| 1 | The Golem of Prague | 1.1 Statistical golems, 1.2 Statistical rethinking, 1.3 Three tools for golem engineering, 1.4 Summary |
| 2 | Small Worlds and Large Worlds | 2.1 The garden of forking data, 2.2 Building a model, 2.3 Components of the model, 2.4 Making the model go, 2.5 Summary, 2.6 Practice |
| 3 | Sampling the Imaginary | 3.1 Sampling from a grid‑approximate posterior, 3.2 Sampling to summarize, 3.3 Sampling to simulate prediction, 3.4 Summary, 3.5 Practice |
| ... | ... | ... |
| 15 | Horoscopes | (sin secciones) |
Cada sección se convierte en un archivo MDX independiente con su frontmatter (título, capítulo, sección, slug, prev/next).
---
## 10. Recursos y Referencias
- **Libro:** *Statistical Rethinking* (PDF incluido en el repositorio).
- **WebR:** [https://docs.r-wasm.org/](https://docs.r-wasm.org/)
- **Paquete rethinking:** [GitHub](https://github.com/rmcelreath/rethinking)
- **Next.js + MDX:** [Documentación oficial](https://nextjs.org/docs/app/building-your-application/configuring/mdx)
- **KaTeX:** [https://katex.org/](https://katex.org/)
- **Shiki:** [https://shiki.matsu.io/](https://shiki.matsu.io/)
- **Repositorios inspiracionales:**
  - [joe-chelladurai/webr-nextjs-example](https://github.com/joe-chelladurai/webr-nextjs-example)
  - [dqdevs/NextBook](https://github.com/dqdevs/NextBook)
  - [scribe-docs](https://www.npmjs.com/package/scribe-docs)
---
## 11. Riesgos y Mitigación
| Riesgo | Mitigación |
|--------|------------|
| WebR no soporta `rethinking` o paquetes pesados | Probar con `brms` o reducir dependencias; usar imágenes precompiladas. |
| El script de extracción del PDF no captura todo el contenido | Iterar con ajustes de expresiones regulares; usar herramientas OCR si el PDF no es texto puro. |
| La traducción automática produce errores | Revisión manual de capítulos clave; usar glosario de términos estadísticos. |
| Rendimiento en móviles | Optimizar WebR (carga perezosa, reducir tamaño de gráficos). |
| Problemas de accesibilidad | Realizar auditoría con Lighthouse y axe-core desde el Sprint 0. |
---
## 12. Criterios de Éxito
- [ ] Todas las secciones del libro están disponibles en inglés y español.
- [ ] El código R se ejecuta correctamente en el navegador y muestra resultados (texto y gráficos).
- [ ] La navegación es intuitiva y responsiva.
- [ ] La aplicación cumple con WCAG 2.1 AA.
- [ ] El sitio se despliega estáticamente en Vercel/Netlify con tiempos de carga rápidos.
- [ ] El proyecto está documentado y cuenta con pruebas automatizadas.
---
## 13. Equipo y Roles
| Rol | Responsable |
|-----|-------------|
| Product Owner | (definir) |
| Scrum Master | (definir) |
| Desarrollador Frontend | (definir) |
| Desarrollador Backend (scripts) | (definir) |
| Experto en R/Estadística | (definir) |
| Diseñador UX/UI | (definir) |
| QA Engineer | (definir) |
---
## 14. Enlaces Útiles
- **Repositorio:** (añadir URL)
- **Tablero de proyecto:** (añadir URL)
- **Documentación:** `docs/` en el repositorio.
- **Entorno de producción:** (añadir URL)
---
**Última actualización:** 2025-06-26  
**Versión del documento:** 1.0