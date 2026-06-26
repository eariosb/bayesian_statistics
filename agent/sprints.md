# Plan de Desarrollo por Sprints para "Statistical Rethinking"

Este plan de 5 sprints está diseñado para construir una webapp interactiva de alta calidad, basada en el libro *Statistical Rethinking*, utilizando un enfoque ágil (Scrum) y apoyado por asistentes de IA. El objetivo es entregar una aplicación digna de la Universidad Nacional, con contenido bilingüe, ejecución de código R en el navegador y una experiencia de usuario impecable.

---

## Visión General del Proyecto

| **Aspecto**     | **Descripción**                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Nombre**      | Statistical Rethinking Interactive                                                                                                 |
| **Propósito**   | Plataforma educativa interactiva para aprender estadística bayesiana, con teoría, fórmulas, y código R ejecutable en el navegador. |
| **Stack**       | Next.js 14 (App Router), TypeScript, MDX, Tailwind CSS, WebR, KaTeX, Shiki.                                                        |
| **Contenido**   | Bilingüe (inglés/español), extraído del libro de Richard McElreath.                                                                |
| **Metodología** | Scrum con sprints de 2 semanas, uso de asistentes de IA para codificación, revisión y documentación.                               |
| **Despliegue**  | Estático en Vercel/Netlify.                                                                                                        |

---

## Sprint 0: Preparación y Configuración del Proyecto

**Duración**: 2 semanas  
**Objetivo**: Establecer las bases técnicas, el repositorio, las herramientas de calidad y el diseño inicial.

### Tareas y Entregables

1. **Configuración del repositorio y entorno**

   - Crear repositorio en GitHub con ramas `main`, `develop` y `feature/*`.
   - Inicializar proyecto Next.js con TypeScript y Tailwind CSS.
   - Configurar ESLint, Prettier, Husky, lint-staged y Commitlint (según `herramientas_desarrollo.md`).
   - Instalar dependencias principales: `@next/mdx`, `remark-math`, `rehype-katex`, `katex`, `shiki`, `webr`, `gray-matter`.
   - Configurar `next.config.mjs` para soporte MDX y exportación estática.
   - Establecer script de generación de contenido en `scripts/`.

2. **Diseño de componentes base y layout**

   - Implementar layout con sidebar (navegación), header (breadcrumbs) y área de contenido.
   - Crear componentes de UI reutilizables: `Button`, `Spinner`, `Card`, etc.
   - Definir tokens de diseño (colores, tipografía, espaciado) según `uxui.md`.
   - Implementar modo oscuro/claro con `next-themes`.
   - Asegurar accesibilidad básica (roles ARIA, navegación por teclado).

3. **Planificación de contenido y estructura de carpetas**

   - Definir estructura de carpetas `app/[locale]/chapter-X/section-X-Y/page.mdx`.
   - Crear archivo `lib/chapters.json` con el índice de capítulos (extraído de la síntesis).
   - Establecer el componente `Navigation` que lea el índice y resalte la sección activa.

4. **Pruebas y calidad inicial**

   - Configurar Jest y React Testing Library.
   - Escribir pruebas unitarias para el componente `Navigation` y utilidades básicas.
   - Configurar GitHub Actions para CI (lint, test, build).

**Apoyo de IA**:

- Usar asistentes (Cursor, Copilot) para generar el boilerplate de configuración y los componentes base.
- Usar agente "Planner" para descomponer tareas y crear issues en GitHub.

**Criterios de aceptación**

- El proyecto compila y se ejecuta en modo desarrollo sin errores.
- La sidebar muestra el índice de capítulos (aunque sea estático).
- El layout es responsivo (al menos en escritorio).
- Los hooks de Git funcionan y los commits siguen el formato convencional.

---

## Sprint 1: Generación de Contenido Estático (Inglés)

**Duración**: 2 semanas  
**Objetivo**: Extraer el texto del libro en inglés, convertirlo a MDX y generar todas las páginas estáticas.

