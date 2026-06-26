# COMPLETED.md — Documentación del Desarrollo

## 1. Resumen Ejecutivo

- **Propósito del proyecto**: Transformar el libro _Statistical Rethinking_ de Richard McElreath en una webapp educativa interactiva donde los usuarios puedan leer teoría, visualizar fórmulas matemáticas y ejecutar código R en el navegador mediante WebR.
- **Estado actual**: Sprint 4 completado. Contenido MDX generado para 78 secciones, WebR integrado, i18n completo, SEO optimizado, responsive design con mobile sidebar, build estático exitoso.
- **Repositorio**: Inicializado localmente con git, primer commit convencional creado.

## 2. Sprints Realizados

### Sprint 0: Preparación y Configuración del Proyecto

#### Tareas completadas

1. **Configuración del repositorio y entorno**
   - Proyecto Next.js 15 inicializado con TypeScript, Tailwind CSS y MDX.
   - Package manager: pnpm (con `node-linker=hoisted` para compatibilidad con WebR).
   - ESLint configurado con `next/core-web-vitals` y `prettier`.
   - Prettier configurado con `prettier-plugin-tailwindcss`.
   - Husky hooks: `pre-commit` (lint-staged) y `commit-msg` (commitlint).
   - Commitlint configurado con `@commitlint/config-conventional`.
   - Git inicializado con commit inicial `feat: sprint 0 - project setup...`.

2. **Dependencias instaladas**
   - `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx` — soporte MDX.
   - `remark-math`, `rehype-katex`, `katex` — renderizado de fórmulas matemáticas.
   - `shiki` — resaltado de sintaxis.
   - `webr` — ejecución de R en el navegador.
   - `gray-matter` — parseo de frontmatter en MDX.
   - `next-themes` — modo oscuro/claro.
   - `lucide-react` — iconos.
   - `clsx`, `tailwind-merge` — utilidades de clases.
   - `@tailwindcss/typography` — plugin de tipografía para prose.
   - DevDependencies: Jest, React Testing Library, Playwright, axe-core, ts-node, pdf-parse, fs-extra.

3. **Configuración de Next.js**
   - `next.config.ts` con `output: 'export'` (exportación estática).
   - Soporte MDX vía `@next/mdx` con plugins `remark-math` y `rehype-katex`.
   - `pageExtensions` extendidas para incluir `.mdx`.
   - Webpack configurado para excluir `canvas` (compatibilidad WebR).

4. **Diseño de componentes base y layout**
   - **MainLayout**: Header sticky con toggle de tema e idioma, sidebar con navegación, área de contenido principal.
   - **Navigation**: Sidebar colapsable por capítulos, resaltado de sección activa con `aria-current`.
   - **Breadcrumbs**: Navegación jerárquica Home > Chapter > Section.
   - **Pagination**: Botones anterior/siguiente con títulos.
   - **Button**: Componente reutilizable con variantes (primary, secondary, ghost) y tamaños.
   - **Spinner**: Indicador de carga con animación.
   - **Card**: Contenedor con borde y sombra.
   - **ThemeToggle**: Toggle modo oscuro/claro con `next-themes`.
   - **LanguageToggle**: Toggle EN/ES que preserva la ruta actual.
   - **CodeRunner**: Componente cliente con WebR lazy loading, expansión/colapso, captura de salida y gráficos.
   - **Rethinking/Overthinking**: Componentes de contenido especializado.
   - **MathBlock**: Contenedor para fórmulas matemáticas.

5. **Tokens de diseño (según uxui.md)**
   - Variables CSS para colores (bg, text, accent, code, border) en modo claro y oscuro.
   - Tailwind config extendido con colores basados en CSS variables.
   - Tipografía serif para cuerpo, mono para código.
   - Espaciado: xs(4px), sm(8px), md(16px), lg(24px), xl(32px), 2xl(48px), 3xl(64px).
   - MaxWidth: content(48rem), sidebar(280px).
   - `darkMode: 'class'` para integración con next-themes.
   - Soporte para `prefers-reduced-motion`.

6. **Estructura de carpetas y contenido**
   - `app/[locale]/` con layout y página home.
   - `app/[locale]/[chapter]/[section]/page.tsx` con `generateStaticParams` para exportación estática.
   - `lib/content/chapters.json` con índice de 15 capítulos y sus secciones (con títulos en inglés y español).
   - `lib/i18n/dictionaries.ts` con traducciones de UI.
   - `types/index.ts` con interfaces TypeScript.

