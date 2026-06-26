# Estrategia para Creacion de Contenido Bilingüe (Inglés/Español)

El objetivo es generar archivos MDX a partir del libro _Statistical Rethinking_ para alimentar una webapp Next.js con un toggle de idioma (inglés/español). La solución debe ser robusta, automatizable y mantener la integridad del contenido (texto, fórmulas, bloques de código, cajas especiales).

---

## 1. Enfoque de Extracción y Estructura Bilingüe

### 1.1. Arquitectura de Archivos

Para facilitar el enrutamiento y el cambio de idioma, se utilizará la estrategia de **subrutas por idioma** (locale) en Next.js App Router:

text

app/
  [locale]/                     # locale dinámico (en, es)
    chapter-1/
      section-1-1/
        page.mdx               # Contenido en el idioma correspondiente
      section-1-2/
        page.mdx
      ...
    chapter-2/
      ...

Cada archivo `page.mdx` contendrá el texto completo de esa sección en el idioma respectivo. Los metadatos (título, capítulo, sección, slugs) serán idénticos en ambos idiomas, pero el contenido variará.

### 1.2. Proceso de Generación

1. **Extracción del contenido original** en inglés desde el PDF (o desde el texto ya extraído) → archivos MDX en `app/en/...`.
    
2. **Traducción automática** (o manual) del contenido en inglés a español → archivos MDX en `app/es/...`.
    
3. **Generación de un índice** común para ambos idiomas (lista de capítulos/secciones con slugs) para la navegación.
    

### 1.3. Toggle de Idioma

En Next.js, se puede usar el enrutador para leer `params.locale` y renderizar el contenido correspondiente. El toggle será un enlace a la misma ruta pero con el locale alternativo. Por ejemplo, en una página:

jsx

import { useRouter } from 'next/router';
const { locale } = useRouter();
// Cambiar a 'en' o 'es' según necesidad

También se puede usar un componente `Link` con el prefijo de idioma.

---

## 2. Script de Extracción desde el PDF

El script debe:

- Leer el PDF (o el archivo de texto extraído) y dividirlo en capítulos y secciones.
    
- Limpiar el texto: eliminar números de página, encabezados de página, etc.
    
- Identificar y extraer:
    
    - Títulos de sección.
        
    - Párrafos de texto.
        
    - Fórmulas matemáticas (delimitadas por `\(...\)` y `\[...\]`) → convertirlas a sintaxis LaTeX para KaTeX.
        
    - Bloques de código R (identificados por patrones como `R code X.X` o `\```{r}`) → reemplazarlos por el componente`<CodeRunner code="..."/>`.
        
    - Bloques especiales "Rethinking" y "Overthinking" (identificados por el formato) → convertirlos en componentes personalizados `<Rethinking>` y `<Overthinking>`.
        
    - Imágenes (referencias a figuras) → reemplazar con etiquetas `<Image>` de Next.js apuntando a archivos en `public/images/`.
        

### 2.1. Herramientas Recomendadas

- **Extracción de texto**: Usar `pdf-parse` (Node) o `pdftotext` (línea de comandos). Dado que el PDF parece tener texto extraíble, `pdf-parse` es suficiente.
    
- **Limpieza y parseo**: Expresiones regulares para identificar patrones de capítulo, sección, código, etc.
    
- **Conversión a MDX**: Escribir funciones que transformen el texto plano en MDX válido con frontmatter.
    

### 2.2. Estructura del Script (Node.js)

A continuación, un esqueleto del script que extrae el contenido y genera los MDX en inglés:

javascript