### Tareas y Entregables

1. **Extracción del texto del PDF**

   - Implementar script `extract-pdf.ts` que lea el PDF (usando `pdf-parse` o similar) y extraiga el texto plano.
   - Limpiar el texto: eliminar números de página, encabezados, etc.
   - Guardar el texto extraído en `data/book.txt` para depuración.

2. **Parseo de capítulos y secciones**

   - Crear funciones en `scripts/parse-chapters.ts` que identifiquen capítulos (patrón `Chapter X.`), secciones (`X.Y.`) y sus contenidos.
   - Extraer bloques de código R (patrón `R code X.X` o `\```{r}`).
   - Extraer fórmulas matemáticas (delimitadas por `\(...\)` y `\[...\]`).
   - Identificar bloques "Rethinking" y "Overthinking" (por las palabras clave y formato).

3. **Transformación a MDX**

   - Escribir función `process-content.ts` que:

     - Convierta títulos a Markdown (`#`, `##`, etc.).
     - Convierta bloques de código R en `<CodeRunner code="..."/>`.
     - Convierta fórmulas a `$...$` o `$$...$$` para KaTeX.
     - Envuelva "Rethinking" y "Overthinking" en componentes `<Rethinking>` y `<Overthinking>`.
     - Reemplace referencias a figuras por `<Image>` de Next.js (con rutas en `public/images/`).
   - Generar archivos MDX en `app/en/chapter-X/section-X-Y/page.mdx` con su frontmatter (título, capítulo, sección, slugs, prev/next).
   - Generar/actualizar `lib/chapters.json` con metadatos de todas las secciones.

4. **Pruebas de contenido**

   - Verificar que los MDX generados sean válidos y rendericen correctamente.
   - Probar la navegación entre secciones (botones anterior/siguiente).
   - Validar que las fórmulas se muestren con KaTeX.

**Apoyo de IA**:

- Usar agente "Code Editor" para escribir las expresiones regulares de parseo y transformación.
- Usar agente "Debugger" para resolver problemas de extracción de texto (caracteres especiales).
- Usar agente "Docs Writer" para documentar el script de generación.

**Criterios de aceptación**

- Todas las secciones del libro (Capítulos 1‑15) tienen su archivo MDX en inglés.
- Los bloques de código R se han identificado correctamente y se han convertido a `<CodeRunner>`.
- Las fórmulas se renderizan correctamente.
- La navegación funciona y muestra breadcrumbs.

---

## Sprint 2: Integración de Interactividad (WebR y CodeRunner)

**Duración**: 2 semanas  
**Objetivo**: Implementar la ejecución de código R en el navegador usando WebR, con captura de salida y gráficos.

### Tareas y Entregables

1. **Componente CodeRunner**

   - Desarrollar `components/CodeRunner/CodeRunner.tsx` (cliente) con:

     - Visualización del código (resaltado con Shiki en tiempo de build o en cliente).
     - Botón "Ejecutar" que inicia WebR (lazy loading).
     - Estado de carga, salida de texto, visualización de gráficos (imagen base64), manejo de errores.
   - Implementar hook `useWebR` que gestione la inicialización de WebR (una sola vez) y la instalación de paquetes (`rethinking`, `ellipse`, etc.).
   - Añadir funcionalidad de colapso/expansión del bloque de código (por defecto colapsado) para mejorar la legibilidad.

2. **Captura de gráficos**

   - Adaptar el código de ejecución para que, si hay comandos de plotting, se genere un PNG y se devuelva en base64.
   - Mostrar la imagen en el componente.

3. **Optimización de rendimiento**

   - Configurar WebR con persistencia en IndexedDB (`persist: true`).
   - Añadir timeout para ejecuciones largas (avisar al usuario).
   - Precargar WebR al hacer hover sobre el botón "Ejecutar".

