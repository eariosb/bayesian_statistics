# RISK_MANAGEMENT.md — Matriz de Riesgos y Plan de Mitigación

---

## 1. Introducción

Este documento identifica, analiza y establece estrategias de mitigación para los riesgos que pueden afectar el éxito del proyecto **Statistical Rethinking Interactive**. La gestión proactiva de riesgos permite anticipar problemas, reducir su impacto y garantizar la continuidad del desarrollo y la operación de la plataforma.

El plan está alineado con la arquitectura definida en `CONTEXT_PROJECT.md`, el plan de sprints (`SPRINTS.md`), y el resto de la documentación operativa del proyecto.

---

## 2. Metodología

### 2.1. Clasificación de Riesgos

| Categoría | Descripción |
|-----------|-------------|
| **Técnicos** | Fallos en la infraestructura, herramientas o integraciones (WebR, Next.js, MDX, etc.). |
| **Contenido** | Problemas con la extracción, traducción o precisión del contenido educativo. |
| **Equipo** | Falta de disponibilidad, habilidades inadecuadas o conflictos en el equipo. |
| **Lanzamiento** | Problemas en la adopción, comunicación o feedback de usuarios. |
| **Legales / Privacidad** | Incumplimiento de derechos de autor, normativas de privacidad o licencias. |
| **Operacionales** | Fallos en el despliegue, monitoreo o respuesta a incidentes. |

### 2.2. Evaluación de Riesgos

Cada riesgo se evalúa en función de:

- **Probabilidad (P)**: Baja (1), Media (2), Alta (3).
- **Impacto (I)**: Bajo (1), Medio (2), Alto (3).
- **Nivel de Riesgo**: P × I → Bajo (1‑3), Medio (4‑6), Alto (7‑9).

### 2.3. Estrategias de Mitigación

- **Prevención**: Acciones para reducir la probabilidad de ocurrencia.
- **Contingencia**: Acciones para minimizar el impacto si ocurre.
- **Transferencia**: Externalizar el riesgo (ej. seguros, contratos).
- **Aceptación**: Asumir el riesgo si es bajo y no justifica acción.

---

## 3. Matriz de Riesgos

### 3.1. Riesgos Técnicos

| ID | Riesgo | Prob. | Impacto | Nivel | Mitigación (Prevención) | Contingencia | Responsable |
|----|--------|-------|---------|-------|--------------------------|--------------|-------------|
| T‑01 | **WebR no se carga o es incompatible en navegadores antiguos** | 2 | 3 | **Alto (6)** | - Probar en navegadores objetivo (Chrome, Firefox, Safari, Edge). <br>- Implementar detección de soporte WebAssembly y SharedArrayBuffer. <br>- Usar lazy loading y precarga. | - Mostrar mensaje claro con enlace a alternativas (RStudio Cloud). <br>- Desactivar botones de ejecución con feature flag. <br>- Proveer código R descargable para ejecución local. | Frontend |
| T‑02 | **Paquetes de R (`rethinking`) no son compatibles con WebR** | 3 | 3 | **Alto (9)** | - Sustituir `rethinking` por `brms` o `rstanarm`. <br>- Probar exhaustivamente la instalación de paquetes en WebR. <br>- Construir una imagen personalizada de WebR con paquetes preinstalados. | - Usar fallback con `brms` y validar ejemplos. <br>- Proveer explicaciones alternativas si un paquete no está disponible. <br>- Documentar limitaciones en la guía de usuario. | Experto en R / Frontend |
| T‑03 | **Timeout o bloqueo del navegador por ejecuciones largas de R** | 2 | 3 | **Alto (6)** | - Establecer timeout de 10 segundos en `CodeRunner`. <br>- Reducir iteraciones en ejemplos de MCMC (ej. `iter = 500`). <br>- Mostrar advertencias sobre complejidad del código. | - Mostrar mensaje de timeout con sugerencias para simplificar el código. <br>- Registrar evento de timeout para análisis. | Frontend |
| T‑04 | **Rendimiento deficiente (LCP, TTI) en móviles o conexiones lentas** | 2 | 2 | **Medio (4)** | - Optimizar imágenes con `next/image`. <br>- Usar lazy loading en componentes pesados. <br>- Configurar caché de WebR en IndexedDB. <br>- Realizar pruebas de rendimiento con Lighthouse en CI. | - Reducir tamaño de assets (imágenes, fuentes). <br>- Implementar un modo de "baja calidad" para móviles. <br>- Escalar recursos en Vercel (edge functions, etc.). | Frontend / DevOps |
| T‑05 | **Dependencias críticas (Next.js, WebR) con vulnerabilidades de seguridad** | 2 | 3 | **Alto (6)** | - Usar Dependabot para escaneo diario. <br>- Mantener actualizaciones programadas de dependencias (ver `MAINTENANCE.md`). <br>- Revisar boletines de seguridad de Next.js y WebR. | - Actualizar dependencia y desplegar hotfix. <br>- Si no hay parche, aislar o desactivar la funcionalidad afectada. | Desarrollador Frontend |
| T‑06 | **Fallos en la generación de contenido (scripts de extracción del PDF)** | 2 | 2 | **Medio (4)** | - Validar scripts con fragmentos del PDF. <br>- Mantener un conjunto de pruebas de integración. <br>- Usar expresiones regulares robustas y manejar casos borde. | - Revisar manualmente los MDX generados. <br>- Ajustar scripts y re-ejecutar. <br>- Tener un backup del texto extraído. | Desarrollador Backend |

