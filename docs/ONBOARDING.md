# ONBOARDING.md — Plan de Formación y Asignación de Roles

---

## 1. Introducción

Este documento describe el plan de incorporación (onboarding) para nuevos miembros del equipo del proyecto **Statistical Rethinking Interactive**. Su objetivo es garantizar que todos los participantes comprendan la visión del proyecto, el stack tecnológico, los roles y responsabilidades, y los procedimientos de trabajo, para que puedan contribuir de manera efectiva desde el primer día.

El plan está alineado con la arquitectura definida en `CONTEXT_PROJECT.md`, el plan de sprints y el resto de la documentación del proyecto.

---

## 2. Visión General del Proyecto

**Statistical Rethinking Interactive** es una plataforma educativa interactiva que transforma el libro _Statistical Rethinking_ de Richard McElreath en una experiencia de aprendizaje moderna, donde los usuarios pueden leer teoría, visualizar fórmulas matemáticas y ejecutar código R directamente en el navegador.

**Valores del proyecto**:

- **Excelencia académica**: Contenido riguroso y preciso.
    
- **Accesibilidad**: Diseño inclusivo y usabilidad universal.
    
- **Innovación técnica**: Uso de tecnologías de vanguardia (WebR, Next.js).
    
- **Código abierto**: Colaboración y transparencia.
    