4. **Pruebas de integración**

   - Probar la ejecución de ejemplos simples (sumas, gráficos básicos) en el entorno de desarrollo.
   - Probar con ejemplos del banco (capítulos 2‑4).
   - Validar que los errores se muestren correctamente.

**Apoyo de IA**:

- Usar agente "Code Editor" para escribir el componente y el hook.
- Usar agente "Debugger" para resolver problemas con WebR (instalación de paquetes, compatibilidad).
- Usar agente "Reviewer" para revisar el manejo de errores y el rendimiento.

**Criterios de aceptación**

- El componente CodeRunner se muestra correctamente en las páginas MDX.
- Al hacer clic en "Ejecutar", el código R se ejecuta y muestra la salida (texto y/o gráfico).
- Los paquetes se instalan y cachean.
- Los bloques de código pueden colapsarse/expandirse.

---

## Sprint 3: Internacionalización y Contenido en Español

**Duración**: 2 semanas  
**Objetivo**: Generar la versión en español del contenido y habilitar el toggle de idioma.

### Tareas y Entregables

1. **Traducción automática del contenido**

   - Implementar script `translate-content.ts` que:

     - Lea todos los MDX en `app/en/...`.
     - Extraiga el cuerpo (sin frontmatter ni bloques de código/fórmulas).
     - Traduzca el texto usando API de Google Translate o DeepL (con cuidado de mantener términos técnicos).
     - Guarde los archivos traducidos en `app/es/...` manteniendo la misma estructura.
   - Realizar una revisión manual de los primeros capítulos para ajustar la calidad de la traducción.

2. **Toggle de idioma**

   - Configurar enrutamiento por locale en Next.js App Router (usando `[locale]` en la carpeta).
   - Implementar middleware (opcional) para detectar idioma del navegador.
   - Crear componente `LanguageToggle` que cambie entre `/en/...` y `/es/...` manteniendo la ruta.
   - Asegurar que los breadcrumbs y el índice se actualicen según el idioma (usando los títulos traducidos en `chapters.json`).

3. **Ajustes de UI para idiomas**

   - Verificar que el texto de la interfaz (botones, etiquetas) también sea bilingüe (usar archivos de traducción o `next-i18next` si es necesario, aunque con la estructura de carpetas es suficiente).
   - Asegurar que las fechas, números y formatos sean apropiados.

4. **Pruebas de internacionalización**

   - Probar que todas las páginas existen en ambos idiomas.
   - Verificar que el toggle cambia correctamente y que la navegación persiste.
   - Validar que las fórmulas y el código no se han alterado en la traducción.

**Apoyo de IA**:

- Usar agente "Code Editor" para el script de traducción y el componente de toggle.
- Usar agente "Reviewer" para revisar la calidad de la traducción (sugerir correcciones).
- Usar agente "Docs Writer" para documentar el proceso de traducción.

**Criterios de aceptación**

- Todas las secciones tienen su versión en español.
- El toggle de idioma funciona correctamente en todas las páginas.
- La navegación y los metadatos se adaptan al idioma.
- No hay pérdida de formato en las traducciones.

---

## Sprint 4: Pulido, Pruebas, Optimización y Despliegue

**Duración**: 2 semanas  
**Objetivo**: Preparar la aplicación para producción, con pruebas exhaustivas, optimización de rendimiento y despliegue continuo.

### Tareas y Entregables

1. **Pruebas integrales**

   - Completar pruebas unitarias para todos los componentes clave.
   - Escribir pruebas de integración para el flujo de generación de contenido.
   - Configurar pruebas E2E con Playwright para los flujos críticos (navegación, ejecución de código).
   - Ejecutar pruebas de accesibilidad (axe-core) y corregir problemas.

2. **Optimización de rendimiento**

   - Analizar bundle size con `@next/bundle-analyzer` y optimizar imports (lazy loading de WebR, división de código).
   - Configurar caché de paquetes WebR y reducir el tiempo de carga inicial.
   - Optimizar imágenes (next/image) y fuentes.
   - Asegurar que el sitio sea completamente estático (`output: 'export'`) y funcione sin JavaScript (progresive enhancement).