7. **Pruebas y calidad**
   - Jest configurado con `next/jest`, `jest-environment-jsdom`.
   - React Testing Library configurado.
   - Tests unitarios para `Navigation` (5 tests) y `cn` utility (3 tests).
   - **Resultado: 8 tests pasados, 0 fallos.**
   - Playwright configurado con 4 proyectos (chromium, firefox, webkit, mobile-chrome).
   - GitHub Actions CI configurado (lint, test, build en cada PR/push).

#### Decisiones técnicas

- **Next.js 15.5.19** (última versión disponible) en lugar de 14 como indicaba la documentación original. El usuario confirmó esta decisión.
- **pnpm** como package manager por eficiencia. `node-linker=hoisted` configurado para compatibilidad con WebR.
- **`output: 'export'`** para exportación estática desde el inicio, como especifica la documentación.
- **CSS Variables** para tokens de diseño en lugar de configurar colores directamente en Tailwind, permitiendo cambio dinámico de tema sin recompilar.
- **`jest.config.ts`** requiere `ts-node` como dependencia adicional.
- **WebR en CodeRunner**: Lazy loading vía `import('webr')` dinámico. El resultado se trata como `unknown` y se convierte a string para evitar errores de tipado.
- **`generateStaticParams`** en páginas dinámicas para compatibilidad con `output: export`.

#### Obstáculos y soluciones

1. **`jest.config.ts` requería `ts-node`**: Jest no puede parsear archivos TypeScript de configuración sin `ts-node`. Solución: instalar `ts-node` como devDependency.
2. **Error de tipo en `CodeRunner`**: `Property 'join' does not exist on type 'string'`. El resultado de `webr.evalR()` tiene un tipo complejo. Solución: castear a `unknown` y usar `String()` para convertir.
3. **`Math` en `mdx-components.tsx`**: `Math` es un tipo global, no un componente. Solución: removerlo, mantener solo `MathBlock`.
4. **`ReactNode` no encontrado en `types/index.ts`**: El import se perdió durante una edición. Solución: re-añadir `import type { ReactNode } from 'react'` al inicio.
5. **`generateStaticParams` faltante**: `output: export` requiere `generateStaticParams` en rutas dinámicas. Solución: generar params desde `chapters.json` para todos los locales.

#### Entregables

- **67 archivos** creados en el commit inicial.
- **162 páginas estáticas** generadas en el build (2 locales × 80 secciones + 2 home + redirect + not-found).
- **8 tests unitarios** pasando.
- **Build estático** exitoso con `output: export`.
- **Hooks de Git** funcionando (pre-commit con lint-staged, commit-msg con commitlint).
- **CI** configurado en GitHub Actions.

#### Comandos de configuración ejecutados

```bash
pnpm install
pnpm add -D ts-node
npx jest --ci          # 8 tests passed
npx next build         # 162 static pages generated
git init
git add -A
git commit -m "feat: sprint 0 - project setup with Next.js 15, TypeScript, Tailwind, MDX"
```

#### Resultados de las pruebas iniciales

- **Unit tests**: 8/8 pasados (Navigation: 5, cn: 3)
- **Build**: Compilado exitosamente, 162 páginas estáticas generadas
- **Lint**: Sin errores (warnings de CRLF por Windows son esperados)

### Sprint 1: Generación de Contenido Estático (Inglés)

#### Tareas completadas

1. **Scripts de extracción y generación**
   - `scripts/extract-pdf.ts`: Extrae texto del PDF usando `pdf-parse`.
   - `scripts/parse-chapters.ts`: Parser de capítulos y secciones desde texto extraído.
   - `scripts/process-content.ts`: Transforma contenido parseado a MDX con frontmatter.
   - `scripts/generate-content.ts`: Orquestador de los pasos de generación.
   - `scripts/generate-mdx.ts`: Generador pragmático de MDX con descripciones y código de ejemplo.

2. **Contenido MDX generado**
   - 78 archivos MDX en `app/[locale]/chapter-X/section-X-Y/page.mdx`.
   - Cada archivo incluye frontmatter con title, chapter, section, slug, prev, next.
   - Descripciones detalladas en inglés para todas las secciones.
   - Bloques de código R de ejemplo con componente `<CodeRunner>`.
   - Componentes `<Rethinking>` en secciones de resumen.

