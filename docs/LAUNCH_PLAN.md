# LAUNCH_PLAN.md — Estrategia de Lanzamiento, Comunicación y Feedback de Usuarios
---
## 1. Introducción
Este documento define la estrategia integral para el lanzamiento de **Statistical Rethinking Interactive**, una plataforma educativa interactiva para el aprendizaje de la estadística bayesiana. El plan cubre las fases de lanzamiento, los canales de comunicación, la recogida de feedback de los usuarios y el seguimiento post‑lanzamiento.
El objetivo es garantizar una **adopción fluida, una comunicación efectiva y una mejora continua** basada en las necesidades reales de los usuarios (estudiantes, investigadores y docentes del Departamento de Estadística y de la comunidad académica en general).
---
## 2. Fases de Lanzamiento
### 2.1. Fase 0: Pre‑lanzamiento (Sprint 4, semanas 1‑2)
**Objetivo**: Validar la aplicación con un grupo reducido de usuarios internos y preparar los materiales de comunicación.
**Actividades**:
- **Pruebas de usuario internas**:
  - Invitar a 5‑10 estudiantes y profesores del Departamento de Estadística.
  - Realizar sesiones de uso guiado y recoger feedback estructurado.
  - Identificar y corregir bugs críticos antes del lanzamiento público.
- **Preparación de materiales**:
  - Redactar comunicados de prensa, publicaciones para redes sociales y correos electrónicos.
  - Crear una página de aterrizaje (landing page) con descripción, características y enlace de acceso.
  - Preparar tutoriales en vídeo (cortos) para las funcionalidades clave.
- **Configuración de canales de feedback**:
  - Activar el sistema de issues de GitHub para reportes públicos.
  - Configurar un formulario de feedback en la aplicación (ej. usando Typeform o integración con Google Forms).
  - Establecer el canal de Slack/Teams para comunicación interna.
### 2.2. Fase 1: Lanzamiento Beta (Sprint 4, semana 3)
**Objetivo**: Lanzar la aplicación en un entorno controlado para un público más amplio (beta cerrada).
**Actividades**:
- **Despliegue en producción** (URL pública, pero con restricción de acceso mediante invitación o registro).
- **Invitación a usuarios**:
  - Estudiantes de cursos de estadística bayesiana (pregrado y posgrado).
  - Investigadores del departamento y de otras facultades.
  - Miembros de comunidades de R y estadística (vía mailing lists).
- **Recogida de feedback estructurado**:
  - Encuesta post‑uso (NPS, satisfacción, problemas encontrados).
  - Seguimiento de errores en Sentry y logs de Vercel.
- **Iteración rápida**:
  - Corrección de bugs de alta prioridad en sprints de 1 semana.
### 2.3. Fase 2: Lanzamiento Público (Sprint 4, semana 4‑5)
**Objetivo**: Lanzamiento abierto a todo el público.
**Actividades**:
- **Anuncio oficial**:
  - Publicación en el sitio web del Departamento de Estadística.
  - Comunicado en redes sociales (Twitter/X, LinkedIn, grupos de Facebook de estadística y R).
  - Envío de correo electrónico a listas de distribución académicas (ej. R‑help, estadística en América Latina).
- **Webinar de lanzamiento**:
  - Sesión en vivo (grabada) mostrando las funcionalidades y respondiendo preguntas.
- **Alianzas**:
  - Contactar con comunidades de R (R-Ladies, R Users Groups) para difundir.
  - Enviar la herramienta a blogs y sitios de referencia (R-bloggers, etc.).
### 2.4. Fase 3: Post‑lanzamiento (meses 1‑3)
**Objetivo**: Consolidar la base de usuarios, recoger feedback continuo y planificar mejoras.
**Actividades**:
- **Análisis de uso**:
  - Monitorear métricas de Vercel Analytics y Google Analytics (páginas más visitadas, tasa de ejecución de código, etc.).
  - Identificar secciones con alta tasa de abandono o errores.
- **Comunidad**:
  - Crear un canal de discusión (GitHub Discussions o foro) para que los usuarios compartan experiencias y dudas.
  - Publicar casos de uso y ejemplos adicionales.
- **Mejora continua**:
  - Priorizar las sugerencias más votadas y planificar sprints de mantenimiento.
  - Actualizar el contenido periódicamente según nuevas ediciones del libro.
---
## 3. Canales de Comunicación
| Canal | Propósito | Responsable |
|-------|-----------|-------------|
| **Web del Departamento** | Anuncio oficial y enlace permanente | Product Owner / Departamento |
| **Redes sociales** (Twitter, LinkedIn) | Difusión masiva y actualizaciones | Community Manager (si existe) |
| **Listas de correo** (R‑help, etc.) | Anuncio a comunidades especializadas | Product Owner |
| **Webinar / YouTube** | Demostración en vivo y tutoriales | Desarrolladores / Expertos en R |
| **GitHub** | Reporte de bugs, solicitudes de funcionalidad, documentación | Equipo de desarrollo |
| **Formulario de feedback** (en la app) | Recogida de impresiones de usuarios | Product Owner / UX |
| **Slack/Teams** | Comunicación interna y con beta testers | Scrum Master |
---
## 4. Mensajes Clave
- **Propuesta de valor**: Aprende estadística bayesiana con teoría, ejemplos interactivos y código R ejecutable en el navegador, sin necesidad de instalar nada.
- **Público objetivo**: Estudiantes, investigadores y profesionales de ciencias sociales y naturales.
- **Diferenciadores**:
  - Ejecución de código R en el navegador (WebR).
  - Contenido bilingüe (inglés/español).
  - Navegación intuitiva y accesible.
  - Basado en el aclamado libro de Richard McElreath.
