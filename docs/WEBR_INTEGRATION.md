# WEBR_INTEGRATION.md — Integración de WebR: Compatibilidad, Límites, Alternativas y Fallbacks
---
## 1. Introducción
Este documento describe la estrategia de integración de **WebR** (R en WebAssembly) en el proyecto **Statistical Rethinking Interactive**. El objetivo es garantizar que la ejecución de código R en el navegador sea **ágil, estable, fluida y profesional**, minimizando el impacto de las limitaciones técnicas y proporcionando alternativas y fallbacks cuando sea necesario.
WebR permite ejecutar R directamente en el navegador sin necesidad de servidor, lo que es fundamental para la interactividad del proyecto. Sin embargo, conlleva restricciones en cuanto a paquetes, memoria, tiempo de ejecución y compatibilidad de navegadores.
---
## 2. Alcance y Objetivos
- **Compatibilidad**: Definir qué paquetes de R funcionan en WebR y cómo instalarlos.
- **Rendimiento**: Establecer límites de tiempo y memoria para evitar bloqueos del navegador.
- **Alternativas**: Proporcionar soluciones cuando un paquete no está disponible o es demasiado pesado.
- **Fallbacks**: Garantizar una experiencia de usuario aceptable incluso si WebR falla.
- **Pruebas**: Verificar la integración en diferentes navegadores y dispositivos.
---
## 3. Entorno de Pruebas
### 3.1. Configuración Local
- **WebR**: Versión estable (última release de `r-wasm/webr`).
- **Navegadores**: Chrome, Firefox, Safari (versiones actuales y dos versiones anteriores).
- **Dispositivos**: Escritorio (Windows, macOS, Linux) y móviles (iOS, Android).
- **Conexiones**: 4G simulada (para pruebas de rendimiento).
### 3.2. Herramientas de Prueba
- **Playwright**: Para pruebas E2E con WebR (ver `QA_PLAN.md`).
- **Lighthouse**: Para medir el impacto en el rendimiento.
- **Sentry**: Para capturar errores en producción relacionados con WebR.
---
## 4. Compatibilidad de Paquetes
### 4.1. Paquetes Base
WebR incluye un conjunto básico de paquetes (base, stats, graphics, etc.) que funcionan sin problemas. La mayoría de las funciones de R estándar están disponibles.
### 4.2. Paquetes Críticos para el Proyecto
| Paquete | Función | Compatibilidad WebR | Alternativa |
|---------|---------|----------------------|-------------|
| **`rethinking`** | Modelado bayesiano (map, map2stan) | ⚠️ **Limitada** (depende de `rstan` que requiere compilación nativa) | Usar **`brms`** (interfaz para Stan) o **`rstanarm`** (precompilado) |
| **`ggplot2`** | Visualización | ✅ **Compatible** (funciona con dispositivos gráficos de WebR) | — |
| **`dplyr`** | Manipulación de datos | ✅ **Compatible** | — |
| **`tidyr`** | Reorganización de datos | ✅ **Compatible** | — |
| **`MASS`** | Simulación y estadística | ✅ **Compatible** | — |
| **`ellipse`** | Visualización de elipses | ✅ **Compatible** | — |
| **`brms`** | Modelado bayesiano (Stan) | ✅ **Compatible** (compila en WebR) | — |
| **`rstan`** | Motor de Stan | ❌ **Incompatible** (requiere compilación C++ y herramientas de desarrollo) | Usar **`cmdstanr`** (con precaución) o `brms` |
**Conclusión**: Se recomienda **no utilizar `rethinking` directamente** en WebR debido a su dependencia de `rstan`. En su lugar, se usará **`brms`** para los ejemplos de modelado bayesiano. También se puede proporcionar una versión reducida de `rethinking` con funciones básicas (como `map` usando optimización numérica) si se demuestra que es viable.
### 4.3. Instalación de Paquetes en WebR
WebR permite instalar paquetes desde CRAN usando `install.packages()`. Sin embargo, los paquetes con dependencias nativas (C/C++, Fortran) pueden fallar.
**Estrategia de instalación**:
- **Paquetes puros R** (ej. `ggplot2`, `dplyr`): Se instalan normalmente.
- **Paquetes con dependencias ligeras** (ej. `brms`): Se instalan desde CRAN, ya que Stan para WebR está precompilado.
- **Paquetes problemáticos** (`rethinking`): Se evita su instalación; se reemplazan por alternativas.
**Código de instalación en `useWebR`**:

```typescript
await webrInstance.evalR(`
  options(repos = c(CRAN = "https://cloud.r-project.org"))
  if (!require(brms)) install.packages("brms")
  if (!require(ggplot2)) install.packages("ggplot2")
  if (!require(dplyr)) install.packages("dplyr")
  # Evitar rethinking