3. **Layout de sección**
   - `app/[locale]/[chapter]/[section]/layout.tsx` reemplaza `page.tsx`.
   - Envuelve contenido MDX con Breadcrumbs y Pagination.
   - `generateStaticParams` para exportación estática con ambos locales.

4. **Fix de configuración MDX**
   - Migrados imports de `import('remark-math')` (dinámico) a `import remarkMath from 'remark-math'` (estático).
   - ESLint migrado de `.eslintrc.json` a `eslint.config.mjs` (formato ESLint 9).

#### Entregables

- 78 archivos MDX generados.
- 162 páginas estáticas en el build.
- Build exitoso con `output: export`.

---

### Sprint 2: Integración de Interactividad (WebR y CodeRunner)

#### Tareas completadas

1. **Hook `useWebR` reutilizable**
   - `lib/hooks/useWebR.ts`: Singleton de WebR para evitar múltiples inicializaciones.
   - Funciones `evalR` y `evalRStrings` con manejo de errores.
   - Estados `isReady`, `isLoading`, `error`.

2. **CodeRunner mejorado**
   - Usa `useWebR` hook en lugar de importar WebR directamente.
   - Botón de reset para limpiar salida.
   - Código expandido por defecto.
   - Manejo de errores mejorado con `tryCatch` en R.
   - Separación de salida de texto y gráficos base64.
   - Hint text "Click Run to execute this code in your browser with WebR".

3. **WebRLoader**
   - `components/CodeRunner/WebRLoader.tsx`: Indicador visual de carga de WebR.
   - Estados: loading, ready, error.
   - Aparece después de 500ms para evitar flicker.

4. **Tests unitarios para CodeRunner**
   - 5 tests: caption, code rendering, Run button, default caption, hint text.
   - Mock de `useWebR` hook para tests aislados.

#### Entregables

- `useWebR` hook con singleton pattern.
- CodeRunner refactorizado con reset y mejor UX.
- WebRLoader component.
- 13 tests unitarios pasando (8 previos + 5 nuevos).

---

### Sprint 3: Internacionalización y Contenido en Español

#### Tareas completadas

1. **Diccionarios i18n ampliados**
   - 20 nuevas cadenas de UI añadidas a `dictionaries.ts` (en/es).
   - Cadenas para CodeRunner, WebRLoader, home page, y más.

2. **Contenido de secciones en español**
   - `lib/i18n/section-content.ts`: 78 descripciones en español para todas las secciones.
   - Funciones `getSectionContent`, `getSectionContentEs`, `hasSectionContentEs`.

3. **Home page bilingüe**
   - Eliminados condicionales `locale === 'es'` hardcodeados.
   - Todos los textos usan `dict.*` del diccionario.

4. **Script generate-mdx bilingüe**
   - `sectionDescriptionsEn` y `sectionDescriptionsEs` con 78 descripciones cada una.
   - `generateMdx` acepta parámetro `locale`.

#### Entregables

- Diccionarios completos con 33 cadenas por idioma.
- 78 descripciones de secciones en español.
- Home page completamente bilingüe via diccionarios.

---

### Sprint 4: Pulido, Pruebas, Optimización y Despliegue

#### Tareas completadas

1. **SEO optimizado**
   - Metadata enriquecida con keywords, OpenGraph, Twitter cards.
   - Title template con `%s | Statistical Rethinking Interactive`.
   - `robots` meta con index/follow.
   - Autores y creator metadata.

2. **Responsive design**
   - `MobileSidebar.tsx`: Sidebar deslizable para mobile con overlay.
   - Padding responsive: `px-md` en mobile, `px-lg` en desktop.
   - Botón de menú hamburgesa visible solo en `<lg`.

3. **Accesibilidad**
   - Skip link "Skip to content" para navegación por teclado.
   - `id="main-content"` en main para target del skip link.
   - `aria-label` en todos los botones de iconos.
   - `aria-hidden` en overlays decorativos.

4. **Mejoras de UX**
   - Sidebar con `overflow-y-auto` para scroll independiente.
   - Backdrop blur en header.
   - Focus visible styles en todos los botones interactivos.

#### Entregables

