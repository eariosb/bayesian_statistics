# Plan de Arquitectura e Ingeniería de Software para "Statistical Rethinking"

## 1. Visión General

**Objetivo**: Transformar el libro _Statistical Rethinking_ en una aplicación web estática e interactiva donde los lectores puedan leer teoría, visualizar fórmulas, y ejecutar código R directamente en el navegador, todo integrado en una experiencia de lectura fluida y moderna.

**Principios de diseño**:

- **Inmutabilidad del contenido**: El libro es estático; la app es un wrapper interactivo.
    
- **Separación clara**: Contenido (MDX) ↔ Lógica de ejecución (WebR) ↔ Presentación (Next.js/React).
    
- **Rendimiento**: Carga rápida, lazy loading de WebR, renderizado estático.
    
- **Accesibilidad**: Navegación semántica, contraste adecuado, soporte para lectores de pantalla.
    
- **Mantenibilidad**: Código modular, tipado (TypeScript), documentación, y scripts de generación automatizados.
    

---

## 2. Stack Tecnológico (Justificado)

|Capa|Tecnología|Razón|
|---|---|---|
|**Framework**|Next.js 14 (App Router)|Enrutamiento basado en archivos, soporte nativo MDX, generación de sitios estáticos (SSG), y excelente DX.|
|**Lenguaje**|TypeScript|Tipado estático para reducir errores, mejorar mantenibilidad y facilitar refactorizaciones.|
|**Contenido**|`@next/mdx` + `gray-matter`|MDX integra JSX y Markdown; frontmatter para metadatos. `next-mdx-remote` para cargado dinámico (opcional).|
|**Fórmulas**|`remark-math` + `rehype-katex`|Renderizado rápido de LaTeX con KaTeX (ligero y sin dependencias externas).|
|**Resaltado de código**|`shiki` (con temas)|Resaltado sintáctico en tiempo de build o runtime, soporte para R y otros lenguajes.|
|**Ejecución de R**|`webr` (WebR)|R en WebAssembly, ejecución 100% cliente, sin servidor. Permite instalación de paquetes (`rethinking`, etc.).|
|**Estilos**|Tailwind CSS + `@tailwindcss/typography`|Utilidades para diseño rápido, tipografía consistente para contenido largo.|
|**UI Components**|Componentes personalizados + `lucide-react`|Iconos ligeros y consistentes.|
|**State Management**|React Context + hooks locales|No se necesita estado global complejo; cada página es estática. El estado de ejecución es local a cada `CodeRunner`.|
|**Build Tool**|Next.js built-in + scripts Node.js|Generación de contenido desde el texto extraído.|
|**Testing**|Jest + React Testing Library|Pruebas unitarias de componentes y utilidades.|
|**CI/CD**|GitHub Actions|Automatizar build, pruebas y despliegue a Vercel/Netlify.|
|**Hosting**|Vercel (recomendado) o Netlify|Soporte nativo para Next.js estático, CDN global, deploy automático.|

---

## 3. Arquitectura de Carpetas (Estructura del Proyecto)

text

/
├── app/
│   ├── (content)/                  # Grupo de rutas para contenido
│   │   ├── chapter-[n]/            # Capítulos dinámicos (ej. chapter-1)
│   │   │   ├── page.mdx            # Contenido principal del capítulo (si es una sola página)
│   │   │   └── [section]/          # Secciones (ej. 1-1, 1-2, ...)
│   │   │       └── page.mdx
│   │   ├── layout.jsx              # Layout con navegación lateral
│   │   └── page.jsx                # Página de inicio (índice)
│   ├── components/
│   │   ├── CodeRunner/
│   │   │   ├── CodeRunner.tsx
│   │   │   ├── CodeRunner.module.css (opcional)
│   │   │   └── useWebR.ts          # Hook personalizado para WebR
│   │   ├── Navigation/
│   │   │   ├── Navigation.tsx
│   │   │   └── ChapterList.tsx
│   │   ├── Layout/
│   │   │   └── MainLayout.tsx
│   │   ├── Math/
│   │   │   └── MathBlock.tsx       # Para fórmulas en bloque (opcional)
│   │   └── UI/
│   │       ├── Button.tsx
│   │       └── Spinner.tsx
│   ├── lib/
│   │   ├── webr/
│   │   │   ├── index.ts            # Exporta funciones de inicialización y ejecución
│   │   │   ├── init.ts
│   │   │   └── run.ts
│   │   ├── content/
│   │   │   └── chapters.ts         # Lee el índice de capítulos (desde JSON o fs en build)
│   │   └── utils/
│   │       └── string.ts
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       └── index.d.ts              # Tipos globales (Chapter, Section, etc.)
├── public/
│   ├── images/                     # Imágenes del libro (diagramas, figuras)
│   └── fonts/                      (opcional)
├── scripts/
│   ├── generate-content.ts         # Script principal de conversión (texto plano → MDX)
│   ├── extract-chapters.ts         # Extrae capítulos y secciones
│   ├── parse-r-code.ts             # Identifica bloques de código R
│   └── utils.ts
├── content/                        # (Alternativa) Fuente de los MDX generados
│   └── chapters/
│       └── chapter-1.mdx
├── next.config.mjs
├── tailwind.config.js
├── tsconfig.json
├── package.json
├── .eslintrc.json
├── .prettierrc
└── README.md

