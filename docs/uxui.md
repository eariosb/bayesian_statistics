plan de UX/UI para "Statistical Rethinking Interactive" traduce esas lecciones en una experiencia de lectura y ejecución de código impecable.

---

## 1. Filosofía de Diseño

### Principios Rectores

**1.1. Claridad radical**  
Cada elemento debe justificar su existencia[](https://github.com/ls1intum/ui-ux-guidelines/blob/main/guidelines/docs/position1-intro.mdx). Sin decoración innecesaria. El contenido (teoría, fórmulas, código) es el protagonista absoluto.

**1.2. Consistencia sistemática**  
Colores, espaciado, tipografía y comportamiento de componentes uniformes en toda la aplicación[](https://github.com/ls1intum/ui-ux-guidelines/blob/main/guidelines/docs/position1-intro.mdx). Un único sistema de diseño gobierna todo.

**1.3. Navegación siempre presente**  
El usuario nunca debe preguntarse "¿dónde estoy?" ni "¿cómo vuelvo?". La orientación es continua e intuitiva[](https://www.primer.style/product/ui-patterns/navigation/?path=/story/components-pagelayout-examples--parent-detail-plus-filters).

**1.4. Inmersión sin fricción**  
La lectura debe ser fluida; la ejecución de código, inmediata. El cambio entre teoría y práctica es seamless.

**1.5. Accesibilidad como base**  
WCAG 2.1 AA, contraste ≥ 4.5:1, targets táctiles ≥ 44pt, soporte para lectores de pantalla y navegación por teclado[](https://github.com/cmurphy1140/apple-design-system).

---

## 2. Sistema de Diseño (Design Tokens)

### 2.1. Paleta de Color (Minimalista y Funcional)

Basado en el enfoque "mono" de tipografía, blanco, negro y grises[](https://awesome.ecosyste.ms/projects/github.com%2Farpitpatidar1%2Fmono), con acentos cálidos para elementos interactivos.

|Token|Valor|Uso|
|---|---|---|
|`--color-bg`|`#FAFAF9` (off-white)|Fondo general|
|`--color-bg-secondary`|`#F5F5F4`|Alternancia de secciones|
|`--color-text`|`#1C1917` (casi negro)|Texto principal|
|`--color-text-secondary`|`#57534E`|Texto secundario, notas|
|`--color-accent`|`#D97706` (ámbar)|Enlaces, botones primarios|
|`--color-accent-hover`|`#B45309`|Hover de elementos interactivos|
|`--color-code-bg`|`#1E1E1E`|Fondo de bloques de código|
|`--color-code-text`|`#D4D4D4`|Texto en bloques de código|
|`--color-border`|`#E7E5E4`|Separadores, bordes sutiles|
|`--color-shadow`|`rgba(0,0,0,0.06)`|Sombras suaves|

**Modo oscuro**: Inversión controlada de estos tokens manteniendo contraste.

### 2.2. Tipografía (Legibilidad ante todo)

**Cuerpo de texto**: Serif para lectura prolongada (mayor legibilidad).

- Fuente: `ui-serif` stack (Georgia, Times New Roman, serif)
    
- Tamaño base: `18px` / `1.75rem` line-height
    
- Máximo ancho de línea: `72 caracteres` (óptimo para lectura)
    

**Código y elementos técnicos**: Sans-serif monoespaciada.

- Fuente: `ui-monospace` stack (JetBrains Mono, Fira Code, monospace)
    
- Tamaño: `14px` / `1.6` line-height
    

**Jerarquía tipográfica**:

- `h1`: 2.5rem / 1.2 (capítulos)
    
- `h2`: 1.8rem / 1.3 (secciones)
    
- `h3`: 1.4rem / 1.4 (subsecciones)
    
- `body`: 1.125rem / 1.75
    
- `small`: 0.9rem / 1.5 (notas, metadatos)
    

### 2.3. Espaciado y Grid

Sistema de 8px[](https://github.com/cmurphy1140/apple-design-system):

- `xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`, `2xl: 48px`, `3xl: 64px`
    

**Márgenes de contenido**: `max-width: 48rem` (768px) para texto, centrado.

---

## 3. Arquitectura de Navegación

### 3.1. Estructura de Información (Jerarquía Clara)

text

📚 Statistical Rethinking
├── 🏠 Inicio (Índice general)
├── 📖 Capítulo 1. The Golem of Prague
│   ├── 1.1. Statistical models
│   ├── 1.2. Statistical rethinking
│   └── 1.3. Three tools for golem engineering
├── 📖 Capítulo 2. Small Worlds and Large Worlds
│   ├── 2.1. The garden of forking data
│   ├── 2.2. Building a model
│   └── ...
└── ... (hasta Capítulo 15)

**Principios de navegación**:

- Top-level limitado a capítulos (15 items, agrupables)
    
- Etiquetas claras y descriptivas (nada de nombres ingeniosos)
    
- Profundidad máxima: 3 niveles (Capítulo → Sección → Subsección)
    

### 3.2. Componentes de Navegación

**3.2.1. Sidebar (Siempre visible en desktop)**

text

┌──────────────────────────┐
│ 🔍 Buscar...              │  ← Búsqueda global
│                          │
│ 📚 ÍNDICE                │
│                          │
│ ▸ Capítulo 1             │  ← Colapsable
│   ○ 1.1. Statistical...   │  ← Item activo resaltado
│   ○ 1.2. Statistical...   │
│   ○ 1.3. Three tools...   │
│ ▸ Capítulo 2             │
│   ○ 2.1. The garden...    │
│   ○ 2.2. Building a...    │
│   ...                     │
│                          │
│ ⚙️ Preferencias           │  ← Tema oscuro, etc.
└──────────────────────────┘

**Características**:

- Ancho fijo: `280px`
    
- Scroll independiente del contenido
    
- Capítulo actual expandido automáticamente
    
- Sección actual resaltada con color de acento
    
- Colapsable en móvil (drawer lateral)
    

**3.2.2. Breadcrumbs (Ubicación siempre visible)** [](https://www.w3.org/WAI/WCAG21/Techniques/general/G65)

text

Inicio / Capítulo 2 / 2.1. The garden of forking data

- Posición: Justo debajo del header, antes del contenido
    
- Separadores: `›` (chevrón)
    
- Último item: texto plano (no enlace), con `aria-current="page"`[](https://www.w3.org/WAI/WCAG21/Techniques/general/G65)
    
- Implementación semántica: `<nav aria-label="Breadcrumbs">`[](https://www.w3.org/WAI/WCAG21/Techniques/general/G65)
    

**3.2.3. Barra de Progreso de Lectura**

Indicador sutil en la parte superior de la página que muestra el avance de scroll.

### 3.3. Patrones de Transición[](https://www.primer.style/product/ui-patterns/navigation/?path=/story/components-pagelayout-examples--parent-detail-plus-filters)

- **Navegación entre capítulos**: Carga de página completa (SSG) → feedback visual inmediato
    
- **Navegación dentro del mismo capítulo**: Scroll suave a secciones
    
- **Ejecución de código**: Feedback local en el componente (spinner + resultados)
    
- **Transiciones**: Mínimas, priorizando claridad sobre animación
    

---

## 4. Diseño de Página (Layout)

### 4.1. Estructura de Layout Desktop

text

┌─────────────────────────────────────────────────────────────┐
│ Header: Título del capítulo + breadcrumbs                  │
├──────────┬──────────────────────────────────────────────────┤
│          │  ┌──────────────────────────────────────────┐   │
│ Sidebar  │  │  H1: Título de la sección               │   │
│ (280px)  │  │                                          │   │
│          │  │  Texto de introducción...                │   │
│          │  │                                          │   │
│          │  │  ## Subsección                           │   │
│          │  │                                          │   │
│          │  │  Fórmula: $$E = mc^2$$                   │   │
│          │  │                                          │   │
│          │  │  ┌────────────────────────────────────┐  │   │
│          │  │  │  Código R (resaltado)              │  │   │
│          │  │  │  [▶ Ejecutar]                     │  │   │
│          │  │  │  Output: ...                       │  │   │
│          │  │  └────────────────────────────────────┘  │   │
│          │  │                                          │   │
│          │  │  [← Anterior]  [Siguiente →]            │   │
│          │  └──────────────────────────────────────────┘   │
├──────────┴──────────────────────────────────────────────────┤
│ Footer: Créditos, licencia                                 │
└─────────────────────────────────────────────────────────────┘

### 4.2. Comportamiento Responsivo[](https://github.com/ls1intum/ui-ux-guidelines/blob/main/guidelines/docs/position1-intro.mdx)

|Breakpoint|Sidebar|Layout|Tamaño texto|
|---|---|---|---|
|**≥ 1024px**|Visible fijo|2 columnas|18px|
|**768-1023px**|Colapsable (toggle)|2 columnas|17px|
|**< 768px**|Drawer (oculto)|1 columna|16px|

**Adaptaciones móviles**:

- Sidebar → Drawer lateral con overlay
    
- Breadcrumbs → Versión simplificada (solo nivel actual)
    
- Bloques de código → Scroll horizontal, tamaño reducido
    
- Botones → Targets más grandes (≥ 44pt)[](https://github.com/cmurphy1140/apple-design-system)
    

---

## 5. Componentes Clave (UI Patterns)

### 5.1. CodeRunner (Componente Vivo)[](https://www.supernova.io/blog/top-storybook-documentation-examples-and-the-lessons-you-can-learn)

text

┌─────────────────────────────────────────────────────────────┐
│ 💻 Código R                                    [▶ Ejecutar] │
├─────────────────────────────────────────────────────────────┤
│  ways <- c(0,3,8,9,0)                                     │
│  ways/sum(ways)                                           │
├─────────────────────────────────────────────────────────────┤
│  [0.00 0.15 0.40 0.45 0.00]                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Gráfico generado]                                │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

**Estados**:

- **Inicial**: Código resaltado + botón "Ejecutar"
    
- **Cargando**: Spinner + "Ejecutando…" (deshabilitado)
    
- **Resultado**: Output textual + gráfico (si aplica)
    
- **Error**: Mensaje en rojo con sugerencia
    

**Interacciones**:

- Click en "Ejecutar" → inicializa WebR (lazy) → ejecuta código → muestra resultados
    
- Hover en botón → tooltip: "Ejecuta este código R en tu navegador"
    

### 5.2. Fórmulas Matemáticas (KaTeX)

- Renderizado inline: `$E = mc^2$`
    
- Renderizado en bloque: `$$ ... $$`
    
- Estilo: Centrado, con margen vertical, tipografía serif
    
- Soporte para etiquetado: `\tag{1}`
    

### 5.3. Notas y Citas (Rethinking / Overthinking)

**Diseño distintivo pero sutil**:

- Borde izquierdo de color de acento (`4px`)
    
- Fondo ligeramente diferente (`--color-bg-secondary`)
    
- Icono temático (💭 para Rethinking, 🔧 para Overthinking)
    
- Tipo de letra ligeramente más pequeño (`0.95rem`)
    

### 5.4. Navegación entre secciones (Paginación)

text

┌─────────────────────────────────────────────────────────────┐
│  ← Anterior: 2.1. The garden...  │  Siguiente: 2.3. ... → │
└─────────────────────────────────────────────────────────────┘

- Visible al final de cada sección
    
- Etiquetas con títulos completos (contexto)
    
- Keyboard shortcuts: `←` y `→`
    

---

## 6. Accesibilidad (WCAG 2.1 AA)[](https://github.com/cmurphy1140/apple-design-system)

|Requisito|Implementación|
|---|---|
|**Contraste**|Relación ≥ 4.5:1 para texto normal, ≥ 3:1 para texto grande|
|**Navegación por teclado**|Todos los elementos interactivos focusables, orden lógico|
|**ARIA**|`aria-label` en navegación, `aria-current="page"` en breadcrumbs[](https://www.w3.org/WAI/WCAG21/Techniques/general/G65)|
|**Lectores de pantalla**|Estructura semántica (`<nav>`, `<main>`, `<article>`, `<section>`)|
|**Motion**|`prefers-reduced-motion` para animaciones[](https://github.com/cmurphy1140/apple-design-system)|
|**Targets táctiles**|Mínimo 44×44pt para botones y enlaces[](https://github.com/cmurphy1140/apple-design-system)|
|**Focus indicators**|Anillo visible en todos los elementos interactivos[](https://github.com/cmurphy1140/apple-design-system)|

---

## 7. Flujo de Usuario (User Journey)

### 7.1. Lector nuevo

text

1. Llega a la página de inicio
   ↓
2. Ve el índice completo en la sidebar
   ↓
3. Selecciona un capítulo de interés
   ↓
4. Lee el contenido (teoría + fórmulas)
   ↓
5. Encuentra un bloque de código
   ↓
6. Click en "Ejecutar" → ve los resultados en vivo
   ↓
7. Modifica el código (futuro) → experimenta
   ↓
8. Navega a la siguiente sección con el botón "Siguiente"

### 7.2. Usuario recurrente (referencia)

text

1. Busca un concepto específico (búsqueda)
   ↓
2. Click en el resultado → navega directamente
   ↓
3. Ejecuta el código de ejemplo
   ↓
4. Copia el código para su propio proyecto

---

## 8. Micro-interacciones y Feedback[](https://github.com/ls1intum/ui-ux-guidelines/blob/main/guidelines/docs/position1-intro.mdx)

|Acción|Feedback|
|---|---|
|**Click en enlace de navegación**|Estado activo inmediato, carga de página|
|**Hover en elemento clickable**|Cambio de color / subrayado|
|**Ejecución de código**|Spinner + "Ejecutando…" → resultados|
|**Scroll**|Barra de progreso (opcional)|
|**Cambio de tema**|Transición suave de colores (~300ms)|
|**Copia de código**|Tooltip "¡Copiado!"|

---

## 9. Referencias de Inspiración

|Referencia|Lección aplicada|
|---|---|
|**Apple HIG**|Token-based design system, claridad, deferencia, profundidad[](https://github.com/cmurphy1140/apple-design-system)|
|**GitHub Primer**|Navegación clara, breadcrumbs, orientación del usuario[](https://www.primer.style/product/ui-patterns/navigation/?path=/story/components-pagelayout-examples--parent-detail-plus-filters)|
|**[Monday.com](https://monday.com/) Vibe**|Documentación bella y funcional, componentes vivos[](https://www.supernova.io/blog/top-storybook-documentation-examples-and-the-lessons-you-can-learn)|
|**BBC iPlayer**|Storybook como fuente de verdad interactiva[](https://www.supernova.io/blog/top-storybook-documentation-examples-and-the-lessons-you-can-learn)|
|**Mono**|Minimalismo tipográfico, blanco/negro/grises[](https://awesome.ecosyste.ms/projects/github.com%2Farpitpatidar1%2Fmono)|
|**Clarity Core**|Toggles de theming para demostrar contextos[](https://www.supernova.io/blog/top-storybook-documentation-examples-and-the-lessons-you-can-learn)|
|**Material Design**|Sistema de diseño consistente y escalable|

---

## 10. Resumen Ejecutivo

|Aspecto|Decisión|
|---|---|
|**Filosofía**|Claridad radical, minimalismo funcional|
|**Color**|Monocromático + acento cálido (ámbar)|
|**Tipografía**|Serif para lectura, mono para código|
|**Navegación**|Sidebar siempre visible + breadcrumbs + paginación|
|**Layout**|2 columnas (desktop), 1 columna (móvil)|
|**Componentes**|CodeRunner vivo, fórmulas KaTeX, notas distintivas|
|**Accesibilidad**|WCAG 2.1 AA, teclado, lectores de pantalla|
|**Responsive**|Mobile-first, drawer en móvil|
|**Feedback**|Inmediato, claro, no intrusivo|