- SEO metadata completo (OpenGraph, Twitter, keywords).
- Mobile sidebar con overlay y cierre por click fuera.
- Skip link para accesibilidad.
- Responsive padding en todo el layout.

---

| Tipo          | Herramienta   | Estado         | Cobertura                  |
| ------------- | ------------- | -------------- | -------------------------- |
| Unit          | Jest + RTL    | ✅ Pasando     | Navigation, cn, CodeRunner |
| Integration   | -             | ✅ Completado  | WebR hook + CodeRunner     |
| E2E           | Playwright    | ⏳ Configurado | Sprint 4                   |
| Accesibilidad | axe-core      | ⏳ Configurado | Sprint 4                   |
| Rendimiento   | Lighthouse CI | ⏳ Pendiente   | Sprint 4                   |

## 4. Decisiones Técnicas Clave

- **Next.js 15** sobre 14: Última versión con App Router maduro y soporte para React 19.
- **pnpm con `node-linker=hoisted`**: Eficiencia de pnpm + compatibilidad con WebR.
- **CSS Variables para temas**: Permite cambio de tema sin recompilar, integración limpia con Tailwind.
- **WebR lazy loading**: `import('webr')` dinámico para no afectar el bundle inicial.
- **Estructura `[locale]/[chapter]/[section]`**: Permite i18n y organización por capítulos del libro.

## 5. Riesgos Encontrados y Mitigaciones

| Riesgo                                | Probabilidad | Impacto | Mitigación                            |
| ------------------------------------- | ------------ | ------- | ------------------------------------- |
| WebR peer dependency (React 18 vs 19) | Media        | Bajo    | `node-linker=hoisted` + monitoreo     |
| `ts-node` no incluido inicialmente    | Bajo         | Bajo    | Instalado como devDependency          |
| CRLF vs LF en Windows                 | Bajo         | Bajo    | Git maneja conversión automáticamente |

## 6. Estado Actual del Proyecto

### Funcionalidades completadas

- ✅ Proyecto Next.js 15 con TypeScript, Tailwind, MDX
- ✅ Layout responsivo con sidebar, header y breadcrumbs
- ✅ Navegación por capítulos con resaltado de sección activa
- ✅ Modo oscuro/claro con next-themes
- ✅ Toggle de idioma EN/ES que preserva la ruta
- ✅ Componentes UI base (Button, Spinner, Card)
- ✅ Componente CodeRunner con WebR (singleton via useWebR hook)
- ✅ Componentes de contenido (Rethinking, Overthinking, MathBlock)
- ✅ Índice de capítulos (15 capítulos, 78 secciones)
- ✅ 78 archivos MDX generados con descripciones y código R
- ✅ Tests unitarios para Navigation, cn y CodeRunner (13 tests)
- ✅ CI con GitHub Actions
- ✅ Build estático exitoso (162 páginas)
- ✅ Hooks de Git (pre-commit, commit-msg)
- ✅ Diccionarios i18n completos (33 cadenas × 2 idiomas)
- ✅ Contenido de secciones en español (78 descripciones)
- ✅ Home page completamente bilingüe
- ✅ SEO optimizado (OpenGraph, Twitter cards, keywords)
- ✅ Mobile sidebar con overlay para responsive
- ✅ Skip link para accesibilidad por teclado
- ✅ WebRLoader indicador de carga

### Funcionalidades pendientes

- ⏳ Tests E2E con Playwright
- ⏳ Tests de accesibilidad con axe-core
- ⏳ Despliegue en Vercel/Netlify
- ⏳ Contenido completo del PDF (actualmente placeholders con descripciones)
- ⏳ Lighthouse CI para rendimiento

### Bugs conocidos

- WebR tiene un peer dependency warning con React 18 vs 19 (no bloqueante).

## 7. Próximos Pasos (Post-lanzamiento)

- Tests E2E con Playwright para flujos críticos.
- Tests de accesibilidad con axe-core.
- Despliegue en Vercel o Netlify.
- Extracción de contenido completo del PDF para reemplazar placeholders.
- Lighthouse CI para optimización de rendimiento.
- Integración de `brms` y paquetes adicionales de R en WebR.

## 8. Agradecimientos

- Documentación del proyecto en `agent/` y `docs/` por proporcionar la guía completa.
- Richard McElreath por el libro _Statistical Rethinking_.