**Nota**: La carpeta `(content)` usa un grupo de rutas para no afectar la URL (ej. `/chapter-1/1-1` en lugar de `/(content)/chapter-1/1-1`). Los capítulos pueden ser una sola página o dividirse en secciones; la elección afecta la navegación y el tamaño de los MDX.

---

## 4. Flujo de Datos y Generación de Contenido

### 4.1. Generación de MDX desde el texto del libro (Build-time)

1. **Extracción**: El script `generate-content.ts` lee el archivo de texto extraído del PDF (o un JSON estructurado) y lo parsea.
    
2. **Detección de estructura**: Usa expresiones regulares para identificar capítulos (`Chapter X.`), secciones (`X.Y.`), bloques de código R (delimitados por `R code ...` o `[R code ...]`), ecuaciones (entre `\(...\)` o `\[...\]`), y listas.
    
3. **Transformación**:
    
    - Convierte títulos a Markdown (`#`, `##`, etc.).
        
    - Convierte bloques de código R en `<CodeRunner code={...} />`.
        
    - Convierte ecuaciones a sintaxis LaTeX para KaTeX.
        
    - Maneja imágenes (referencias a archivos en `public/images/`).
        
4. **Escritura**: Genera archivos `.mdx` en la estructura de carpetas correspondiente (ej. `app/(content)/chapter-1/page.mdx` o `app/(content)/chapter-1/1-1/page.mdx`).
    
5. **Índice**: Crea un archivo JSON (ej. `lib/content/chapters.json`) con el índice de capítulos y secciones para la navegación.
    

**Alternativa**: Usar `next-mdx-remote` para cargar MDX desde archivos externos en runtime, pero para contenido estático, los archivos `.mdx` directos en `app` son más eficientes y permiten usar Server Components.

### 4.2. Flujo de Solicitud del Usuario (Runtime)

1. El usuario navega a una URL (ej. `/chapter-2/2-1`).
    
2. Next.js renderiza el componente de página correspondiente al archivo MDX (Server Component).
    
3. El MDX se convierte en HTML en el servidor (o en build time, ya que es estático).
    
4. En el cliente, los componentes interactivos (como `CodeRunner`) se hidratan.
    
5. El usuario puede hacer clic en "Ejecutar" en un bloque de código.
    
6. `CodeRunner` inicializa WebR (si no está ya) y ejecuta el código R en el navegador.
    
7. La salida (texto y/o gráfico) se muestra en el mismo bloque.
    

---

## 5. Componentes Clave

### 5.1. `CodeRunner` (Componente Cliente)

**Responsabilidades**:

- Mostrar el código R con resaltado de sintaxis.
    
- Proporcionar un botón de ejecución.
    
- Gestionar el ciclo de vida de WebR (inicialización, ejecución, captura de salida y gráficos).
    
- Mostrar resultados (texto, imagen, errores).
    

**Hook personalizado `useWebR`**:

- Inicializa WebR una sola vez (con `useRef`).
    
- Expone funciones `run(code)` y estado `loading`, `output`, `error`.
    