**Enlace al repositorio**: [https://github.com/.../statistical-rethinking](https://github.com/.../statistical-rethinking)

---

## 3. Stack Tecnológico (Resumen)

|Capa|Tecnología|
|---|---|
|**Framework**|Next.js 14 (App Router)|
|**Lenguaje**|TypeScript|
|**Estilos**|Tailwind CSS + `@tailwindcss/typography`|
|**Contenido**|MDX (Markdown + JSX) + `gray-matter`|
|**Fórmulas**|KaTeX (remark-math + rehype-katex)|
|**Resaltado de código**|Shiki|
|**Ejecución de R**|WebR (R en WebAssembly)|
|**Testing**|Jest + React Testing Library + Playwright|
|**CI/CD**|GitHub Actions + Vercel|

---

## 4. Configuración del Entorno de Desarrollo

### 4.1. Requisitos Previos

- Node.js >= 18.17.0
    
- npm >= 9.0.0 (o yarn/pnpm)
    
- Git
    
- Un editor de código (recomendado: VS Code con extensiones para TypeScript, MDX, Tailwind, y Prettier)
    

### 4.2. Clonar el Repositorio

bash

git clone https://github.com/.../statistical-rethinking.git
cd statistical-rethinking

### 4.3. Instalar Dependencias

```bash

npm install
```
### 4.4. Variables de Entorno

Crear un archivo `.env.local` en la raíz del proyecto con las siguientes variables (opcionales):


```bash

# Para traducción automática (opcional)
GOOGLE_TRANSLATE_API_KEY=your-api-key
# Para analytics (opcional)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
# Para Sentry (opcional)
SENTRY_DSN=your-sentry-dsn
```
### 4.5. Ejecutar en Desarrollo

```bash

npm run dev

La aplicación estará disponible en `http://localhost:3000`.
```
### 4.6. Generar Contenido (si se modifica el libro)

Para extraer el contenido del PDF y generar los archivos MDX:

```bash

npm run generate-content
```
Para traducir al español:

```bash

npm run translate-content
```
---

## 5. Estructura del Proyecto (Resumen)

```text

/
├── app/
│   ├── [locale]/                     # en, es
│   │   ├── chapter-1/
│   │   │   ├── section-1-1/
│   │   │   │   └── page.mdx
│   │   │   └── ...
│   │   ├── layout.jsx
│   │   └── page.jsx
│   ├── components/
│   │   ├── CodeRunner/
│   │   ├── Navigation/
│   │   ├── Layout/
│   │   └── UI/
│   ├── lib/
│   │   ├── webr/
│   │   ├── content/
│   │   │   └── chapters.json
│   │   └── utils/
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       └── index.d.ts
├── public/
│   ├── images/
│   └── fonts/
├── scripts/
│   ├── generate-content.ts
│   ├── extract-chapters.ts
│   ├── parse-r-code.ts
│   ├── translate-content.ts
│   └── utils.ts
├── docs/
│   ├── CONTEXT_PROJECT.md
│   ├── SPRINTS.md
│   ├── QA_PLAN.md
│   ├── MAINTENANCE.md
│   ├── OPERATIONS.md
│   ├── WEBR_INTEGRATION.md
│   ├── LAUNCH_PLAN.md
│   ├── LEGAL.md
│   ├── ARCHITECTURE_DIAGRAM.md
│   └── ONBOARDING.md
├── next.config.mjs
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── ...
```
---

## 6. Roles y Responsabilidades

|Rol|Responsabilidades|Perfil Requerido|
|---|---|---|
|**Product Owner**|Definir la visión del producto, priorizar el backlog, gestionar stakeholders y el lanzamiento.|Experiencia en gestión de productos educativos o de código abierto.|
|**Scrum Master**|Facilitar las ceremonias ágiles, eliminar impedimentos, asegurar que el equipo siga la metodología.|Experiencia en Scrum/Agile.|
|**Desarrollador Frontend**|Implementar componentes de UI, integrar MDX, gestionar el estado de la aplicación.|Experiencia en React, Next.js, TypeScript, Tailwind CSS.|
|**Desarrollador Backend (scripts)**|Desarrollar y mantener los scripts de generación y traducción de contenido.|Experiencia en Node.js, TypeScript, manejo de PDF y APIs de traducción.|
|**Experto en R/Estadística**|Validar ejemplos de código R, adaptar modelos a `brms` o alternativas, garantizar precisión estadística.|Conocimiento avanzado de R y estadística bayesiana.|
|**Diseñador UX/UI**|Definir la experiencia de usuario, prototipar, garantizar accesibilidad y consistencia visual.|Experiencia en diseño UX/UI, herramientas como Figma, conocimiento de WCAG.|
|**QA Engineer**|Diseñar y ejecutar pruebas (unitarias, integración, E2E, rendimiento, accesibilidad).|Experiencia en testing automatizado (Jest, Playwright, Lighthouse).|
|**DevOps** (si aplica)|Configurar y mantener la infraestructura (Vercel, CI/CD, monitoreo).|Experiencia en cloud, despliegues continuos y monitorización.|
|**Community Manager** (opcional)|Gestionar comunicación externa, redes sociales, listas de correo.|Habilidades de comunicación y marketing.|
|**Docs Writer**|Mantener la documentación del proyecto (README, guías, etc.).|Redacción técnica, atención al detalle.|

---

## 7. Flujo de Trabajo en GitHub

### 7.1. Ramas

|Rama|Propósito|
|---|---|
|`main`|Código en producción (última versión estable).|
|`develop`|Integración continua (próxima versión).|
|`feature/*`|Nuevas funcionalidades (ej. `feature/code-runner`).|
|`fix/*`|Corrección de bugs (ej. `fix/webR-timeout`).|
|`release/vX.Y.Z`|Preparación de lanzamiento.|
|`hotfix/vX.Y.Z`|Correcciones urgentes en producción.|

### 7.2. Commits

- Usar **Conventional Commits**: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`.
    
- Ejemplo: `feat: add language toggle component`.
    

### 7.3. Pull Requests

1. Crear rama desde `develop` (o `main` para hotfixes).
    
2. Desarrollar y hacer commits.
    
3. Crear PR hacia `develop` (o `main`).
    
4. Pasar la revisión de código (al menos un revisor).
    
5. Pasar los checks de CI (lint, tests, build).
    
6. Fusionar.
    

### 7.4. Issues

- Usar plantillas para bugs y solicitudes de funcionalidad.
    
- Etiquetar con `bug`, `enhancement`, `good-first-issue`, `help-wanted`, etc.
    
- Asignar a un responsable.
    

---

## 8. Estándares de Código

### 8.1. TypeScript

- Usar `strict: true` en `tsconfig.json`.
    
- Evitar `any`; usar tipos explícitos.
    
- Documentar funciones con JSDoc cuando sea necesario.
    

### 8.2. React / Next.js

- Preferir **Server Components** cuando sea posible.
    
- Usar `'use client'` solo para componentes que necesiten interactividad o hooks de cliente.
    
- Usar `next/link` para navegación.
    
- Optimizar imágenes con `next/image`.
    

### 8.3. Estilos

- Usar **Tailwind CSS** con clases utilitarias.
    
- Para estilos complejos, usar clases personalizadas en `globals.css`.
    
- Mantener consistencia con los tokens de diseño definidos en `uxui.md`.
    

### 8.4. MDX

- Frontmatter obligatorio en cada archivo `.mdx`:
    

```yaml

---
title: "2.1. The garden of forking data"
chapter: 2
section: 1
slug: "chapter-2/2-1"
prev: "chapter-2/2-0"
next: "chapter-2/2-2"
---
```
- Usar componentes MDX personalizados: `<CodeRunner>`, `<Math>`, `<Rethinking>`, `<Overthinking>`.
    

### 8.5. Pruebas

- Escribir pruebas unitarias para componentes y utilidades.
    
- Escribir pruebas de integración para flujos críticos.
    
- Ejecutar pruebas localmente antes de hacer commit: `npm test`.
    

---

## 9. Plan de Formación

### 9.1. Semana 1: Contexto y Configuración

|Actividad|Duración|Responsable|
|---|---|---|
|Revisión de la documentación del proyecto (`CONTEXT_PROJECT.md`, `ARCHITECTURE_DIAGRAM.md`)|2h|Autoaprendizaje|
|Configuración del entorno de desarrollo|2h|Autoaprendizaje|
|Introducción a Next.js y MDX (si es necesario)|4h|Autoaprendizaje o mentoría|
|Asignación de roles y primeras tareas|1h|Scrum Master / Product Owner|

**Recursos**:

- [Next.js Documentation](https://nextjs.org/docs)
    
- [MDX Documentation](https://mdxjs.com/)
    
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
    

### 9.2. Semana 2: Componentes y Estructura

|Actividad|Duración|Responsable|
|---|---|---|
|Estudio del componente `CodeRunner` y `useWebR`|3h|Autoaprendizaje + mentoría|
|Práctica: modificar un componente existente|3h|Autoaprendizaje|
|Revisión de los scripts de generación de contenido|2h|Autoaprendizaje|
|Primera contribución (bugfix o pequeña mejora)|4h|Desarrollador Frontend/Backend|

**Recursos**:

- Código fuente de `components/CodeRunner/`
    
- `scripts/generate-content.ts`
    

### 9.3. Semana 3: WebR y Estadística

|Actividad|Duración|Responsable|
|---|---|---|
|Estudio de la integración de WebR (`WEBR_INTEGRATION.md`)|2h|Autoaprendizaje|
|Prueba de ejecución de código R en el entorno local|2h|Autoaprendizaje|
|Revisión de ejemplos de código R y adaptación a `brms`|4h|Experto en R / Desarrollador|
|Colaboración en la validación de ejemplos|4h|Experto en R + Desarrollador Frontend|

**Recursos**:

- `banco_ejemplos.md`
    
- `WEBR_INTEGRATION.md`
    

### 9.4. Semana 4: Pruebas y Calidad

|Actividad|Duración|Responsable|
|---|---|---|
|Estudio del plan de pruebas (`QA_PLAN.md`)|2h|Autoaprendizaje|
|Ejecución de pruebas unitarias y E2E localmente|2h|Autoaprendizaje|
|Familiarización con Playwright y Lighthouse|3h|Autoaprendizaje|
|Escritura de una nueva prueba (bajo supervisión)|3h|QA Engineer / Desarrollador|

**Recursos**:

- `QA_PLAN.md`
    
- `e2e/` y `__tests__/`
    

---

## 10. Recursos de Aprendizaje

### 10.1. Obligatorios (para todos)

- `CONTEXT_PROJECT.md` — Visión general y stack.
    
- `ARCHITECTURE_DIAGRAM.md` — Diagramas de arquitectura.
    
- `SPRINTS.md` — Plan de desarrollo.
    
- `ONBOARDING.md` (este documento).
    

### 10.2. Recomendados por Rol

**Para desarrolladores Frontend**:

- [React Docs](https://react.dev/)
    
- [Next.js App Router](https://nextjs.org/docs/app)
    
- [Tailwind CSS](https://tailwindcss.com/docs)
    

**Para desarrolladores Backend (scripts)**:

- [Node.js](https://nodejs.org/en/docs)
    
- [TypeScript](https://www.typescriptlang.org/docs/)
    

**Para expertos en R**:

- [R for Data Science](https://r4ds.had.co.nz/)
    
- [brms Documentation](https://paul-buerkner.github.io/brms/)
    
- [WebR Documentation](https://docs.r-wasm.org/)
    

**Para QA**:

- [Jest](https://jestjs.io/docs/getting-started)
    
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
    
- [Playwright](https://playwright.dev/docs/intro)
    

**Para Diseñadores UX/UI**:

- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
    
- [Figma](https://www.figma.com/) (para prototipos)
    

---

## 11. Checklist de Onboarding

- Revisar la documentación del proyecto (`CONTEXT_PROJECT.md`, `ARCHITECTURE_DIAGRAM.md`).
    
- Configurar el entorno de desarrollo (Node.js, npm, clonar repositorio, instalar dependencias).
    
- Ejecutar la aplicación en modo desarrollo (`npm run dev`).
    
- Leer el plan de sprints (`SPRINTS.md`) y entender las fases del proyecto.
    
- Familiarizarse con el flujo de trabajo en GitHub (ramas, PRs, commits).
    
- Completar las actividades de la semana 1 de formación.
    
- Realizar una primera contribución (bugfix o mejora pequeña).
    
- Participar en la primera reunión de planificación del sprint.
    

---

## 12. Contacto y Mentoría

|Área|Persona de contacto|Canal|
|---|---|---|
|Producto y visión|Product Owner|Slack / Correo|
|Desarrollo frontend|Desarrollador Frontend líder|Slack / GitHub|
|Desarrollo scripts|Desarrollador Backend líder|Slack / GitHub|
|R / Estadística|Experto en R|Slack / Correo|
|Calidad y pruebas|QA Engineer|Slack / GitHub|
|Diseño|Diseñador UX/UI|Slack / Correo|

---

## 13. Documentos Relacionados

- `CONTEXT_PROJECT.md`: Visión general y stack.
    
- `SPRINTS.md`: Plan de desarrollo.
    
- `QA_PLAN.md`: Plan de pruebas.
    
- `ARCHITECTURE_DIAGRAM.md`: Diagramas de arquitectura.