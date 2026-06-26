# ARCHITECTURE_DIAGRAM.md — Diagramas de Arquitectura y Flujo de Datos
---
## 1. Introducción
Este documento presenta los diagramas de arquitectura del proyecto **Statistical Rethinking Interactive** utilizando el modelo **C4 (Contexto, Contenedores, Componentes)** y un diagrama de flujo de datos. Estos diagramas proporcionan una visión visual y estructurada de la aplicación, sus interacciones con sistemas externos, y el flujo de información desde la extracción del contenido hasta la ejecución interactiva de código R.
Los diagramas están representados en formato **Mermaid**, que permite su renderizado en entornos compatibles (GitHub, Notion, documentación Markdown). Cada diagrama va acompañado de una explicación textual para facilitar su comprensión.
---
## 2. Diagrama de Contexto (C4 Nivel 1)
**Propósito**: Mostrar el sistema en su entorno, identificando los actores y sistemas externos con los que interactúa.
**Descripción**:
- **Actores**:
  - **Estudiantes/Usuarios**: Personas que acceden a la web para leer teoría, ejecutar código R y aprender estadística bayesiana.
  - **Administradores/Editores**: Encargados de mantener y actualizar el contenido.
- **Sistema**: **Statistical Rethinking Interactive** (la aplicación web).
- **Sistemas externos**:
  - **Vercel/Netlify**: Plataforma de hosting y CDN.
  - **WebR CDN**: Entrega del runtime de R (WebAssembly) y paquetes.
  - **Google Analytics / Sentry** (opcional): Servicios de analítica y monitoreo de errores.
  - **GitHub**: Repositorio de código y sistema de issues.
**Diagrama Mermaid**:

```mermaid
graph TD
    Usuario[Usuario/Estudiante] -->|Navega y ejecuta código| App[Statistical Rethinking Interactive]
    Admin[Administrador/Editor] -->|Actualiza contenido| App
    App -->|Hosting y CDN| Vercel[Vercel / Netlify]
    App -->|Carga runtime R| WebR_CDN[WebR CDN]
    App -->|Envía eventos| Analytics[Google Analytics]
    App -->|Reporta errores| Sentry[Sentry]
    App -->|Código fuente e issues| GitHub[GitHub]
```

---

## 3. Diagrama de Contenedores (C4 Nivel 2)

**Propósito**: Descomponer el sistema en contenedores (aplicaciones, bases de datos, servicios) que lo componen.

**Descripción**:  
La aplicación se compone de los siguientes contenedores:

- **Next.js App (Server y Client)**: El contenedor principal que maneja el enrutamiento, la generación estática de páginas y la hidratación de componentes interactivos.
    
- **MDX Content**: Archivos `.mdx` con el contenido educativo (teoría, fórmulas, bloques de código R). Estos se generan en tiempo de build a partir de scripts de extracción.
    
- **WebR Runtime**: Entorno R (WebAssembly) que se ejecuta en el navegador para ejecutar código R.
    
- **Scripts de Generación y Traducción**: Procesos de Node.js que extraen el contenido del PDF, lo transforman a MDX y lo traducen al español.
    
- **Services Externos**:
    
    - **Vercel Hosting**: Almacena y sirve los assets estáticos.
        
    - **Google Analytics**: Recopila datos de uso.
        
    - **Sentry**: Captura errores en tiempo de ejecución.
        
    - **GitHub**: Gestiona el código y el seguimiento de issues.
        

**Diagrama Mermaid**:

```graph TD
    subgraph Cliente
        Browser[Navegador]
    end
    subgraph "Statistical Rethinking Interactive"
        NextApp[Next.js App]
        MDX[MDX Content]
        Scripts[Scripts de Generación y Traducción]
        WebR[WebR Runtime (WASM)]
    end
    subgraph "Servicios Externos"
        Vercel[Vercel Hosting]
        Analytics[Google Analytics]
        Sentry[Sentry]
        GitHub[GitHub]
    end
    Browser -->|Solicita páginas| NextApp
    NextApp -->|Lee| MDX
    NextApp -->|Carga| WebR
    Browser -->|Ejecuta código| WebR
    NextApp -->|Envía eventos| Analytics
    NextApp -->|Reporta errores| Sentry
    Scripts -->|Genera| MDX
    Scripts -->|Lee| GitHub
    Vercel -->|Sirve assets| NextApp
```
---

## 4. Diagrama de Componentes (C4 Nivel 3)

**Propósito**: Mostrar los componentes principales dentro del contenedor Next.js y sus relaciones.

**Descripción**:

- **Componentes del lado del servidor (Server Components)**:
    
    - `Navigation`: Lee el índice de capítulos desde `chapters.json` y renderiza la barra lateral.
        
    - `Layout`: Estructura la página con navegación y breadcrumbs.
        
    - `MDXPage`: Componente que renderiza cada página MDX (contenido estático).
        
- **Componentes del lado del cliente (Client Components)**:
    
    - `CodeRunner`: Permite ejecutar código R utilizando WebR; maneja la carga, ejecución, captura de salida y gráficos.
        
    - `LanguageToggle`: Cambia entre idiomas (en/es) manteniendo la ruta.
        
    - `ThemeToggle`: Cambia entre modo claro/oscuro.
        
- **Hooks y Utilidades**:
    
    - `useWebR`: Inicializa y gestiona la instancia de WebR (lazy loading, caché de paquetes).
        
    - `useAnalytics`: Envía eventos de uso a Google Analytics.
        
- **Scripts de Build**:
    
    - `generate-content.ts`: Extrae el texto del PDF, lo parsea y genera MDX.
        
    - `translate-content.ts`: Traduce el contenido al español.
        

**Diagrama Mermaid**:


```graph TD
    subgraph "Next.js App (Server Components)"
        Layout[Layout]
        Navigation[Navigation]
        MDXPage[MDXPage]
    end
    subgraph "Next.js App (Client Components)"
        CodeRunner[CodeRunner]
        LanguageToggle[LanguageToggle]
        ThemeToggle[ThemeToggle]
    end
    subgraph "Hooks y Utilidades"
        useWebR[useWebR]
        useAnalytics[useAnalytics]
    end
    subgraph "Scripts de Build"
        GenContent[generate-content.ts]
        Translate[translate-content.ts]
    end
    Layout -->|Contiene| Navigation
    Layout -->|Contiene| MDXPage
    MDXPage -->|Incluye| CodeRunner
    MDXPage -->|Incluye| LanguageToggle
    MDXPage -->|Incluye| ThemeToggle
    CodeRunner -->|Usa| useWebR
    CodeRunner -->|Usa| useAnalytics
    GenContent -->|Genera| MDXPage
    Translate -->|Traduce| MDXPage
    Navigation -->|Lee| chapters.json
```
---

## 5. Diagrama de Flujo de Datos

**Propósito**: Mostrar cómo los datos fluyen desde la fuente original (PDF del libro) hasta la visualización en el navegador, incluyendo la generación de contenido estático y la ejecución interactiva de código R.

**Descripción**:

1. **Extracción y generación de contenido (build-time)**:
    
    - El script `extract-chapters.ts` procesa el PDF y extrae el texto.
        
    - El script `process-content.ts` identifica capítulos, secciones, bloques de código R, fórmulas y cajas especiales.
        
    - Se generan archivos MDX en `app/en/...` y se crea el índice `chapters.json`.
        
    - El script `translate-content.ts` traduce los MDX al español y los guarda en `app/es/...`.
        
2. **Build de Next.js**:
    
    - Next.js lee los archivos MDX y los convierte en páginas HTML estáticas.
        
    - Los componentes de UI (con sus estilos) se incluyen en el bundle.
        
