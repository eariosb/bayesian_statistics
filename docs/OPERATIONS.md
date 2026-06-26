# OPERATIONS.md — Operaciones, Monitoreo y Gestión de Errores para "Statistical Rethinking Interactive"
---
## 1. Introducción
Este documento define la estrategia operativa para la gestión del sitio en producción, incluyendo el **monitoreo de disponibilidad y rendimiento**, la **recopilación de analytics**, el **logging estructurado** y la **gestión proactiva de errores**. El objetivo es garantizar una experiencia de usuario confiable, detectar problemas de forma temprana y mantener la aplicación en óptimas condiciones.
El plan está alineado con la arquitectura (`CONTEXT_PROJECT.md`), el plan de pruebas (`QA_PLAN.md`) y la estrategia de mantenimiento (`MAINTENANCE.md`).
---
## 2. Objetivos Operativos
1. **Disponibilidad**: Garantizar un uptime ≥ 99.9% (tiempo de inactividad planificado excluido).
2. **Rendimiento**: Mantener Core Web Vitals dentro de los umbrales definidos (ver `QA_PLAN.md`).
3. **Detección temprana**: Identificar errores y degradaciones antes de que impacten a los usuarios.
4. **Capacidad de respuesta**: Resolver incidentes críticos en menos de 4 horas.
5. **Mejora continua**: Utilizar los datos de operación para priorizar mejoras.
---
## 3. Monitoreo de Disponibilidad y Rendimiento
### 3.1. Herramientas
| Herramienta | Propósito | Integración |
|-------------|-----------|-------------|
| **Vercel Analytics** | Core Web Vitals (LCP, FID, CLS), tráfico, tiempos de carga | Nativa en Vercel |
| **Vercel Speed Insights** | Rendimiento real de usuarios (campo) | Nativa en Vercel |
| **UptimeRobot** (o similar) | Monitoreo de disponibilidad (ping cada 5 minutos) | Configuración externa |
| **Lighthouse CI** | Pruebas de rendimiento programadas (CI) | GitHub Actions (ver `QA_PLAN.md`) |
### 3.2. Umbrales y Alertas
| Métrica | Umbral de alerta | Acción |
|---------|------------------|--------|
| **Uptime** | < 99.9% en 24h | Notificar por correo/Slack al equipo |
| **LCP (móvil)** | > 4s | Revisar optimizaciones y assets |
| **FID (móvil)** | > 300ms | Revisar scripts bloqueantes |
| **CLS** | > 0.25 | Revisar layout shifts |
| **Tasa de errores HTTP 5xx** | > 1% en 1h | Activar plan de contingencia |
### 3.3. Dashboard de Monitoreo
Se mantendrá un dashboard en Vercel con las métricas clave, accesible para el equipo de desarrollo y el Product Owner.
---
## 4. Analytics de Usuario
### 4.1. Herramienta
Se utilizará **Vercel Analytics** como solución principal, complementada con **Google Analytics 4** (GA4) para métricas de negocio y comportamiento.
### 4.2. Eventos Clave a Registrar
| Evento | Propósito | Contexto |
|--------|-----------|----------|
| `page_view` | Navegación y popularidad de contenido | Automático (GA4) |
| `code_execution_start` | Inicio de ejecución de código R | Manual (cuando se hace clic en "Ejecutar") |
| `code_execution_success` | Ejecución exitosa | Manual |
| `code_execution_error` | Error en ejecución | Manual (con tipo de error) |
| `language_toggle` | Cambio de idioma | Manual |
| `theme_toggle` | Cambio de tema (claro/oscuro) | Manual |
| `search` | Búsqueda de contenido (si se implementa) | Manual |
### 4.3. Implementación
- **GA4**: Se añadirá el script de Google Analytics en `app/layout.tsx` (solo en producción).
- **Eventos personalizados**: Se utilizará `window.gtag` para enviar eventos desde componentes cliente.
**Ejemplo de código para eventos**:
```tsx
// lib/analytics.ts
export const sendEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
};

### 4.4. Privacidad y Cumplimiento

- Se informará a los usuarios sobre el uso de analytics mediante un aviso de cookies (banner).
    
- No se recopilarán datos personales identificables.
    
- Los datos se anonimizarán en GA4.
    

---

## 5. Logging Estructurado

### 5.1. Niveles de Log

|Nivel|Uso|Ejemplo|
|---|---|---|
|**ERROR**|Fallos que impiden el funcionamiento (excepciones, errores de WebR)|`Error loading WebR: ...`|
|**WARN**|Problemas no críticos pero que requieren atención|`Package rethinking not found, using fallback`|
|**INFO**|Eventos importantes (inicio de sesión, ejecuciones exitosas)|`Code executed successfully in 1.2s`|
|**DEBUG**|Detalles para diagnóstico (solo en desarrollo)|`WebR initialized with persistence`|

### 5.2. Herramientas de Logging

- **Sentry**: Para capturar errores del lado del cliente y del servidor (si se usa Server Components). Se integrará con `@sentry/nextjs`.
    
- **Console logs**: Se mantendrán logs en consola para depuración local, pero se desactivarán en producción (excepto errores).
    
- **Logs de Vercel**: Disponibles en el panel de Vercel para funciones serverless (si se usan).
    

### 5.3. Estructura de Logs en Sentry

Cada evento de Sentry incluirá:

- **Mensaje**: Descripción clara del error.
    
- **Contexto**: URL, navegador, versión de la app.
    
- **Tags**: `environment`, `version`, `user_id` (anonimizado).
    
- **Breadcrumbs**: Acciones previas del usuario (clics, navegación).
    

### 5.4. Retención de Logs

- Sentry: 30 días para errores, 90 días para eventos de alto impacto.
    
- Logs de Vercel: 7 días (por defecto).
    

---

## 6. Gestión de Errores en Producción

### 6.1. Clasificación de Errores

|Tipo|Ejemplo|Prioridad|
|---|---|---|
|**Crítico**|WebR no se carga, sitio caído|P0|
|**Alto**|Ejecución de código falla para todos los usuarios|P1|
|**Medio**|Falla en una sección específica, funcionalidad degradada|P2|
|**Bajo**|Errores estéticos, errores poco frecuentes|P3|

### 6.2. Flujo de Respuesta

1. **Detección**: Alerta automática (Sentry, UptimeRobot) o reporte de usuario.
    
2. **Triaje**: El equipo evalúa el impacto y la prioridad.
    
3. **Asignación**: Se asigna a un desarrollador para investigar.
    
4. **Corrección**: Se desarrolla un fix y se prueba en staging.
    
5. **Despliegue**: Se despliega a producción (hotfix si es crítico).
    
6. **Verificación**: Se confirma la resolución y se cierra el incidente.
    

### 6.3. Plantilla de Reporte de Incidentes

markdown

# Incidente #XXX - Fecha
**Descripción**: Breve resumen del problema.
**Impacto**: Usuarios afectados, funcionalidad dañada.
**Causa raíz**: Explicación técnica.
**Solución aplicada**: Fix implementado.
**Lecciones aprendidas**: Cómo prevenir en el futuro.
**Responsable**: Nombre.

---

## 7. Plan de Respuesta ante Incidentes Críticos

### 7.1. Escenarios y Acciones

|Escenario|Acción Inmediata|Responsable|Plazo|
|---|---|---|---|
|**Sitio caído (502/503)**|Contactar a Vercel support, revisar logs de despliegue|DevOps / Frontend|< 1h|
|**WebR no funciona**|Revisar versión de WebR, cambiar a CDN alternativa, deshabilitar ejecución con feature flag|Frontend|< 2h|
|**Contenido mostrado incorrectamente**|Rollback a versión anterior del MDX (usando Git)|Frontend|< 1h|
|**Ataque DDoS**|Activar protección de Vercel/Cloudflare|DevOps|< 1h|
|**Dependencia crítica con vulnerabilidad**|Actualizar dependencia y desplegar hotfix|Equipo completo|< 4h|

### 7.2. Feature Flags

Se implementarán **feature flags** para desactivar funcionalidades problemáticas sin necesidad de despliegue. Herramienta recomendada: **LaunchDarkly** o **Vercel Feature Flags** (en evaluación).

**Ejemplo de uso**: Si WebR falla masivamente, se desactiva el botón "Ejecutar" y se muestra un mensaje informativo.

---

## 8. Herramientas y Configuración

### 8.1. Resumen de Herramientas

|Herramienta|Propósito|Coste|
|---|---|---|
|**Vercel Analytics**|Core Web Vitals, tráfico|Incluido con Vercel|
|**Vercel Speed Insights**|Rendimiento real|Incluido con Vercel|
|**Sentry**|Logging de errores y monitorización|Plan gratuito (hasta 5k eventos/mes)|
|**UptimeRobot**|Monitoreo de disponibilidad|Plan gratuito (50 monitores)|
|**Google Analytics 4**|Analytics de usuario|Gratuito|

### 8.2. Configuración de Sentry

javascript

// next.config.mjs
import { withSentryConfig } from '@sentry/nextjs';
const config = {
  // ... configuración existente
};
export default withSentryConfig(config, {
  silent: true,
  org: 'tu-org',
  project: 'statistical-rethinking',
});

### 8.3. Configuración de Alertas en Sentry

- **Regla**: Enviar alerta por correo/Slack cuando se detecte un nuevo error crítico.
    
- **Frecuencia**: Máximo 1 alerta por hora para evitar spam.
    

---

## 9. KPIs Operativos

|KPI|Objetivo|Métrica|Responsable|
|---|---|---|---|
|**Uptime**|≥ 99.9%|Porcentaje de tiempo disponible|DevOps|
|**Tiempo medio de detección (MTTD)**|< 15 min|Tiempo desde el inicio del incidente hasta la alerta|QA / DevOps|
|**Tiempo medio de resolución (MTTR)**|< 4h (crítico)|Tiempo desde la alerta hasta la resolución|Equipo de desarrollo|
|**Tasa de error de WebR**|< 2%|Porcentaje de ejecuciones fallidas sobre el total|Frontend|
|**Satisfacción de usuario**|NPS ≥ 70|Encuesta trimestral|Product Owner|

---

## 10. Responsables y Roles

|Rol|Responsabilidad en Operaciones|
|---|---|
|**DevOps** (si aplica)|Configurar monitoreo, alertas y gestión de infraestructura.|
|**Desarrollador Frontend**|Implementar logging y eventos; resolver errores del lado cliente.|
|**Desarrollador Backend (scripts)**|Monitorear la generación de contenido y traducción.|
|**QA Engineer**|Validar fixes en staging y verificar resolución de incidentes.|
|**Product Owner**|Priorizar correcciones y comunicar incidencias a stakeholders.|

---

## 11. Plan de Mejora Continua

- **Revisión mensual** de dashboards y logs para identificar patrones.
    
- **Autopsias post-incidente** para cada incidente crítico, documentando lecciones aprendidas.
    
- **Actualización de umbrales** basada en la evolución del tráfico y la arquitectura.
    
- **Pruebas de carga** anuales para evaluar la escalabilidad (especialmente importante si se añaden funcionalidades pesadas).
    

---

## 12. Documentación Relacionada

- `QA_PLAN.md`: Pruebas de rendimiento y accesibilidad.
    
- `MAINTENANCE.md`: Estrategia de versionado y gestión de dependencias.
    
- `CONTEXT_PROJECT.md`: Visión general del proyecto y stack.