const fs = require('fs-extra');
const path = require('path');
const pdfParse = require('pdf-parse');
const PDF_PATH = './RM-StatRethink-Bayes.pdf';
const OUTPUT_BASE = './app';
// Patrones
const CHAPTER_PATTERN = /^Chapter (\d+)\.\s+(.*?)\s*$/m;
const SECTION_PATTERN = /^(\d+\.\d+)\.\s+(.*?)\s*$/m;
const CODE_BLOCK_PATTERN = /R code \d+\.\d+/; // también puede ser ```{r}
const RETHINKING_PATTERN = /Rethinking:\s*(.*?)(?=\n\n)/s;
const OVERTHINKING_PATTERN = /Overthinking:\s*(.*?)(?=\n\n)/s;
async function extractTextFromPDF(pdfPath) {
  const dataBuffer = await fs.readFile(pdfPath);
  const data = await pdfParse(dataBuffer);
  return data.text;
}
function parseSections(text) {
  const lines = text.split('\n');
  const sections = [];
  let currentChapter = null;
  let currentSection = null;
  let contentBuffer = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    // Saltar páginas y encabezados de página (podrían tener números)
    if (/^\d+$/.test(line) || /^\d+\s*$/.test(line)) continue; // números de página
    if (/^FIGURE \d+\.\d+/.test(line)) continue; // títulos de figuras
    // Detectar capítulo
    const chapterMatch = line.match(CHAPTER_PATTERN);
    if (chapterMatch) {
      if (currentSection) {
        sections.push({ ...currentSection, content: contentBuffer.join('\n') });
        contentBuffer = [];
      }
      currentChapter = { number: parseInt(chapterMatch[1]), title: chapterMatch[2] };
      currentSection = null;
      continue;
    }
    // Detectar sección
    const sectionMatch = line.match(SECTION_PATTERN);
    if (sectionMatch && currentChapter) {
      if (currentSection) {
        sections.push({ ...currentSection, content: contentBuffer.join('\n') });
        contentBuffer = [];
      }
      currentSection = {
        chapter: currentChapter.number,
        section: sectionMatch[1],
        title: sectionMatch[2],
        slug: `chapter-${currentChapter.number}/${sectionMatch[1].replace('.', '-')}`
      };
      continue;
    }
    // Si estamos dentro de una sección, acumular
    if (currentSection) {
      contentBuffer.push(line);
    }
  }
  if (currentSection) {
    sections.push({ ...currentSection, content: contentBuffer.join('\n') });
  }
  return sections;
}
function processContent(content) {
  // 1. Identificar bloques de código R y reemplazar con <CodeRunner code="..."/>
  // 2. Identificar fórmulas y envolver con $...$ o $$...$$
  // 3. Identificar Rethinking / Overthinking y envolver con componentes
  // 4. Convertir listas y otros elementos Markdown básicos (ya que el texto es casi Markdown)
  // Esta función es compleja; se recomienda usar expresiones regulares y reemplazos progresivos.
  return content;
}
function generateMDX(section) {
  const frontmatter = {
    title: section.title,
    chapter: section.chapter,
    section: section.section,
    slug: section.slug,
  };
  const body = processContent(section.content);
  return `---\n${JSON.stringify(frontmatter, null, 2)}\n---\n\n${body}`;
}
async function main() {
  const text = await extractTextFromPDF(PDF_PATH);
  const sections = parseSections(text);
  for (const sec of sections) {
    const localeDir = path.join(OUTPUT_BASE, 'en'); // primero en inglés
    const filePath = path.join(localeDir, sec.slug, 'page.mdx');
    await fs.ensureDir(path.dirname(filePath));
    const mdx = generateMDX(sec);
    await fs.writeFile(filePath, mdx);
    console.log(`Generated: ${filePath}`);
  }
}
main().catch(console.error);

### 2.3. Desafíos y Soluciones

|Desafío|Solución|
|---|---|
|**Números de página y encabezados sueltos**|Usar heurísticas: líneas que son solo números o que contienen "FIGURE" o "Table" se ignoran.|
|**Bloques de código R con múltiples líneas**|Buscar patrones como `R code \d+\.\d+` y extraer hasta el siguiente bloque de texto (a veces hay salida impresa). El script debe capturar todo el bloque hasta que aparezca un nuevo encabezado o una línea en blanco.|
|**Fórmulas**|Buscar patrones `\(...\)` y `\[...\]` y convertirlos a `$...$` y `$$...$$`.|
|**Cajas Rethinking/Overthinking**|Identificar por las palabras "Rethinking:" o "Overthinking:" y envolver el texto hasta el siguiente párrafo en `<Rethinking>` o `<Overthinking>`.|
|**Imágenes**|Reemplazar `<center>FIGURE ...</center>` con `![Figure](...)` o con un componente `<Image>` de Next.js.|

---

## 3. Traducción Automática al Español