### 3.2. Riesgos de Contenido

| ID | Riesgo | Prob. | Impacto | Nivel | Mitigación (Prevención) | Contingencia | Responsable |
|----|--------|-------|---------|-------|--------------------------|--------------|-------------|
| C‑01 | **Traducción automática al español con errores significativos** | 3 | 2 | **Medio (6)** | - Usar API con glosario de términos estadísticos. <br>- Revisar manualmente los primeros capítulos. <br>- Establecer un proceso de revisión por pares. | - Permitir correcciones manuales en los MDX. <br>- Habilitar un canal para que usuarios reporten errores de traducción. | Experto en R / Docs Writer |
| C‑02 | **Bloques de código R incorrectos o desactualizados** | 2 | 3 | **Alto (6)** | - Validar todos los ejemplos con `brms` o R estándar. <br>- Mantener un banco de pruebas de ejemplos. <br>- Actualizar ejemplos periódicamente. | - Publicar correcciones en la próxima versión (patch). <br>- Notificar a los usuarios sobre ejemplos corregidos. | Experto en R |
| C‑03 | **Fórmulas matemáticas mal renderizadas (KaTeX)** | 1 | 2 | **Bajo (2)** | - Usar sintaxis LaTeX estándar. <br>- Probar con `remark-math` y `rehype-katex`. <br>- Validar en build-time con pruebas de renderizado. | - Corregir la sintaxis en el MDX y re-desplegar. <br>- Si el problema es general, revisar configuración de KaTeX. | Frontend |

### 3.3. Riesgos de Equipo

| ID | Riesgo | Prob. | Impacto | Nivel | Mitigación (Prevención) | Contingencia | Responsable |
|----|--------|-------|---------|-------|--------------------------|--------------|-------------|
| E‑01 | **Baja disponibilidad de miembros clave (enfermedad, otros compromisos)** | 2 | 2 | **Medio (4)** | - Documentar procesos y código (ver `ONBOARDING.md`). <br>- Fomentar el cross‑training entre roles. <br>- Tener un plan de backup para cada rol crítico. | - Reasignar tareas entre el equipo. <br>- Si es necesario, externalizar temporalmente (consultoría). | Scrum Master |
| E‑02 | **Falta de experiencia en R/WebR** | 2 | 2 | **Medio (4)** | - Incluir formación específica en el plan de onboarding. <br>- Contar con un experto en R en el equipo o como asesor. <br>- Realizar sesiones de pair programming. | - Contratar asesoría externa puntual. <br>- Reducir el alcance de la integración de WebR (usar ejemplos más simples). | Product Owner |
| E‑03 | **Conflictos de comunicación o falta de alineación** | 2 | 2 | **Medio (4)** | - Realizar reuniones de sincronización diarias (stand‑up). <br>- Usar herramientas de gestión (GitHub Projects, Slack). <br>- Definir claramente roles y responsabilidades. | - Mediar en conflictos y reforzar canales de comunicación. <br>- Ajustar la metodología si es necesario. | Scrum Master |

