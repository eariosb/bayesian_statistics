# Plan de Implementación del Contenido Interactivo para _Statistical Rethinking_

Este documento detalla la estructura de contenido, componentes y flujo de trabajo para construir la webapp interactiva basada en el libro _Statistical Rethinking_ de Richard McElreath, utilizando Next.js, MDX y WebR. Está diseñado para ser un plan ejecutable que guíe la implementación del contenido y la interactividad.

---

## 1. Estructura de Contenido (Capítulos y Secciones)

La estructura se deriva del índice del libro (páginas 3‑5 del PDF). Cada capítulo se divide en secciones (numeradas). Los archivos MDX se organizarán en carpetas por capítulo y sección para facilitar la navegación y la generación de índices.

### 1.1. Jerarquía de Carpetas


```text

app/
  (content)/
    chapter-1/
      page.mdx                     # Capítulo 1 (si se quiere todo en una página)
      section-1-1.mdx              # 1.1. Statistical models
      section-1-2.mdx              # 1.2. Statistical rethinking
      section-1-3.mdx              # 1.3. Three tools for golem engineering
      section-1-4.mdx              # 1.4. Summary
    chapter-2/
      section-2-1.mdx              # 2.1. The garden of forking data
      section-2-2.mdx              # 2.2. Building a model
      ...
    chapter-3/
      ...
    ...
```
**Alternativa**: Cada capítulo puede ser un solo archivo `page.mdx` con secciones internas (usando `##`). Sin embargo, dividir en secciones facilita la carga perezosa, la navegación y el seguimiento del progreso. Se recomienda la división por secciones para una experiencia más granular.

### 1.2. Lista de Capítulos y Secciones Principales

A continuación se listan los capítulos y secciones extraídos del índice. Esta lista se usará para generar el índice de navegación y los archivos MDX.

|Capítulo|Título|Secciones|
|---|---|---|
|1|The Golem of Prague|1.1 Statistical golems, 1.2 Statistical rethinking, 1.3 Three tools for golem engineering, 1.4 Summary|
|2|Small Worlds and Large Worlds|2.1 The garden of forking data, 2.2 Building a model, 2.3 Components of the model, 2.4 Making the model go, 2.5 Summary, 2.6 Practice|
|3|Sampling the Imaginary|3.1 Sampling from a grid‑approximate posterior, 3.2 Sampling to summarize, 3.3 Sampling to simulate prediction, 3.4 Summary, 3.5 Practice|
|4|Linear Models|4.1 Why normal distributions are normal, 4.2 A language for describing models, 4.3 A Gaussian model of height, 4.4 Adding a predictor, 4.5 Polynomial regression, 4.6 Summary, 4.7 Practice|
|5|Multivariate Linear Models|5.1 Spurious association, 5.2 Masked relationship, 5.3 When adding variables hurts, 5.4 Categorical variables, 5.5 Ordinary least squares and lm, 5.6 Summary, 5.7 Practice|
|6|Overfitting, Regularization, and Information Criteria|6.1 The problem with parameters, 6.2 Information theory and model performance, 6.3 Regularization, 6.4 Information criteria, 6.5 Using information criteria, 6.6 Summary, 6.7 Practice|
|7|Interactions|7.1 Building an interaction, 7.2 Symmetry of the linear interaction, 7.3 Continuous interactions, 7.4 Interactions in design formulas, 7.5 Summary, 7.6 Practice|
|8|Markov Chain Monte Carlo|8.1 Good King Markov and His island kingdom, 8.2 Markov chain Monte Carlo, 8.3 Easy HMC: map2stan, 8.4 Care and feeding of your Markov chain, 8.5 Summary, 8.6 Practice|
|9|Big Entropy and the Generalized Linear Model|9.1 Maximum entropy, 9.2 Generalized linear models, 9.3 Maximum entropy priors, 9.4 Summary|
|10|Counting and Classification|10.1 Binomial regression, 10.2 Poisson regression, 10.3 Other count regressions, 10.4 Summary, 10.5 Practice|
|11|Monsters and Mixtures|11.1 Ordered categorical outcomes, 11.2 Zero‑inflated outcomes, 11.3 Over‑dispersed outcomes, 11.4 Summary, 11.5 Practice|
|12|Multilevel Models|12.1 Example: Multilevel tadpoles, 12.2 Varying effects and the underfitting/overfitting trade‑off, 12.3 More than one type of cluster, 12.4 Multilevel posterior predictions, 12.5 Summary, 12.6 Practice|
|13|Adventures in Covariance|13.1 Varying slopes by construction, 13.2 Example: Admission decisions and gender, 13.3 Example: Cross‑classified chimpanzees with varying slopes, 13.4 Continuous categories and the Gaussian process, 13.5 Summary, 13.6 Practice|
|14|Missing Data and Other Opportunities|14.1 Measurement error, 14.2 Missing data, 14.3 Summary, 14.4 Practice|
|15|Horoscopes|(sin secciones)|

