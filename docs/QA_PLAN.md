QA_PLAN.md — Plan de Pruebas para "Statistical Rethinking Interactive"
---
## 1. Introducción
Este documento define la estrategia, los alcances, las herramientas y los criterios de aceptación para las pruebas de calidad (QA) del proyecto **Statistical Rethinking Interactive**. El objetivo es garantizar que la aplicación sea **funcional, accesible, eficiente y fiable** en todos los entornos soportados, cumpliendo con los estándares académicos y técnicos establecidos.
El plan está alineado con la arquitectura definida en `CONTEXT_PROJECT.md`, el diseño UX/UI, el stack tecnológico y el plan de sprints.
---
## 2. Estrategia General de Pruebas
| **Nivel** | **Alcance** | **Frecuencia** | **Responsable** |
|-----------|-------------|----------------|-----------------|
| **Unitarias** | Componentes, hooks, utilidades, scripts de generación | Cada commit / PR | Desarrollador Frontend |
| **Integración** | Flujos entre componentes, generación de MDX, WebR | Cada PR / nightly | QA Engineer |
| **E2E** | Flujos de usuario completos (navegación, ejecución de código, cambio de idioma) | Cada release / manual | QA Engineer |
| **Accesibilidad** | Cumplimiento WCAG 2.1 AA en todas las páginas | Cada sprint / manual | Diseñador UX/UI + QA |
| **Rendimiento** | Tiempos de carga, Core Web Vitals, ejecución de WebR | Cada release / manual | Desarrollador Backend (scripts) + QA |
Las pruebas se ejecutarán en **entornos aislados** (staging) y en **producción** (monitorización continua).
---
## 3. Pruebas Unitarias
**Herramientas**: Jest + React Testing Library (para componentes React) y Jest (para utilidades Node.js).
**Cobertura mínima**: 80% de cobertura de código (líneas, funciones, ramas) para módulos críticos.
### 3.1. Componentes de UI
| Componente | Casos a probar | Ejemplo de aserción |
|------------|----------------|----------------------|
| `Navigation` | Renderizado, resaltado de ruta activa, colapso en móvil | `expect(screen.getByText('Chapter 1')).toBeInTheDocument()` |
| `CodeRunner` | Renderizado inicial, botón de ejecución, estados de carga/error, salida de texto, visualización de gráficos | `fireEvent.click(runButton); expect(screen.getByText('Ejecutando…')).toBeInTheDocument()` |
| `MathBlock` | Renderizado de fórmulas con KaTeX | `expect(screen.getByTestId('math-block')).toContainHTML('katex')` |
| `LanguageToggle` | Cambio de idioma y persistencia de ruta | `fireEvent.click(toggle); expect(router.push).toHaveBeenCalledWith('/es/...')` |
### 3.2. Hooks y Lógica de Negocio
| Módulo | Casos a probar | Herramienta |
|--------|----------------|-------------|
| `useWebR` | Inicialización, ejecución de código, manejo de errores, caché de paquetes | Jest + mock de `webr` |
| `parse-r-code.ts` | Detección de bloques de código R, extracción de código y metadatos | Jest |
| `extract-chapters.ts` | Parseo de texto de ejemplo, identificación de capítulos/secciones | Jest |
| `process-content.ts` | Transformación de Markdown a MDX con componentes | Jest |
**Ejemplo de prueba unitaria para `parse-r-code.ts`**:
```typescript
test('extracts R code blocks correctly', () => {
  const input = 'Some text\nR code 2.1\nways <- c(0,3,8,9,0)\nways/sum(ways)\nMore text';
  const result = parseRCode(input);
  expect(result).toEqual([{
    code: 'ways <- c(0,3,8,9,0)\nways/sum(ways)',
    caption: 'R code 2.1'
  }]);
});

---
```
## 4. Pruebas de Integración

**Herramientas**: Jest + React Testing Library (con mocks de WebR y `next/router`).

### 4.1. Flujo de Generación de Contenido

- **Caso 1**: Dado un fragmento de texto del libro (ej. Capítulo 2, Sección 2.1), el script `generate-content.ts` debe producir un archivo MDX válido con:
    
    - Frontmatter correcto.
        
    - Bloques de código R convertidos a `<CodeRunner>`.
        
    - Fórmulas encerradas en `$$`.
        
    - Cajas Rethinking/Overthinking envueltas en componentes.
        
- **Caso 2**: El archivo MDX generado debe renderizarse correctamente en Next.js (usando `@next/mdx`). Se puede probar montando la página en un entorno de prueba.
    

**Ejemplo de prueba de integración**:

```typescript

test('generated MDX renders without errors', async () => {
  const { container } = render(<MyMDXPage />);
  expect(container.querySelector('h1')).toHaveTextContent('2.1. The garden of forking data');
  expect(container.querySelector('code-runner')).toBeInTheDocument();
});
```
### 4.2. Ejecución de Código R con WebR

- **Caso 1**: Ejecución de código simple (suma) y verificación de salida textual.
    
- **Caso 2**: Ejecución de código que genera un gráfico (usando `plot()` o `ggplot2`) y verificación de que se recibe una imagen en base64.
    
- **Caso 3**: Manejo de errores (código con sintaxis incorrecta) y visualización del mensaje de error.
    
- **Caso 4**: Instalación de paquetes (`rethinking`, `ellipse`) y verificación de que se cargan correctamente.
    

**Herramienta**: Se puede simular WebR con un mock que devuelva respuestas predefinidas para evitar dependencia externa en CI.

---

## 5. Pruebas End-to-End (E2E)

**Herramientas**: Playwright.

**Entorno**: Staging (simulando producción con datos de prueba).

### 5.1. Flujos Críticos

|ID|Escenario|Pasos|Verificación|
|---|---|---|---|
|E2E-01|Navegación entre capítulos|1. Ir a la página de inicio  <br>2. Hacer clic en Capítulo 1  <br>3. Hacer clic en Sección 1.1  <br>4. Volver al índice|La URL cambia correctamente; el breadcrumb muestra la ubicación; la sidebar resalta la sección activa.|
|E2E-02|Ejecución de código R|1. Ir a Sección 2.1  <br>2. Hacer clic en "Ejecutar" en el primer bloque de código  <br>3. Esperar resultado|Aparece la salida (texto o gráfico); no hay errores en consola.|
|E2E-03|Cambio de idioma|1. Estar en una sección en inglés  <br>2. Hacer clic en "Español"  <br>3. Verificar que el contenido cambia|El texto de la sección está en español; la URL incluye `/es/`; los breadcrumbs y títulos están traducidos.|
|E2E-04|Accesibilidad básica|1. Navegar con teclado (TAB) por toda la página  <br>2. Verificar que todos los elementos interactivos tienen focus visible|Todos los enlaces, botones y campos son accesibles por teclado; el orden de navegación es lógico.|
|E2E-05|Modo oscuro|1. Cambiar a modo oscuro mediante el toggle  <br>2. Verificar que los colores se invierten|Los estilos aplican correctamente (clase `dark` en el elemento `html`).|

### 5.2. Configuración de Playwright

```typescript

// playwright.config.ts
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
  ],
});
```
---

## 6. Pruebas de Accesibilidad (WCAG 2.1 AA)

**Herramientas**: axe-core (automatizado) + Lighthouse (manual). Se integrará axe-core en las pruebas E2E con Playwright.

### 6.1. Criterios de Aceptación

- **Contraste**: Relación ≥ 4.5:1 para texto normal, ≥ 3:1 para texto grande.
    
- **Navegación por teclado**: Todos los elementos interactivos (enlaces, botones, campos) son focusables y se puede navegar entre ellos con TAB.
    
- **ARIA**: Se utilizan `aria-label`, `aria-current`, `role` adecuadamente en navegación, breadcrumbs y formularios.
    
- **Estructura semántica**: Uso correcto de `<main>`, `<nav>`, `<article>`, `<section>`, `<h1>`...`<h6>`.
    
- **Motion**: `prefers-reduced-motion` respetado (animaciones suaves o desactivadas).
    
- **Targets táctiles**: Botones y enlaces tienen tamaño mínimo 44×44pt.
    

### 6.2. Pruebas Automatizadas con axe-core

```typescript

// e2e/accessibility.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('homepage should not have accessibility violations', async ({ page }) => {
  await page.goto('/');
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  expect(accessibilityScanResults.violations).toEqual([]);
});
```
**Ejecución**: Se ejecutará en todas las páginas principales (índice, capítulos, secciones) como parte de las pruebas E2E.

---

## 7. Pruebas de Rendimiento

**Herramientas**: Lighthouse (CI) y Web Vitals (campo).

### 7.1. Umbrales

|Métrica|Objetivo (escritorio)|Objetivo (móvil)|
|---|---|---|
|First Contentful Paint (FCP)|< 1.5s|< 2.5s|
|Largest Contentful Paint (LCP)|< 2.5s|< 4.0s|
|Time to Interactive (TTI)|< 3.5s|< 5.0s|
|Total Blocking Time (TBT)|< 200ms|< 300ms|
|Cumulative Layout Shift (CLS)|< 0.1|< 0.1|

### 7.2. Pruebas en CI

Se integrará Lighthouse CI en GitHub Actions para ejecutar pruebas de rendimiento en cada PR y comparar con la rama `main`.

