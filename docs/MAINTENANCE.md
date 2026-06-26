# MAINTENANCE.md — Estrategia de Mantenimiento para "Statistical Rethinking Interactive"
---
## 1. Introducción
Este documento define las políticas, procedimientos y responsabilidades para el mantenimiento continuo del proyecto **Statistical Rethinking Interactive**. Su propósito es garantizar la **estabilidad, seguridad, actualización y sostenibilidad** a largo plazo de la aplicación web, tanto en su contenido como en su infraestructura técnica.
El plan está alineado con la arquitectura definida en `CONTEXT_PROJECT.md`, el plan de pruebas (`QA_PLAN.md`) y la estrategia de desarrollo por sprints.
---
## 2. Estrategia de Versionado
### 2.1. Esquema Semántico (SemVer)
Se seguirá el esquema de versionado semántico **MAJOR.MINOR.PATCH**:
- **MAJOR**: Cambios incompatibles con versiones anteriores (ej. migración a Next.js 15, cambio de arquitectura de contenido).
- **MINOR**: Adición de funcionalidad compatible (ej. nuevo idioma, nuevo capítulo, mejoras de UX).
- **PATCH**: Correcciones de errores, parches de seguridad y mejoras internas sin cambios en la API pública.
### 2.2. Etiquetas y Ramas
- **Ramas principales**:
  - `main`: código en producción (última versión estable).
  - `develop`: integración continua (próxima versión).
  - `release/vX.Y.Z`: preparación de lanzamiento.
- **Etiquetas (tags)**: Cada lanzamiento se etiquetará en `main` con el número de versión (ej. `v1.2.3`).
- **Hotfixes**: Ramas `hotfix/vX.Y.Z` a partir de `main` para correcciones urgentes.
### 2.3. Frecuencia de Lanzamientos
- **Versiones menores**: cada 2–3 meses (si hay nuevas funcionalidades).
- **Versiones patch**: bajo demanda (errores críticos, seguridad).
- **Versiones mayores**: una vez al año (si hay cambios significativos).
### 2.4. Notas de Lanzamiento
Cada versión irá acompañada de un **CHANGELOG.md** con:
- Versión y fecha.
- Resumen de cambios (nuevas características, mejoras, correcciones).
- Migraciones necesarias (si aplica).
- Agradecimientos a contribuidores.
---
## 3. Ciclo de Vida de las Versiones
| Versión | Estado | Soporte | Duración estimada |
|---------|--------|---------|-------------------|
| Última versión menor | Activa | Correcciones de seguridad y errores críticos | Hasta próxima versión menor |
| Versión anterior (minor) | Mantenimiento | Solo correcciones de seguridad | 6 meses después de lanzar nueva minor |
| Versiones más antiguas | Obsoletas | Sin soporte | — |
**Política de obsolescencia**: Se recomienda a los usuarios actualizar a la última versión para recibir soporte y parches.
---
## 4. Gestión de Dependencias
### 4.1. Herramientas de Actualización
- **Dependabot** (GitHub): Escanea el repositorio diariamente y genera PRs para actualizar dependencias con vulnerabilidades conocidas.
- **Renovate** (alternativa): puede usarse para actualizaciones programadas y agrupadas.
### 4.2. Proceso de Actualización
1. **Dependencias directas** (Next.js, React, etc.):
   - Las actualizaciones menores y patch se revisan y fusionan automáticamente si pasan los tests.
   - Las actualizaciones mayores requieren aprobación manual y pruebas exhaustivas.
2. **Dependencias de desarrollo** (ESLint, Prettier, Jest, etc.):
   - Se actualizan en cada sprint, priorizando compatibilidad con el resto del stack.
3. **WebR**:
   - Es crítico: se sigue de cerca el repositorio oficial (`r-wasm/webr`) y se actualiza cuando hay mejoras de rendimiento o compatibilidad.
   - Se prueba en un entorno de staging antes de desplegar en producción.