- Utiliza `useEffect` para limpiar recursos si es necesario.
    

**Manejo de gráficos**:

- WebR puede renderizar gráficos en un dispositivo PNG temporal y devolver la imagen en base64.
    
- El componente muestra la imagen en un `<img>`.
    

**Consideraciones de rendimiento**:

- WebR se carga bajo demanda (cuando el usuario hace clic por primera vez).
    
- Los paquetes (rethinking, ellipse, etc.) se instalan una sola vez y se cachean en IndexedDB (WebR soporta persistencia).
    
- Se muestra un spinner mientras se ejecuta el código.
    

### 5.2. `Navigation` (Componente Servidor)

- Lee el índice de capítulos desde un archivo JSON (importado).
    
- Usa `usePathname` (cliente) para resaltar el capítulo actual.
    
- Se renderiza en el servidor y se hidrata en el cliente.
    

### 5.3. `Layout` (Componente Servidor)

- Estructura la página con navegación lateral y área de contenido.
    
- Opcional: breadcrumbs para mostrar la ubicación actual.
    

### 5.4. `MathBlock` (Componente Cliente o Servidor)

- Para fórmulas en bloque que no sean manejadas automáticamente por KaTeX.
    
- Simplemente un contenedor con clases de Tailwind para centrar y dar estilo.
    

---

## 6. Manejo de Estado y Datos

- **Estado global**: No se necesita Redux/Zustand. El estado de ejecución de código es local a cada `CodeRunner`. La navegación se maneja mediante enlaces de Next.js.
    
- **Estado de WebR**: Compartido a través de un módulo singleton (fuera de React) para que todas las instancias de `CodeRunner` compartan la misma conexión.
    
- **Caché de paquetes**: WebR guarda los paquetes instalados en IndexedDB (configurar `persist: true` en `new WebR()`).
    
- **Preferencias de usuario**: Opcionalmente, se puede usar `localStorage` para recordar el tema oscuro/claro o la última sección leída.
    

---

## 7. Optimizaciones y Rendimiento

### 7.1. Carga de WebR

- **Lazy loading**: El código de WebR se carga dinámicamente (`import('webr')`) solo cuando el usuario ejecuta código por primera vez.
    
- **Precarga**: Se puede precargar el WASM de WebR durante la interacción del usuario (hover sobre el botón "Ejecutar") para reducir la latencia.
    

### 7.2. Generación de Contenido

- **Static Site Generation (SSG)**: Todas las páginas se generan en build time, sin necesidad de SSR.
    
- **Incremental Static Regeneration (ISR)**: No necesario, ya que el contenido es fijo.
    
- **Optimización de imágenes**: Usar `next/image` para imágenes del libro (con `unoptimized: true` en `next.config` para estático).
    

### 7.3. Bundle Size

- **División de código**: Cada página carga solo su MDX y componentes necesarios.
    
- **Tree-shaking**: Tailwind y las librerías se purgan en producción.
    
- **WebR**: Es el paquete más grande (~30 MB de WASM). Se sirve desde CDN o se incluye en el bundle (mejor CDN para caché del navegador).
    

### 7.4. Rendimiento de ejecución

- **Timeouts**: Las ejecuciones largas pueden bloquear el navegador; se recomienda usar Web Workers (WebR tiene soporte experimental) o limitar el tiempo de ejecución.
    
- **Feedback visual**: Mostrar progreso o estado "procesando..." para evitar que el usuario se impaciente.
    

---

## 8. Pruebas

- **Unitarias**:
    
    - Componentes (`CodeRunner`, `Navigation`) con React Testing Library.
        
    - Utilidades (`parse-r-code`, `extract-chapters`) con Jest.
        
- **Integración**:
    
    - Probar la generación de MDX a partir de un fragmento de texto.
        
    - Probar la ejecución de un código R simple con WebR (en entorno de prueba, simular WebR o usar un mock).
        
- **E2E** (opcional): Cypress o Playwright para verificar la navegación y la ejecución en un navegador real.
    

---

## 9. Despliegue (CI/CD)

- **Repositorio**: GitHub.
    
- **Acciones**:
    
    - `build`: instalar dependencias, ejecutar script de generación de contenido, construir la app.
        
    - `test`: ejecutar pruebas unitarias.
        
    - `deploy`: desplegar a Vercel/Netlify en cada push a `main`.
        