---

## 2. Estructura de los Archivos MDX

Cada archivo MDX contendrá:

- **Frontmatter** (en formato YAML) con metadatos: `title`, `chapter`, `section`, `slug`, `prev`, `next` (para navegación).
    
- **Contenido**: texto en Markdown con fórmulas LaTeX y bloques de código R etiquetados.
    
- **Componentes**: `<CodeRunner>` para ejecutar código R, `<Math>` para fórmulas en bloque (si es necesario), `<Rethinking>` y `<Overthinking>` para cajas especiales.
    

Es importante recorddar el codigo de R sera ejecutable en el navegador debe planificarse porfesionalmente como presentar los resultados de las salidas del codigo en el mismo navegador y que sean colapsibles para una navegacion mas facil para el usuario, asimismo todos los bloques de codigo ejecutable son colapsibles/expandibles y estan colapsados por ddefault para mejorar la legibilidad
### Ejemplo de archivo MDX (`chapter-2/section-2-1.mdx`)

```mdx

---
title: "2.1. The garden of forking data"
chapter: 2
section: 1
slug: "chapter-2/2-1"
prev: "chapter-2/2-0"   # o null si es el primero
next: "chapter-2/2-2"
---
# 2.1. The garden of forking data
Nuestro objetivo en esta sección será construir la inferencia bayesiana desde sus humildes comienzos…
<Math block>
P(\theta|D) = \frac{P(D|\theta)P(\theta)}{P(D)}
</Math>
Consideremos el siguiente ejemplo de juguete…
<CodeRunner code={`ways <- c(0,3,8,9,0)
ways/sum(ways)`} caption="Probabilidades posteriores" />
La salida anterior muestra…
<Rethinking>
**Repensando: Justificación.** El uso de estos conteos…
</Rethinking>
<Overthinking>
**Sobrepensando: Nombres y distribuciones de probabilidad.** La "d" en dbinom…
</Overthinking>
```
### Componentes MDX personalizados:

- **`<Math>`**: Para fórmulas en bloque (opcional, ya que KaTeX puede procesar `$$...$$` directamente). Se puede usar un componente para mayor control.
    
- **`<CodeRunner>`**: Componente cliente que ejecuta código R.
    
- **`<Rethinking>` / `<Overthinking>`**: Cajas especiales con estilo distintivo.
    

---

## 3. Componente `CodeRunner` (Cliente con WebR)

### Funcionalidades

- Muestra el código R con resaltado de sintaxis (usando `shiki` o `prism-react-renderer` en el cliente, o resaltado en tiempo de build).
    
- Botón "Ejecutar" que desencadena la ejecución en WebR.
    
- Captura de:
    
    - Salida de texto (resultados de `print`, `cat`, etc.)
        
    - Gráficos (mediante `png()` y conversión a base64).
        
    - Mensajes de error.
        
- Indicador de carga mientras se ejecuta.
    
- Gestión del ciclo de vida de WebR (inicialización perezosa, instalación de paquetes).
    

### Implementación Esquemática