4. **Paquetes R** (`rethinking`, `ellipse`, etc.):
   - Se revisan periódicamente las nuevas versiones en CRAN.
   - Se actualizan en el script de instalación de WebR (o en la imagen precompilada) si hay correcciones o nuevas funcionalidades.
### 4.3. Política de Seguridad
- **Vulnerabilidades críticas**: Se corrigen en un plazo máximo de 72 horas desde la notificación.
- **Dependencias obsoletas**: Se revisan trimestralmente y se planifica su actualización o reemplazo.
---
## 5. Actualización del Contenido del Libro
### 5.1. Tipos de Cambios en el Contenido
| Tipo | Ejemplo | Procedimiento |
|------|---------|---------------|
| **Corrección de errata** | Error tipográfico, fórmula incorrecta | Se modifica el MDX correspondiente en `app/[locale]/...` y se despliega en la próxima versión patch. |
| **Actualización de datos** | Nuevos datos en un ejemplo | Se actualiza el MDX o los scripts de generación. |
| **Nuevo capítulo o sección** | Se añade contenido adicional | Se genera un nuevo archivo MDX, se actualiza el índice (`chapters.json`) y se traduce al español. |
| **Nueva edición del libro** | Cambios estructurales | Se re-ejecuta el script de extracción (`generate-content.ts`) y se revisan las diferencias manualmente. |
### 5.2. Flujo de Actualización de Contenido
1. **Detección del cambio**: Se identifica la necesidad de actualizar el contenido (por feedback de usuarios, nueva edición del libro, etc.).
2. **Modificación del origen**: Si el cambio es estructural, se modifica el script de extracción; si es puntual, se edita directamente el MDX.
3. **Traducción**: Se genera la versión en español usando el script de traducción automática y se revisa manualmente.
4. **Pruebas**: Se verifica que el contenido renderice correctamente y que los bloques de código sigan funcionando.
5. **Despliegue**: Se lanza una nueva versión (patch o minor, según el alcance).
### 5.3. Control de Versiones del Contenido
- Cada archivo MDX tiene su propio historial en Git, lo que permite rastrear cambios.
- Se recomienda etiquetar las versiones del contenido (ej. `v1.0-content`) para facilitar la referencia.
---
## 6. Estrategia de Soporte
### 6.1. Canales de Soporte
| Canal | Propósito | Responsable |
|-------|-----------|-------------|
| **GitHub Issues** | Reporte de bugs, solicitudes de funcionalidad | Equipo de desarrollo |
| **Correo electrónico** | Consultas generales, contacto con el departamento | Product Owner |
| **Documentación** | Guías de uso, preguntas frecuentes | Docs Writer |
### 6.2. Niveles de Soporte
| Nivel | Tiempo de respuesta | Descripción |
|-------|---------------------|-------------|
| **Crítico** (sitio caído, WebR no funciona) | < 4 horas | Se activa el equipo on-call y se despliega hotfix. |
| **Alta** (funcionalidad rota pero con workaround) | < 24 horas | Se asigna un desarrollador para investigar y parchar. |
| **Normal** (bugs menores, mejoras) | < 5 días hábiles | Se prioriza en el próximo sprint. |
| **Baja** (sugerencias, preguntas) | < 15 días hábiles | Se evalúa para futuros sprints. |
### 6.3. Gestión de Bugs
1. **Reporte**: Se crea un issue en GitHub con la plantilla correspondiente.
2. **Triaje**: El equipo revisa y asigna prioridad y etiquetas.
3. **Asignación**: Se asigna a un desarrollador.
4. **Corrección**: Se desarrolla y se prueba en una rama `fix/`.
5. **Despliegue**: Se fusiona y se despliega en la próxima versión.
---
## 7. Monitorización y Alertas
### 7.1. Herramientas
| Herramienta | Propósito | Integración |
|-------------|-----------|-------------|
| **Vercel Analytics** | Core Web Vitals, tráfico, rendimiento | Integración nativa con Vercel |
| **Sentry** | Errores del lado del cliente y del servidor (si los hubiera) | `@sentry/nextjs` |
| **Uptime Monitoring** (ej. UptimeRobot) | Disponibilidad del sitio | Ping a la URL cada 5 minutos |
### 7.2. Alertas Críticas
- **Error 500 en producción** → notificación al equipo por correo/Slack.
- **Tasa de error de WebR > 5%** → alerta para investigar fallos en la ejecución.
- **LCP > 3 segundos** → revisar optimizaciones.
### 7.3. Revisión Periódica
- **Dashboards de rendimiento** se revisan semanalmente.
- **Logs de errores** se revisan mensualmente para identificar patrones.
---
## 8. Plan de Contingencia ante Fallos Críticos
### 8.1. Escenarios y Acciones
| Escenario | Acción Inmediata | Responsable |
|-----------|------------------|-------------|
| **WebR no carga en producción** | Deshabilitar temporalmente los botones de ejecución (feature flag) y mostrar mensaje de mantenimiento. | DevOps / Frontend |
| **Contenido mostrado incorrectamente** | Rollback a la versión anterior del MDX y despliegue rápido. | Frontend |
| **Ataque DDoS o sobrecarga** | Activar protección de Vercel/Cloudflare; escalar recursos. | DevOps |
| **Dependencia crítica con vulnerabilidad** | Actualizar inmediatamente y desplegar hotfix. | Equipo completo |
### 8.2. Procedimiento de Rollback
1. Identificar la última versión estable (tag en `main`).
2. Revertir los commits necesarios en `main` y etiquetar como `hotfix-vX.Y.Z`.
3. Desplegar inmediatamente a producción.
4. Investigar la causa raíz y planificar una solución definitiva.
---
## 9. Responsables y Roles
| Rol | Responsabilidad en Mantenimiento |
|-----|----------------------------------|
| **Product Owner** | Priorizar actualizaciones de contenido y mejoras; decidir lanzamientos. |
| **Arquitecto Técnico** | Supervisar la gestión de dependencias y la evolución de la arquitectura. |
| **Desarrollador Frontend** | Actualizar dependencias, corregir bugs, mantener el código. |
| **Desarrollador Backend (scripts)** | Mantener scripts de generación y traducción. |
| **QA Engineer** | Ejecutar pruebas de regresión y validar nuevas versiones. |
| **DevOps** (si aplica) | Gestionar monitorización, despliegues y alertas. |
| **Docs Writer** | Mantener documentación y CHANGELOG. |
---
## 10. Plan de Mantenimiento Programado
| Actividad | Frecuencia | Responsable |
|-----------|------------|-------------|
| Revisión de dependencias (Dependabot) | Diaria | Desarrollador Frontend |
| Revisión de vulnerabilidades | Semanal | Desarrollador Frontend |
| Revisión de contenido del libro (erratas) | Mensual | Product Owner / Experto en R |
| Pruebas de regresión completas | Cada release | QA Engineer |
| Auditoría de accesibilidad | Semestral | Diseñador UX/UI + QA |
| Revisión de rendimiento (Lighthouse) | Trimestral | Desarrollador Frontend |
---
## 11. Documentación y Registro de Cambios
- **CHANGELOG.md**: Registro detallado de cambios por versión.
- **DEPENDENCIAS.md**: Lista de dependencias principales y sus versiones mínimas requeridas.
- **CONTRIBUTING.md**: Guía para contribuir al proyecto (incluye procedimientos de actualización).
---
## 12. Mejora Continua
- Realizar retrospectivas trimestrales para evaluar la efectividad del mantenimiento.
- Actualizar este documento conforme evoluciona el proyecto.
- Mantener un diálogo con la comunidad de usuarios para priorizar mejoras.
---
**Aprobado por**: (Product Owner / Arquitecto)
**Última actualización**: 2025-06-26
**Versión del documento**: 1.0