3. **Documentación final**

   - Escribir README completo con instrucciones de instalación, generación de contenido, y despliegue.
   - Documentar la arquitectura y decisiones técnicas en un archivo `docs/ARCHITECTURE.md`.
   - Crear guía para contribuidores (si aplica).

4. **Configuración de CI/CD**

   - Configurar GitHub Actions para:

     - Ejecutar lint, tests y build en cada PR.
     - Desplegar automáticamente a Vercel/Netlify en cada push a `main`.
   - Configurar variables de entorno para API de traducción (si se usa).
   - Establecer entornos de preview y producción.

5. **Despliegue final**

   - Realizar un despliegue de prueba en Vercel y verificar funcionamiento.
   - Resolver cualquier error de último momento.
   - Lanzar la versión 1.0.

**Apoyo de IA**:

- Usar agente "Reviewer" para revisar cobertura de pruebas.
- Usar agente "Debugger" para resolver problemas de rendimiento.
- Usar agente "Docs Writer" para la documentación final.

**Criterios de aceptación**

- Todas las pruebas pasan en CI.
- El sitio se carga en menos de 3 segundos en conexiones promedio (sin contar WebR).
- La aplicación es accesible (WCAG 2.1 AA).
- El despliegue en Vercel es exitoso y la URL de producción funciona.

---

## Gestión del Proyecto y Uso de Agentes de IA

| **Rol**         | **Responsabilidad**                                                          | **Herramientas**              |
| --------------- | ---------------------------------------------------------------------------- | ----------------------------- |
| **Planner**     | Descomponer épicas en historias de usuario, priorizar backlog, crear issues. | GitHub Projects, Claude Code. |
| **Code Editor** | Implementar componentes, scripts y lógica de negocio.                        | Cursor, Copilot, Claude Code. |
| **Debugger**    | Resolver errores de compilación, ejecución y WebR.                           | Claude Code, ChatGPT.         |
| **Reviewer**    | Revisar PRs, verificar calidad, cobertura de pruebas y buenas prácticas.     | GitHub, Claude Code.          |
| **Docs Writer** | Mantener documentación actualizada (README, guías, comentarios en código).   | Claude Code.                  |

**Flujo de trabajo diario**:

1. Daily stand-up (virtual) para sincronizar avances.
2. Desarrollo en ramas `feature/*` con commits convencionales.
3. PRs con revisión automática de IA y humana.
4. Integración continua con GitHub Actions.
5. Despliegue automático a preview para cada PR.

---

## Cronograma Estimado (5 Sprints)

| Sprint   | Período                                            | Entregable Principal |
| -------- | -------------------------------------------------- | -------------------- |
| Sprint 0 | Configuración del proyecto, layout y herramientas. |
| Sprint 1 | Contenido en inglés (MDX).                         |
| Sprint 2 | Interactividad con WebR.                           |
| Sprint 3 | Contenido en español y toggle de idioma.           |
| Sprint 4 | Pruebas, optimización y despliegue.                |

---

## Riesgos y Mitigación

| Riesgo                                                       | Mitigación                                                                                     |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| WebR no soporta `rethinking` o paquetes pesados              | Probar con `brms` o reducir dependencias; usar imágenes precompiladas.                         |
| El script de extracción del PDF no captura todo el contenido | Iterar con ajustes de expresiones regulares; usar herramientas OCR si el PDF no es texto puro. |
| La traducción automática produce errores                     | Revisión manual de capítulos clave; usar glosario de términos estadísticos.                    |
| Rendimiento en móviles                                       | Optimizar WebR (carga perezosa, reducir tamaño de gráficos).                                   |
| Problemas de accesibilidad                                   | Realizar auditoría con Lighthouse y axe-core desde el Sprint 0.                                |