Una vez generados los archivos en inglés, se puede ejecutar un segundo script que:

- Lea cada archivo MDX.
    
- Extraiga el frontmatter y el cuerpo.
    
- Traduzca el cuerpo (excepto los bloques de código y las fórmulas) usando una API (Google Translate, DeepL).
    
- Guarde el archivo traducido en la misma ruta pero dentro de `app/es/`.
    

**Ejemplo de traducción con Google Translate (usando `@google-cloud/translate`)**:

javascript

const { Translate } = require('@google-cloud/translate').v2;
const translate = new Translate();
async function translateText(text, target = 'es') {
  const [translation] = await translate.translate(text, target);
  return translation;
}

**Consideraciones**:

- Las traducciones automáticas pueden tener errores; se recomienda una revisión humana posterior.
    
- Mantener sin traducir los bloques de código y las ecuaciones (se pueden identificar por patrones).
    
- Conservar los nombres de variables y funciones en R sin traducir.
    

---

## 4. Estructura de Navegación Bilingüe

Para que el toggle de idioma funcione, se necesita un índice común. Se puede generar un archivo JSON en `lib/chapters.json` que contenga la lista de capítulos y secciones con slugs, y se use en ambos idiomas.

**Ejemplo de índice**:

json

[
  {
    "chapter": 1,
    "title": "The Golem of Prague",
    "sections": [
      {
        "section": "1.1",
        "title": "Statistical golems",
        "slug": "chapter-1/1-1"
      },
      ...
    ]
  }
]

Este índice se genera durante la extracción y se coloca en `lib/chapters.json`. Luego, en el componente de navegación, se usa el locale para mostrar los títulos en el idioma correspondiente (si los títulos también están traducidos, podrían almacenarse en el índice con `title_en` y `title_es`).

---

## 5. Implementación del Toggle de Idioma en Next.js

Con la estructura `app/[locale]/...`, se puede usar el middleware de Next.js para redirigir según la preferencia del usuario o simplemente usar enlaces.

**Middleware** (opcional) para detectar idioma del navegador:

javascript

// middleware.js
import { NextResponse } from 'next/server';
export function middleware(request) {
  const { pathname } = request.nextUrl;
  const locale = request.cookies.get('NEXT_LOCALE')?.value || 'en';
  if (!pathname.startsWith(`/${locale}`)) {
    return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url));
  }
  return NextResponse.next();
}

**Toggle de idioma** (componente cliente):

jsx

import { useRouter } from 'next/router';
import Link from 'next/link';
export default function LanguageToggle() {
  const router = useRouter();
  const { pathname, asPath, query, locale } = router;
  const otherLocale = locale === 'en' ? 'es' : 'en';
  return (
    <Link href={{ pathname, query }} as={asPath} locale={otherLocale}>
      {otherLocale === 'en' ? 'English' : 'Español'}
    </Link>
  );
}

---

## 6. Resumen del Flujo de Trabajo

1. **Extracción**:
    
    - Script `extract.js` lee el PDF, genera archivos MDX en `app/en/...` y crea `lib/chapters.json`.
        
2. **Traducción**:
    
    - Script `translate.js` lee los archivos en `app/en/...`, traduce el contenido y los guarda en `app/es/...`.
        
3. **Revisión manual** (opcional pero recomendada) de las traducciones.
    
4. **Despliegue**: Next.js construye la aplicación con ambos conjuntos de archivos, y el enrutamiento por locale está activo.
    

---

## 7. Posibles Extensiones

- **Soporte para más idiomas**: Ampliar el script de traducción para otros idiomas (francés, alemán, etc.).
    
- **Actualización de contenido**: Si el libro se actualiza, re-ejecutar los scripts.
    
- **Previsualización de traducciones**: Integrar con herramientas de traducción colaborativa (ej. Crowdin).
    

---

## Conclusión

Este enfoque permite tener una webapp bilingüe con contenido estático MDX, aprovechando el enrutamiento de Next.js para cambiar de idioma sin pérdida de rendimiento. El script de extracción es el componente crítico; se recomienda empezar con un par de capítulos para ajustar los patrones de parseo antes de procesar todo el libro. La traducción automática proporciona una base rápida, pero la revisión humana mejorará la calidad final.