`);
```
### 4.4. Imagen Precompilada de WebR

Para reducir el tiempo de carga y garantizar la disponibilidad de paquetes, se puede construir una **imagen personalizada de WebR** que incluya los paquetes necesarios. Esto se haría usando el repositorio `r-wasm/webr` y añadiendo los paquetes en el momento de la compilación.

**Ventajas**:

- Tiempo de carga reducido (no hay que instalar paquetes en cada sesión).
    
- Mayor estabilidad (versiones fijas de paquetes).
    
- Posibilidad de incluir `rethinking` si se compila previamente (aunque es complejo).
    

**Desventajas**:

- Mayor tamaño del bundle (aunque se puede servir desde CDN).
    
- Requiere mantenimiento adicional.
    

---

## 5. Límites de WebR

### 5.1. Tiempo de Ejecución

- **Problema**: Ejecuciones largas (> 10 segundos) pueden bloquear el hilo principal del navegador, congelando la interfaz.
    
- **Límite sugerido**: 10 segundos por ejecución.
    
- **Solución**: Se implementará un **timeout** en el componente `CodeRunner` usando `Promise.race` con un temporizador.
    

**Ejemplo**:

```typescript

const timeoutPromise = new Promise((_, reject) => {
  setTimeout(() => reject(new Error('Timeout: ejecución excedió 10 segundos')), 10000);
});
const result = await Promise.race([webrInstance.evalR(code), timeoutPromise]);
```

- **Alternativa**: Ejecutar en un Web Worker (si WebR lo soporta en el futuro).


### 5.2. Memoria

- **Problema**: Los modelos bayesianos (MCMC) pueden consumir mucha memoria y causar que el navegador se ralentice o falle.
    
- **Límite**: WebR asigna un máximo de ~2 GB de memoria (dependiendo del navegador).
    
- **Solución**:
    
    - Reducir el número de iteraciones en los ejemplos de MCMC (ej. `iter = 500` en lugar de 2000).
        
    - Mostrar advertencias al usuario sobre el consumo de memoria.
        
    - Proporcionar ejemplos con datos pequeños.
        

### 5.3. Gráficos

- **Problema**: La generación de gráficos con `png()` y `ggplot2` funciona, pero puede ser lenta para gráficos complejos.
    
- **Solución**:
    
    - Limitar el tamaño de los gráficos (ancho/alto ≤ 600px).
        
    - Utilizar `grid` o `base` graphics en lugar de `ggplot2` cuando sea posible para reducir la sobrecarga.
        
    - Cachear gráficos si se repiten.
        

### 5.4. Navegadores Soportados

|Navegador|Versión mínima|Notas|
|---|---|---|
|**Chrome**|89+|Soporte completo|
|**Firefox**|89+|Soporte completo|
|**Safari**|14.1+|Soporte limitado (pueden faltar APIs)|
|**Edge**|89+|Soporte completo|
|**Opera**|76+|Soporte completo|
|**Internet Explorer**|No soportado|No se da soporte|

**Nota**: WebR requiere soporte de WebAssembly y SharedArrayBuffer (para multithreading). En Safari, SharedArrayBuffer debe estar habilitado mediante la configuración de COOP/COEP (ya gestionado por Vercel).

---

## 6. Alternativas y Fallbacks

### 6.1. Alternativa para `rethinking`

- **brms**: Interfaz para Stan que funciona en WebR. Ofrece una sintaxis similar a `rethinking` y es ampliamente utilizado.
    
- **rstanarm**: Otro frontend para Stan, también compatible.
    
- **Implementación propia**: Si solo se necesitan funciones como `map` (optimización), se puede implementar una versión en R puro sin dependencias nativas.
    

**Ejemplo de modelo con `brms` en lugar de `rethinking`**:

```r

library(brms)
modelo <- brm(height ~ weight, data = d, chains = 2, iter = 500)
```
### 6.2. Fallback para WebR no disponible

- **Mensaje informativo**: Si WebR no se carga (por ejemplo, en navegadores antiguos), se muestra un mensaje: _"La ejecución de código R requiere un navegador moderno. Por favor, actualiza tu navegador o utiliza un enlace externo."_
    
- **Enlace externo**: Se puede proporcionar un enlace a RStudio Cloud o a un notebook de Google Colab con el código precargado.
    

**Implementación**:

```tsx

// useWebR hook
const [webrError, setWebRError] = useState(false);
useEffect(() => {
  if (!window.WebAssembly) setWebRError(true);
}, []);
if (webrError) {
  return <div className="p-4 bg-yellow-100 border border-yellow-300">
    <p>⚠️ WebR no está disponible en este navegador. Puedes ejecutar el código en <a href="https://rstudio.cloud">RStudio Cloud</a>.</p>
  </div>;
}
```
### 6.3. Desactivación de Ejecución

Se usará un **feature flag** (ej. `NEXT_PUBLIC_ENABLE_WEBR`) para desactivar globalmente la ejecución de código R si se detectan problemas críticos.

---

## 7. Plan de Pruebas de Compatibilidad

### 7.1. Pruebas Automatizadas

- **Caso 1**: Instalación de paquetes básicos (`brms`, `ggplot2`, `dplyr`) en WebR (en entorno aislado).
    
- **Caso 2**: Ejecución de un modelo simple con `brms` (sin datos reales) para verificar compilación.
    
- **Caso 3**: Generación de un gráfico con `ggplot2` y captura en base64.
    
- **Caso 4**: Tiempo de ejecución de código largo (se espera timeout).
    

**Herramienta**: Playwright con mock de WebR o un entorno real de pruebas.

### 7.2. Pruebas Manuales

- Navegadores: Chrome, Firefox, Safari (macOS/iOS), Edge.
    
- Dispositivos: iPhone, iPad, Android (Pixel).
    
- Conexiones lentas (3G) para simular condiciones adversas.
    

### 7.3. Criterios de Aceptación

- Todos los paquetes necesarios se instalan correctamente.
    
- Los ejemplos del libro (adaptados a `brms`) se ejecutan sin errores.
    
- Los gráficos se generan y visualizan en todos los navegadores soportados.
    
- El timeout funciona y muestra un mensaje claro.
    
- El fallback por navegador no compatible se activa correctamente.
    

---

## 8. Optimizaciones

### 8.1. Carga Perezosa (Lazy Loading)

- WebR se carga solo cuando el usuario hace clic en "Ejecutar" por primera vez.
    
- Los paquetes se instalan en segundo plano durante la carga.
    

### 8.2. Caché de Paquetes

- WebR permite persistir paquetes en IndexedDB (`persist: true`). Esto reduce el tiempo de instalación en ejecuciones posteriores.
    

```typescript

webrInstance = new WebR({ persist: true });
```
### 8.3. Precarga de WebR

- Se puede iniciar la carga de WebR al hacer hover sobre el botón "Ejecutar" para reducir la latencia.
    

```tsx

<button onMouseEnter={preloadWebR}>Ejecutar</button>
```
---

## 9. Plan de Contingencia ante Fallos

|Fallo|Acción|
|---|---|
|**WebR no se carga**|Mostrar mensaje de error con enlace a alternativa (RStudio Cloud).|
|**Instalación de paquetes falla**|Intentar de nuevo con un repositorio alternativo; si persiste, notificar al equipo.|
|**Timeout en ejecución**|Mostrar mensaje y sugerir reducir la complejidad del código.|
|**Error de memoria**|Mostrar mensaje y sugerir reducir iteraciones o tamaño de datos.|
|**Gráfico no se genera**|Capturar error y mostrar un mensaje informativo.|

---

## 10. Responsables

|Rol|Responsabilidad|
|---|---|
|**Desarrollador Frontend**|Implementar la integración de WebR, manejo de errores y fallbacks.|
|**Experto en R/Estadística**|Validar que los ejemplos funcionan con `brms` y otras alternativas.|
|**QA Engineer**|Ejecutar pruebas de compatibilidad y rendimiento.|
|**DevOps**|Configurar la imagen de WebR si se opta por una precompilada.|

---

## 11. Recursos y Referencias

- **WebR Documentación oficial**: [https://docs.r-wasm.org/](https://docs.r-wasm.org/)
    
- **WebR en GitHub**: [https://github.com/r-wasm/webr](https://github.com/r-wasm/webr)
    
- **brms**: [https://paul-buerkner.github.io/brms/](https://paul-buerkner.github.io/brms/)
    
- **rstanarm**: [https://mc-stan.org/rstanarm/](https://mc-stan.org/rstanarm/)
    
- **Ejemplo de integración WebR + Next.js**: [joe-chelladurai/webr-nextjs-example](https://github.com/joe-chelladurai/webr-nextjs-example)
    

---

## 12. Conclusión

La integración de WebR es un componente crítico del proyecto. Con una estrategia clara de compatibilidad, límites y fallbacks, se puede ofrecer una experiencia de usuario robusta y profesional. Se recomienda comenzar con la implementación de `brms` como alternativa principal y realizar pruebas exhaustivas en los navegadores objetivo.