- **Llamada a la acción**: “Explora, ejecuta, aprende. Visita ahora [URL]”.
---
## 5. Feedback de Usuarios
### 5.1. Canales de Recogida
- **Formulario integrado** (dentro de la app): con preguntas sobre satisfacción, facilidad de uso y sugerencias.
- **Encuestas periódicas** (por correo): enviadas a usuarios registrados (si se implementa registro).
- **GitHub Issues**: para reportes técnicos y solicitudes de funcionalidad.
- **Entrevistas en profundidad**: con usuarios clave (profesores, investigadores) para entender necesidades a largo plazo.
### 5.2. Métricas de Feedback
| Métrica | Objetivo | Método |
|---------|----------|--------|
| **NPS (Net Promoter Score)** | ≥ 50 | Encuesta post‑uso |
| **Tasa de finalización de tutorial** | > 80% | Analytics |
| **Número de issues reportados** | > 10 en el primer mes | GitHub |
| **Satisfacción general** | ≥ 4.5/5 | Encuesta |
### 5.3. Ciclo de Procesamiento
1. **Recogida**: Feedback recibido a través de los canales.
2. **Clasificación**: Bug, mejora, sugerencia, pregunta.
3. **Priorización**: Se evalúa impacto y esfuerzo.
4. **Planificación**: Se incluye en el backlog del siguiente sprint.
5. **Comunicación**: Se informa al usuario de la resolución (si procede).
---
## 6. Plan de Comunicación Post‑Lanzamiento
| Actividad | Frecuencia | Responsable |
|-----------|------------|-------------|
| **Newsletter mensual** | Mensual | Product Owner |
| **Publicación de casos de uso** | Trimestral | Expertos en R |
| **Webinars de actualización** | Trimestral | Equipo de desarrollo |
| **Encuesta de satisfacción** | Trimestral | Product Owner / UX |
| **Anuncio de nuevas versiones** | En cada release | Equipo de desarrollo |
---
## 7. Cronograma (Estimado)
| Hito | Fecha estimada | Responsable |
|------|----------------|-------------|
| Fin del Sprint 4 (versión estable) | Semana 10 | Equipo completo |
| Lanzamiento Beta (invitación) | Semana 11 | Product Owner / DevOps |
| Lanzamiento Público | Semana 12 | Product Owner |
| Webinar de lanzamiento | Semana 12‑13 | Expertos en R / Equipo |
| Primer informe de feedback | Semana 14 | Product Owner / QA |
| Actualización v1.1 (primeras mejoras) | Semana 16 | Equipo de desarrollo |
---
## 8. Responsables
| Rol | Responsabilidad en Lanzamiento |
|-----|--------------------------------|
| **Product Owner** | Definir alcance del lanzamiento, priorizar feedback, coordinar comunicación. |
| **Scrum Master** | Facilitar sprints y asegurar que los issues post‑lanzamiento se gestionen. |
| **Desarrolladores** | Implementar correcciones y mejoras; preparar demos. |
| **QA Engineer** | Validar la estabilidad antes del lanzamiento y tras cada actualización. |
| **Experto en R/Estadística** | Validar ejemplos y preparar contenido para webinars. |
| **Diseñador UX/UI** | Asegurar que el feedback de usabilidad se traduzca en mejoras. |
| **Community Manager** (opcional) | Gestionar redes sociales y listas de correo. |
---
## 9. Indicadores de Éxito del Lanzamiento
- [ ] Número de usuarios únicos en el primer mes > 500.
- [ ] Tasa de ejecución de código > 80% (de los usuarios que ven un bloque de código).
- [ ] Tasa de retención (visitas repetidas) > 30% a los 30 días.
- [ ] NPS ≥ 50 en la primera encuesta.
- [ ] Cero incidentes críticos (P0) en las primeras 2 semanas.
- [ ] Al menos 10 comentarios/sugerencias de mejora recibidos.
---
## 10. Plan de Contingencia
| Riesgo | Acción |
|--------|--------|
| **Baja adopción en el lanzamiento** | Intensificar campaña de comunicación, contactar con embajadores (profesores). |
| **Problemas de estabilidad** | Activar plan de rollback y priorizar hotfixes. |
| **Feedback negativo masivo** | Realizar análisis rápido de causas y comunicar un plan de mejora. |
| **Saturación del servidor (si aplica)** | Escalar recursos en Vercel y optimizar assets. |
---
## 11. Documentos Relacionados
- `CONTEXT_PROJECT.md`: Visión general y stack.
- `SPRINTS.md`: Plan de desarrollo y entregables.
- `QA_PLAN.md`: Pruebas de calidad.
- `OPERATIONS.md`: Monitoreo y gestión de errores.
---
**Aprobado por**: (Product Owner / Director del Departamento)
**Última actualización**: 2025-06-26
**Versión del documento**: 1.0