3. **Ejecución en el navegador (runtime)**:
    
    - El usuario navega a una sección; el contenido se sirve desde el HTML estático.
        
    - Los componentes interactivos (CodeRunner, LanguageToggle) se hidratan.
        
    - Al hacer clic en "Ejecutar", `useWebR` carga WebR (si no está cargado) e instala los paquetes necesarios.
        
    - WebR ejecuta el código R y devuelve la salida (texto o gráfico en base64).
        
    - El resultado se muestra en el componente CodeRunner.
        
4. **Analytics y errores**:
    
    - Eventos de uso se envían a Google Analytics.
        
    - Errores se reportan a Sentry (opcional).
        

**Diagrama Mermaid**:

```graph LR
    subgraph "Build-time"
        PDF[PDF del libro] --> Extract[extract-chapters.ts]
        Extract --> RawText[Texto plano]
        RawText --> Parse[process-content.ts]
        Parse --> MDX_EN[MDX en inglés]
        MDX_EN --> Translate[translate-content.ts]
        Translate --> MDX_ES[MDX en español]
        Parse --> Index[chapters.json]
        MDX_EN --> Build[Next.js build]
        MDX_ES --> Build
        Index --> Build
    end
    subgraph "Runtime (Navegador)"
        Build --> StaticPages[HTML estático]
        StaticPages --> User[Usuario]
        User -->|Click en Ejecutar| CodeRunner[CodeRunner]
        CodeRunner -->|Carga| WebR[WebR]
        WebR -->|Ejecuta código| Output[Salida (texto/gáfico)]
        Output -->|Muestra| User
        CodeRunner -->|Envía eventos| GA[Google Analytics]
        CodeRunner -->|Reporta errores| Sentry[Sentry]
    end
```
---

## 6. Diagrama de Secuencia de Ejecución de Código R

**Propósito**: Ilustrar la interacción entre el usuario, el componente `CodeRunner`, `useWebR` y WebR durante la ejecución de un bloque de código.

**Descripción**:

1. El usuario hace clic en el botón "Ejecutar".
    
2. El componente `CodeRunner` llama a `useWebR.run(code)`.
    
3. `useWebR` verifica si WebR ya está inicializado; si no, lo inicializa (carga WASM e instala paquetes).
    
4. `useWebR` ejecuta el código en WebR usando `evalR`, capturando la salida estándar y los gráficos (mediante `png()` y `base64encode`).
    
5. WebR devuelve el resultado (texto y/o imagen base64).
    
6. `useWebR` actualiza el estado (`output`, `image`) y `CodeRunner` renderiza el resultado.
    

**Diagrama Mermaid**:

```sequenceDiagram
    participant User as Usuario
    participant CR as CodeRunner
    participant Hook as useWebR
    participant WebR as WebR Runtime
    User->>CR: Click en "Ejecutar"
    CR->>Hook: run(code)
    alt WebR no inicializado
        Hook->>WebR: init()
        WebR-->>Hook: WASM cargado
        Hook->>WebR: install.packages(...)
        WebR-->>Hook: Paquetes instalados
    end
    Hook->>WebR: evalR(code)
    WebR->>WebR: Ejecuta código
    WebR-->>Hook: Resultado (texto + imagen)
    Hook-->>CR: Actualiza estado
    CR-->>User: Muestra output
```
---

## 7. Conclusión

Los diagramas presentados proporcionan una representación visual completa de la arquitectura del proyecto, facilitando la comprensión del sistema para nuevos desarrolladores, stakeholders y colaboradores. La combinación del modelo C4 con el flujo de datos y la secuencia de ejecución de código R permite identificar claramente los componentes, sus responsabilidades y las interacciones clave.

Estos diagramas deben mantenerse actualizados a medida que el proyecto evolucione.

---

## 8. Referencias

- **C4 Model**: [https://c4model.com/](https://c4model.com/)
    
- **Mermaid**: [https://mermaid.js.org/](https://mermaid.js.org/)