## Herramientas de Desarrollo (Development Toolchain)

### 1.1. Gestión de Código y Calidad (Code Quality)

|Herramienta|Propósito|Configuración Clave|
|---|---|---|
|**TypeScript**|Tipado estático, reduce errores en tiempo de ejecución|`strict: true` en `tsconfig.json`|
|**ESLint**|Análisis estático, detecta problemas de código|Configuración con `@next/eslint-plugin-next` y reglas de accesibilidad|
|**Prettier**|Formateo automático, elimina discusiones de estilo|Configuración compartida en `.prettierrc`[](https://github.com/Stelios-Ervis-Priftis/random-quote-machine-next/issues/16)|
|**Husky**|Git hooks para automatizar verificaciones pre-commit|Hook `pre-commit` que ejecuta `lint-staged`|
|**lint-staged**|Ejecuta linters solo sobre archivos staged|Configuración en `.lintstagedrc.js`[](https://github.com/Stelios-Ervis-Priftis/random-quote-machine-next/issues/16)|
|**Commitlint**|Enforce Conventional Commits|`@commitlint/config-conventional`[](https://github.com/Stelios-Ervis-Priftis/random-quote-machine-next/issues/16)|

**Flujo de trabajo**:

1. El desarrollador hace `git commit`
    
2. Husky dispara `lint-staged`
    
3. `lint-staged` ejecuta ESLint con auto-fix y Prettier sobre archivos staged[](https://github.com/Stelios-Ervis-Priftis/random-quote-machine-next/issues/16)
    
4. Si hay errores, el commit se bloquea hasta corregirlos
    
5. Commitlint verifica el formato del mensaje de commit
    

### 1.2. Testing (Pruebas)

|Herramienta|Propósito|Configuración|
|---|---|---|
|**Jest** + `next/jest`|Framework de pruebas unitarias|Configuración oficial de Next.js|
|**React Testing Library**|Pruebas de componentes React|Renderizado y eventos de usuario|
|**Playwright**|Pruebas E2E (opcional)|Para flujos críticos como ejecución de código|
|**@testing-library/jest-dom**|Matchers adicionales para DOM|Para aserciones semánticas|

**Estrategia de testing**:

- **Unitarias**: Utilidades (`parse-r-code`, `webr-utils`)
    
- **Componentes**: `CodeRunner`, `Navigation` (con mocks de WebR)
    
- **Integración**: Flujo de generación de MDX
    
- **E2E**: Navegación y ejecución de código en navegador real
    

### 1.3. Generación de Contenido (Build-time)

|Herramienta|Propósito|
|---|---|
|**Node.js + TypeScript**|Scripts de transformación de texto a MDX|
|**gray-matter**|Parseo de frontmatter en MDX|
|**remark / rehype**|Procesamiento de Markdown y MDX|
|**shiki**|Resaltado de sintaxis en tiempo de build|

**Scripts clave**:

- `scripts/generate-content.ts`: Transforma el texto extraído del libro en archivos MDX
    
- `scripts/extract-chapters.ts`: Identifica capítulos, secciones y bloques de código R
    
- `scripts/parse-r-code.ts`: Convierte bloques de código R en componentes `CodeRunner`
    

---

## 2. Microagentes y Asistentes de IA

### 2.1. Asistentes de Codificación (Coding Assistants)

|Herramienta|Propósito|Mejor para|
|---|---|---|
|**GitHub Copilot**|Autocompletado y sugerencias en contexto|Tareas repetitivas, boilerplate|
|**Claude Code**|Asistente con contexto de todo el repositorio|Refactorización, debugging, explicaciones|
|**Cursor**|Editor con IA integrada|Desarrollo fluido, generación de código|
|**Cody (Sourcegraph)**|Búsqueda y entendimiento de código|Navegación en bases de código grandes|

### 2.2. Agentes Especializados (Sub-agents)

Basado en el enfoque de agentes multi-especialistas, puedes configurar prompts específicos para:

|Agente|Responsabilidad|Prompt de sistema|
|---|---|---|
|**Planner**|Descomponer tareas complejas|"Eres un arquitecto de software. Divide esta tarea en subtareas..."|
|**Code Editor**|Generar y refactorizar código|"Eres un experto en TypeScript y React. Genera código limpio y tipado..."|
|**Debugger**|Identificar y corregir errores|"Eres un especialista en debugging. Analiza este error y sugiere soluciones..."|
|**Reviewer**|Revisar código y sugerir mejoras|"Eres un revisor de código. Evalúa calidad, rendimiento y seguridad..."|
|**Docs Writer**|Generar documentación|"Eres un escritor técnico. Documenta este componente..."|

### 2.3. Integración en el Flujo de Desarrollo

bash

# Ejemplo: Usar Claude Code para revisar un PR
claude-code review --pr 42
# Ejemplo: Generar tests para un componente
claude-code generate-tests --component CodeRunner
# Ejemplo: Refactorizar una función
claude-code refactor --file lib/webr/run.ts --pattern "extraer lógica de gráficos"

---

## 3. Referencias de GitHub (Repositorios Inspiracionales)

### 3.1. Integración WebR + Next.js

|Repositorio|Descripción|Lección Aprendida|
|---|---|---|
|**[joe-chelladurai/webr-nextjs-example](https://github.com/joe-chelladurai/webr-nextjs-example)**[](https://github.com/joe-chelladurai/webr-nextjs-example)|WebR en Server Components|Configurar `baseUrl` para WebAssembly; usar `force-dynamic` para evitar caché[](https://github.com/joe-chelladurai/webr-nextjs-example)|
|**[WillemSleegers/webr-nextjs-example](https://github.com/WillemSleegers/webr-nextjs-example)**[](https://github.com/WillemSleegers/webr-nextjs-example)|WebR en Next.js básico|Estructura de proyecto con TypeScript y Tailwind|
|**[r-wasm/webr](https://github.com/r-wasm/webr)**|Repositorio oficial de WebR|Documentación de API y ejemplos de uso|

### 3.2. Documentación Técnica Interactiva

|Repositorio|Descripción|Lección Aprendida|
|---|---|---|
|**[dqdevs/NextBook](https://github.com/dqdevs/NextBook)**[](https://github.com/dqdevs/NextBook)|Libros técnicos con MDX|UI limpia, modo oscuro, TOC con scrollspy[](https://github.com/dqdevs/NextBook)|
|**[scribe-docs](https://www.npmjs.com/package/scribe-docs)**|Documentación con Next.js App Router|Alternativa open-source a Mintlify|
|**[chonginator/project-blog](https://github.com/chonginator/project-blog)**|Blog interactivo con MDX|Uso de `next-mdx-remote` para carga dinámica|

### 3.3. Desarrollo y Calidad de Código

|Repositorio / Recurso|Descripción|Lección Aprendida|
|---|---|---|
|**[kwuic/eslint-config](https://www.npmjs.com/package/@kwuic/eslint-config)**|Configuración ESLint + Prettier para Next.js|Reglas modulares para calidad, seguridad y accesibilidad|
|**[abruno-dev-config](https://www.npmjs.com/package/abruno-dev-config)**|Configuración moderna para TypeScript|TypeScript con `strict` y reglas de React|
|**[Stelios-Ervis-Priftis/random-quote-machine-next#16](https://github.com/Stelios-Ervis-Priftis/random-quote-machine-next/issues/16)**[](https://github.com/Stelios-Ervis-Priftis/random-quote-machine-next/issues/16)|Setup de Husky + lint-staged + Commitlint|Flujo completo de calidad de código pre-commit|

---

## 4. Herramientas Específicas para WebR

### 4.1. Optimización de WebR

|Herramienta / Técnica|Propósito|
|---|---|
|**Lazy Loading**|Cargar WebR solo cuando el usuario ejecuta código|
|**Precarga**|Precargar WASM en hover del botón "Ejecutar"|
|**Persistencia**|Usar `persist: true` en WebR para cachear paquetes en IndexedDB|
|**Timeouts**|Limitar tiempo de ejecución para evitar bloqueos|
|**Web Workers**|Ejecutar R en worker para no bloquear UI (experimental)|

### 4.2. Captura de Gráficos

typescript

// En el componente CodeRunner
const result = await webrInstance.evalR(`
  capture.output({
    tmp <- tempfile(fileext = ".png")
    png(tmp, width = 600, height = 400)
    ${code}
    dev.off()
    base64enc::base64encode(tmp)
  })
`)
// result[0] = output de texto
// result[1] = imagen en base64

### 4.3. Manejo de Paquetes

typescript

// Instalación de paquetes necesarios (una sola vez)
await webrInstance.evalR(`
  options(repos = c(CRAN = "https://cloud.r-project.org"))
  if (!require(rethinking)) install.packages("rethinking")
  if (!require(ellipse)) install.packages("ellipse")
`)

---

## 5. Flujo de Trabajo Recomendado (Sprint Cycle)

text

┌─────────────────────────────────────────────────────────────────┐
│ 1. Planificación del Sprint                                     │
│    - Planner Agent descompone tareas                           │
│    - Se crean issues en GitHub                                 │
├─────────────────────────────────────────────────────────────────┤
│ 2. Desarrollo                                                   │
│    - Code Editor Agent asiste en la escritura de código        │
│    - ESLint + Prettier corrigen formato en cada guardado       │
│    - TypeScript valida tipos en tiempo real                    │
├─────────────────────────────────────────────────────────────────┤
│ 3. Commit                                                       │
│    - Husky ejecuta lint-staged                                 │
│    - ESLint + Prettier sobre archivos staged                   │
│    - Commitlint valida mensaje de commit                       │
├─────────────────────────────────────────────────────────────────┤
│ 4. Pull Request                                                 │
│    - Reviewer Agent revisa el código                           │
│    - CI ejecuta tests (Jest + React Testing Library)           │
│    - Se genera preview en Vercel                               │
├─────────────────────────────────────────────────────────────────┤
│ 5. Merge                                                        │
│    - Se actualiza la rama principal                            │
│    - Se despliega automáticamente a producción                 │
└─────────────────────────────────────────────────────────────────┘

---

## 6. Resumen de Dependencias (package.json)

json

{
  "devDependencies": {
    "typescript": "^5.x",
    "@types/node": "^20.x",
    "@types/react": "^18.x",
    
    "eslint": "^8.x",
    "@next/eslint-plugin-next": "^14.x",
    "eslint-config-prettier": "^9.x",
    "prettier": "^3.x",
    
    "husky": "^8.x",
    "lint-staged": "^15.x",
    "@commitlint/cli": "^18.x",
    "@commitlint/config-conventional": "^18.x",
    
    "jest": "^29.x",
    "@testing-library/react": "^14.x",
    "@testing-library/jest-dom": "^6.x",
    "jest-environment-jsdom": "^29.x",
    
    "playwright": "^1.x",
    
    "gray-matter": "^4.x",
    "shiki": "^0.x"
  },
  "dependencies": {
    "next": "^14.x",
    "react": "^18.x",
    "react-dom": "^18.x",
    "@next/mdx": "^14.x",
    "@mdx-js/loader": "^3.x",
    "@mdx-js/react": "^3.x",
    "remark-math": "^6.x",
    "rehype-katex": "^7.x",
    "katex": "^0.x",
    "webr": "^0.x",
    "tailwindcss": "^3.x"
  }
}