- **Entornos**: Preview (para PRs) y producción.
    

**Configuración de Vercel**:

- Framework preset: Next.js.
    
- Build command: `npm run build` (que ejecuta `next build` y el script de generación).
    
- Output directory: `out` (porque `output: 'export'`).
    

---

## 10. Consideraciones de Mantenibilidad y Escalabilidad

- **Documentación**: README con instrucciones para desarrollar, generar contenido, y desplegar.
    
- **Versionado de contenido**: Los MDX generados se incluyen en el repositorio (o se generan en build time). Incluirlos permite revisar cambios de contenido en PRs.
    
- **Actualización del libro**: Si se corrige el texto, solo se necesita re-ejecutar el script de generación y commitear los cambios.
    
- **Internacionalización**: Futura posibilidad de traducir el contenido usando `next-i18next`; los MDX se pueden duplicar en carpetas de idioma.
    
- **Soporte para móviles**: La navegación lateral se colapsa en pantallas pequeñas (usando un drawer o menú hamburguesa).
    

---

## 11. Roadmap de Implementación

### Fase 0: Preparación

- Extraer el texto completo del libro en un archivo `.txt` o `.json` estructurado.
    
- Configurar el proyecto Next.js con TypeScript, Tailwind, MDX, y KaTeX.
    
- Crear los componentes básicos (`Navigation`, `Layout`, `CodeRunner` básico sin WebR).
    

### Fase 1: Generación de Contenido Automatizada

- Escribir script de generación que procese el texto y cree archivos MDX.
    
- Mapear todos los bloques de código R y reemplazarlos con `<CodeRunner>`.
    
- Generar el índice de capítulos.
    

### Fase 2: Integración de WebR

- Implementar `useWebR` hook y lógica de ejecución.
    
- Capturar salida de texto y gráficos (PNG base64).
    
- Probar con ejemplos del libro (capítulos 2-4).
    

### Fase 3: Pulido y UX

- Diseño responsivo con navegación colapsable.
    
- Tema oscuro/claro (usar `next-themes`).
    
- Botón de "copiar código" y "resetear".
    
- Indicadores de carga y errores amigables.
    

### Fase 4: Pruebas y Despliegue

- Escribir pruebas unitarias para componentes clave.
    
- Configurar CI/CD.
    
- Desplegar en Vercel y verificar funcionamiento.
    

### Fase 5: Contenido Completo

- Generar todos los capítulos y secciones del libro.
    
- Verificar manualmente la corrección de fórmulas y bloques de código.
    
- Añadir imágenes y diagramas.
    

---

## 12. Diagrama Conceptual (Texto)

text

[Texto del libro] -> [Script de generación] -> [Archivos .mdx]
                                                      |
                                                      v
                                         [Next.js App Router]
                                                      |
                                   +------------------+------------------+
                                   |                                     |
                          [Server Components]                   [Client Components]
                          (Layout, Navigation)                   (CodeRunner, Math)
                                   |                                     |
                                   v                                     v
                          [HTML estático]                         [WebR (WASM)]
                                   |                                     |
                                   v                                     v
                          [Navegador del usuario] <---> [Ejecución de código R]

---

## 13. Posibles Desafíos y Soluciones

|Desafío|Solución|
|---|---|
|**WebR tarda en cargar**|Lazy loading + precarga al hover; mostrar un placeholder.|
|**Algunos paquetes de R no están en WebR**|Verificar compatibilidad; `rethinking` está disponible en CRAN, pero puede requerir dependencias. Probar en un entorno de prueba.|
|**Gráficos no se muestran**|Usar `png()` y `base64enc::base64encode()`. Asegurar que el dispositivo se cierre con `dev.off()`.|
|**El script de generación no captura todos los bloques de código**|Iterar y mejorar las expresiones regulares; permitir anotaciones manuales en el texto.|
|**Rendimiento en móviles**|WebR es pesado; se recomienda limitar el tamaño de los gráficos y el tiempo de ejecución. Mostrar advertencia.|
|**SEO**|Next.js genera HTML estático con metadatos; cada página tiene su propio título y descripción desde el frontmatter.|