### 3.4. Riesgos de Lanzamiento

| ID | Riesgo | Prob. | Impacto | Nivel | Mitigación (Prevención) | Contingencia | Responsable |
|----|--------|-------|---------|-------|--------------------------|--------------|-------------|
| L‑01 | **Baja adopción en el lanzamiento** | 2 | 3 | **Alto (6)** | - Realizar una campaña de comunicación previa (ver `LAUNCH_PLAN.md`). <br>- Contactar con embajadores académicos (profesores, departamentos). <br>- Tener una landing page atractiva. | - Intensificar la promoción en redes sociales y listas de correo. <br>- Ofrecer webinars y tutoriales. <br>- Solicitar feedback para mejorar la propuesta de valor. | Product Owner / Community Manager |
| L‑02 | **Feedback negativo masivo de usuarios** | 1 | 3 | **Medio (3)** | - Realizar pruebas beta con usuarios reales antes del lanzamiento. <br>- Establecer canales de feedback claros y rápidos. <br>- Priorizar mejoras basadas en feedback temprano. | - Comunicar públicamente un plan de acción. <br>- Lanzar una versión mejorada (patch) rápidamente. <br>- Realizar entrevistas para entender las causas. | Product Owner / UX |
| L‑03 | **Problemas de estabilidad en el día del lanzamiento** | 2 | 3 | **Alto (6)** | - Realizar pruebas de carga (simuladas). <br>- Tener un plan de rollback. <br>- Monitorear en tiempo real (Sentry, Vercel). | - Activar plan de contingencia (rollback, hotfix). <br>- Comunicar el incidente y la resolución a los usuarios. | DevOps / Frontend |

### 3.5. Riesgos Legales y de Privacidad

| ID | Riesgo | Prob. | Impacto | Nivel | Mitigación (Prevención) | Contingencia | Responsable |
|----|--------|-------|---------|-------|--------------------------|--------------|-------------|
| LG‑01 | **Infracción de derechos de autor del libro** | 1 | 3 | **Medio (3)** | - Utilizar solo extractos y ejemplos, bajo «fair use» / uso justo. <br>- Incluir atribución clara en todo el contenido. <br>- Consultar con asesor legal (si es necesario). | - Modificar o eliminar contenido que pudiera ser problemático. <br>- Buscar autorización explícita del editor (CRC Press). | Product Owner / Legal |
| LG‑02 | **Incumplimiento de GDPR o normativa de privacidad** | 1 | 3 | **Medio (3)** | - Implementar un banner de cookies con consentimiento. <br>- Anonimizar datos de analytics. <br>- Publicar una política de privacidad clara (`LEGAL.md`). | - Eliminar datos de usuarios que no hayan dado consentimiento. <br>- Revisar y ajustar la política de privacidad. | Product Owner / DevOps |

### 3.6. Riesgos Operacionales

| ID | Riesgo | Prob. | Impacto | Nivel | Mitigación (Prevención) | Contingencia | Responsable |
|----|--------|-------|---------|-------|--------------------------|--------------|-------------|
| O‑01 | **Caída del sitio (Vercel/Netlify)** | 1 | 3 | **Medio (3)** | - Usar un proveedor de hosting fiable (Vercel). <br>- Tener un plan de redundancia (CDN). <br>- Monitorear uptime con UptimeRobot. | - Contactar con soporte de Vercel. <br>- Restaurar desde backup si es necesario. <br>- Comunicar el incidente a los usuarios. | DevOps |
| O‑02 | **Fallo en el pipeline de CI/CD** | 2 | 2 | **Medio (4)** | - Mantener el pipeline simple y probado. <br>- Usar GitHub Actions con caché. <br>- Tener un plan de despliegue manual de emergencia. | - Desplegar manualmente desde el entorno local. <br>- Reparar el pipeline en el siguiente sprint. | DevOps |