```yaml

# .github/workflows/performance.yml
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build && npm run start & npx wait-on http://localhost:3000
      - uses: treosh/lighthouse-ci-action@v9
        with:
          urls: |
            http://localhost:3000/
            http://localhost:3000/en/chapter-2/2-1
          uploadArtifacts: true
          budgetPath: ./lighthouse-budget.json
```

**Archivo `lighthouse-budget.json`** (ejemplo):

```json

[
  {
    "path": "/*",
    "metrics": [
      { "name": "first-contentful-paint", "maxNumericValue": 1500 },
      { "name": "largest-contentful-paint", "maxNumericValue": 2500 },
      { "name": "total-blocking-time", "maxNumericValue": 200 },
      { "name": "cumulative-layout-shift", "maxNumericValue": 0.1 }
    ]
  }
]
```
### 7.3. Pruebas de Carga de WebR

- **Escenario**: Simular usuarios que ejecutan código R (10, 50, 100 concurrentes) en un entorno de staging (con mocks de WebR para evitar sobrecarga).
    
- **Métrica**: Tiempo medio de ejecución, tasa de fallos, uso de memoria en el cliente.
    

---

## 8. Herramientas y Entorno

|Herramienta|Propósito|Integración|
|---|---|---|
|**Jest** + React Testing Library|Unitarias e integración (frontend)|`npm test` en local y CI|
|**Jest** (Node)|Unitarias e integración (scripts)|`npm test:scripts`|
|**Playwright**|E2E y accesibilidad|`npm run test:e2e` en CI|
|**axe-core**|Accesibilidad automatizada|Dentro de Playwright|
|**Lighthouse CI**|Rendimiento (budget)|GitHub Actions|
|**Sentry** (opcional)|Monitoreo de errores en producción|Configuración en `next.config.js`|
|**Vercel Analytics**|Core Web Vitals (campo)|Integración con Vercel|

---

## 9. Plan de Ejecución en Sprints

|Sprint|Actividades de QA|
|---|---|
|**Sprint 0**|Configurar herramientas (Jest, Playwright, Lighthouse CI); escribir pruebas unitarias para componentes base.|
|**Sprint 1**|Pruebas unitarias e integración para scripts de generación de contenido; validación de MDX.|
|**Sprint 2**|Pruebas de integración para WebR (con mocks); pruebas E2E para ejecución de código; pruebas de accesibilidad básicas.|
|**Sprint 3**|Ampliar pruebas E2E con cambio de idioma; pruebas de rendimiento (Lighthouse).|
|**Sprint 4**|Completar cobertura; ejecutar suite completa en staging; corregir issues; documentar resultados.|

**Regresión**: Después de cada merge a `main`, se ejecutará la suite completa en CI.

---

## 10. Criterios de Aceptación Generales

- Cobertura de código ≥ 80% para módulos críticos.
    
- Cero violaciones de accesibilidad (WCAG 2.1 AA) en páginas principales.
    
- Todas las pruebas E2E pasan en los tres navegadores principales (Chrome, Firefox, Safari).
    
- Lighthouse performance score ≥ 90 en escritorio y ≥ 80 en móvil.
    
- Tiempo medio de carga de WebR < 3 segundos (en conexión 4G simulada).
    
- No hay errores críticos en producción durante las primeras 2 semanas tras el lanzamiento.
    

---

## 11. Responsables y Roles

|Rol|Responsable de QA|
|---|---|
|**QA Engineer**|Ejecutar pruebas E2E, rendimiento, accesibilidad; reportar bugs; mantener scripts.|
|**Desarrollador Frontend**|Escribir pruebas unitarias e integración para componentes.|
|**Desarrollador Backend (scripts)**|Escribir pruebas unitarias e integración para scripts de generación.|
|**Diseñador UX/UI**|Revisar accesibilidad visual y usabilidad; ayudar en pruebas con usuarios.|
|**Scrum Master**|Asegurar que las pruebas se incluyan en la definición de "Done".|

---

## 12. Entregables

- Scripts de prueba en el repositorio (`__tests__/`, `e2e/`).
    
- Reportes de cobertura (`coverage/`) generados en CI.
    
- Reportes de Lighthouse y Playwright como artefactos en GitHub Actions.
    
- Documentación de resultados y bugs en el sistema de seguimiento (GitHub Issues).
    

---

## 13. Mejora Continua

- Revisar periódicamente la efectividad de las pruebas (tasas de detección de bugs).
    
- Actualizar budget de rendimiento conforme la aplicación evoluciona.
    
- Realizar pruebas de usabilidad con usuarios reales (al menos una vez al trimestre).