```tsx

'use client';
import { useState, useRef } from 'react';
import { WebR } from 'webr';
let webrInstance: WebR | null = null;
let initPromise: Promise<void> | null = null;
export default function CodeRunner({ code, caption }: { code: string; caption?: string }) {
  const [output, setOutput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const runCode = async () => {
    setLoading(true);
    setOutput('');
    setImage(null);
    setError(null);
    try {
      // Inicializar WebR (solo una vez)
      if (!webrInstance) {
        if (!initPromise) {
          initPromise = (async () => {
            webrInstance = new WebR();
            await webrInstance.init();
            // Instalar paquetes necesarios (se cachean en IndexedDB)
            await webrInstance.evalR(`
              options(repos = c(CRAN = "https://cloud.r-project.org"))
              if (!require(rethinking)) install.packages("rethinking")
              if (!require(ellipse)) install.packages("ellipse")
            `);
          })();
        }
        await initPromise;
      }
      // Ejecutar código y capturar salida y gráficos
      const result = await webrInstance.evalR(`
        capture.output({
          tmp_png <- tempfile(fileext = ".png")
          png(tmp_png, width = 600, height = 400)
          ${code}
          dev.off()
          if (file.exists(tmp_png)) {
            library(base64enc)
            base64encode(tmp_png)
          } else {
            ""
          }
        })
      `);
      // result es un array: [salida_texto, imagen_base64]
      const outputText = result[0]?.join('\n') || '';
      const base64Image = result[1] || '';
      setOutput(outputText);
      if (base64Image) {
        setImage(`data:image/png;base64,${base64Image}`);
      }
    } catch (err: any) {
      setError(err.message || 'Error al ejecutar el código');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="my-6 border rounded-lg shadow-sm overflow-hidden">
      <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 text-sm font-mono flex justify-between items-center">
        <span>{caption || 'Código R'}</span>
        <button
          onClick={runCode}
          disabled={loading}
          className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 text-xs"
        >
          {loading ? '⏳ Ejecutando…' : '▶ Ejecutar'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm bg-gray-50 dark:bg-gray-900">
        <code>{code}</code>
      </pre>
      {error && (
        <div className="p-4 bg-red-50 text-red-800 border-t">
          <strong>Error:</strong> {error}
        </div>
      )}
      {output && (
        <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t overflow-auto max-h-60">
          <pre className="whitespace-pre-wrap text-sm">{output}</pre>
        </div>
      )}
      {image && (
        <div className="p-4 border-t bg-white dark:bg-gray-900 flex justify-center">
          <img src={image} alt="Gráfico generado" className="max-w-full h-auto" />
        </div>
      )}
    </div>
  );
}
```
### Consideraciones

- **Instalación de paquetes**: `rethinking` depende de `rstan` y otras librerías; WebR ya incluye muchos paquetes base, pero `rethinking` debe compilarse. En WebR, la instalación de paquetes puede fallar si requieren compilación nativa. Una alternativa es usar una imagen de WebR preconstruida con los paquetes necesarios, o bien incluir el código de `rethinking` directamente en el entorno. Para simplificar, se puede usar `install.packages` con el repositorio adecuado y esperar que funcione (depende de la versión de WebR). Si falla, se podría proporcionar una versión ligera de las funciones necesarias (por ejemplo, `map`, `precis`, etc.) implementadas en R puro, o usar `brms` u otros paquetes que funcionen mejor en WebAssembly. Esto requiere investigación adicional.
    
- **Gráficos**: La captura de gráficos con `png()` funciona en WebR siempre que se tenga el dispositivo `png` disponible (sí, está incluido).
    
- **Rendimiento**: Las ejecuciones largas pueden bloquear el hilo principal; se podría usar un Web Worker, pero WebR aún no lo soporta oficialmente. Se recomienda añadir un timeout.
    

---

## 4. Generación Automática de MDX desde el Texto del Libro

El texto del libro está en un PDF. Para extraer el contenido y convertirlo a MDX se necesita un script de procesamiento. Dado que el PDF contiene marcas de página y formato complejo, se recomienda:

1. **Extraer texto plano** del PDF (usando `pdf-parse` en Node, o `pdftotext`).
    
2. **Identificar capítulos y secciones** mediante expresiones regulares (basadas en el índice).
    
3. **Detectar bloques de código R**: suelen estar precedidos por `R code` o en recuadros sombreados.
    
4. **Convertir fórmulas** a sintaxis LaTeX (las que están entre `\(...\)` o `\[...\]`).
    
5. **Generar archivos MDX** con el frontmatter adecuado y los componentes `<CodeRunner>` para los bloques de código.
    

**Ejemplo de script (Node.js)**:

```javascript

const fs = require('fs');
const path = require('path');
const rawText = fs.readFileSync('book.txt', 'utf8');
// Dividir por capítulos usando el patrón "Chapter X."
const chapterRegex = /Chapter (\d+)\. (.*?)\n/g;
let chapters = [];
let match;
let lastIndex = 0;
while ((match = chapterRegex.exec(rawText)) !== null) {
  const start = match.index;
  if (lastIndex > 0) {
    const content = rawText.slice(lastIndex, start).trim();
    chapters[chapters.length - 1].content = content;
  }
  chapters.push({
    number: parseInt(match[1]),
    title: match[2],
    start: start + match[0].length,
    content: ''
  });
  lastIndex = start + match[0].length;
}
// Último capítulo
chapters[chapters.length - 1].content = rawText.slice(lastIndex).trim();
// Procesar cada capítulo para extraer secciones (ej. 1.1, 1.2, ...)
chapters.forEach(ch => {
  const sections = ch.content.split(/(\d+\.\d+\.\s+.*?)\n/).filter(Boolean);
  // ... construir archivos MDX para cada sección
});
```
Este script es un punto de partida. Requiere ajustes finos para manejar correctamente el texto, las notas al pie, y los bloques de código.

---

## 5. Navegación y UX

### 5.1. Barra Lateral (Índice)

- Se genera a partir de un archivo JSON (`lib/chapters.json`) que contiene la lista de capítulos y secciones.
    
- Cada elemento es un enlace a la ruta correspondiente (ej. `/chapter-2/2-1`).
    
- Se resalta la sección activa.
    
- Colapsable en móvil (drawer).
    

### 5.2. Breadcrumbs

- Muestra la jerarquía: `Inicio / Capítulo X / Sección X.Y`.
    
- Se implementa con `usePathname` y los metadatos del frontmatter.
    

### 5.3. Botones de Anterior/Siguiente

- Al final de cada sección, enlaces a la sección anterior y siguiente (usando los metadatos `prev` y `next` del frontmatter).
    

### 5.4. Barra de Progreso de Lectura

- Opcional: un indicador sutil en la parte superior que muestra el porcentaje de scroll.
    

---

## 6. Estilos y Tema

- **Tipografía**: Serif para texto (Georgia, Times New Roman) y monoespaciada para código.
    
- **Colores**: Fondo claro (`#FAFAF9`), texto oscuro (`#1C1917`), acento en ámbar (`#D97706`). Modo oscuro con inversión controlada.
    
- **Espaciado**: Sistema de 8px.
    
- **Componentes**: `shade` para resaltar, `Rethinking` y `Overthinking` con borde izquierdo de color y fondo sutil.
    

---

## 7. Consideraciones Técnicas

### 7.1. Carga de WebR

- WebR se carga perezosamente (cuando el usuario hace clic en "Ejecutar" por primera vez).
    
- El WASM de WebR se sirve desde CDN o se puede incluir en el bundle (recomendado CDN para caché).
    
- Los paquetes instalados se guardan en IndexedDB, por lo que solo se instalan una vez.
    

### 7.2. Manejo de Errores

- Si la ejecución falla, mostrar un mensaje claro y opciones para reintentar.
    
- Si un paquete no está disponible, sugerir alternativas.
    

### 7.3. SEO y Metadatos

- Cada página MDX tendrá su propio título y descripción extraídos del frontmatter.
    
- Usar `next/head` para establecer metadatos.
    

---

## 8. Próximos Pasos

1. **Configurar el proyecto Next.js** con soporte MDX y Tailwind.
    
2. **Implementar el componente `CodeRunner`** y probar con ejemplos simples de R (sin paquetes externos).
    
3. **Extraer el texto del libro** y desarrollar el script de generación de MDX (al menos para los primeros capítulos).
    
4. **Construir la navegación** y el layout.
    
5. **Probar la ejecución de código** con el paquete `rethinking` (puede requerir ajustes en la instalación).
    
6. **Pulir la UI** y hacerla responsiva.
    
7. **Desplegar** en Vercel o Netlify.
    

---

## 9. Recursos Adicionales

- **R en WebAssembly**: [WebR](https://docs.r-wasm.org/)
    
- **Paquete rethinking**: [GitHub](https://github.com/rmcelreath/rethinking)
    
- **Ejemplos de Next.js + MDX**: [Documentación oficial](https://nextjs.org/docs/app/building-your-application/configuring/mdx)
    
- **KaTeX**: [Sitio oficial](https://katex.org/)
    

---

Este plan proporciona una guía exhaustiva para transformar el libro en una experiencia interactiva. La implementación requiere un esfuerzo significativo en la extracción del contenido y la integración de WebR, pero el resultado será una herramienta educativa de primer nivel.