---

## 4. Resumen de Riesgos por Nivel

| Nivel | Número de riesgos | IDs |
|-------|-------------------|-----|
| **Alto** | 6 | T‑01, T‑02, T‑03, T‑05, C‑02, L‑01, L‑03 |
| **Medio** | 10 | T‑04, T‑06, C‑01, E‑01, E‑02, E‑03, L‑02, LG‑01, LG‑02, O‑01, O‑02 |
| **Bajo** | 1 | C‑03 |

---

## 5. Plan de Acción para Riesgos de Nivel Alto

| ID | Plan de Mitigación Detallado | Hitos | Responsable | Plazo |
|----|------------------------------|-------|-------------|-------|
| **T‑02** | Sustituir `rethinking` por `brms` en todos los ejemplos. Realizar pruebas de compatibilidad en WebR. | Sprint 1: Identificar ejemplos. Sprint 2: Adaptar y probar. | Experto en R / Frontend | Fin del Sprint 2 |
| **T‑01** | Implementar detección de soporte y fallback. Probar en navegadores objetivo. | Sprint 2: Implementar detección. Sprint 3: Probar en múltiples navegadores. | Frontend | Fin del Sprint 3 |
| **T‑03** | Configurar timeout y optimizar ejemplos (reducir iteraciones). | Sprint 2: Implementar timeout. Sprint 3: Optimizar ejemplos. | Frontend / Experto en R | Fin del Sprint 3 |
| **L‑01** | Desarrollar campaña de comunicación y contactar con embajadores. | Sprint 4: Preparar materiales. Lanzamiento: Ejecutar campaña. | Product Owner / Community Manager | Previo al lanzamiento |
| **L‑03** | Realizar pruebas de carga y tener plan de rollback. Monitoreo en tiempo real. | Sprint 4: Configurar monitoreo y plan de rollback. | DevOps | Previo al lanzamiento |
| **C‑02** | Validar todos los ejemplos con `brms` y mantener un banco de pruebas. | Sprint 1‑3: Validación continua. | Experto en R | Antes del lanzamiento |

---

## 6. Monitoreo y Revisión de Riesgos

- **Revisión periódica**: La matriz de riesgos se revisará en cada reunión de planificación del sprint (cada 2 semanas).
- **Actualización**: Se añadirán nuevos riesgos y se actualizarán los existentes según la evolución del proyecto.
- **Indicadores de alerta**: 
  - Para T‑01: Aumento de errores de WebR en Sentry.
  - Para T‑03: Aumento de timeouts reportados en analytics.
  - Para L‑01: Bajo tráfico en el lanzamiento (monitoreo de Vercel Analytics).

---

## 7. Responsabilidades

| Rol | Responsabilidad en Gestión de Riesgos |
|-----|---------------------------------------|
| **Product Owner** | Priorizar la mitigación de riesgos en el backlog; comunicar riesgos a stakeholders. |
| **Scrum Master** | Facilitar la identificación y revisión de riesgos; asegurar que se tomen acciones. |
| **Arquitecto Técnico** | Supervisar riesgos técnicos y proponer soluciones. |
| **Todos los miembros** | Reportar nuevos riesgos y participar en la mitigación. |

---

## 8. Documentos Relacionados

- `CONTEXT_PROJECT.md`: Visión general y stack.
- `QA_PLAN.md`: Plan de pruebas (incluye pruebas de compatibilidad y rendimiento).
- `OPERATIONS.md`: Monitoreo y gestión de errores.
- `MAINTENANCE.md`: Gestión de dependencias y versionado.
- `LAUNCH_PLAN.md`: Estrategia de lanzamiento.

---

**Aprobado por**: (Product Owner / Director del Departamento)

**Última actualización**: 2025-06-26

**Versión del documento**: 1.0