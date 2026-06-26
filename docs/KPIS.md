# KPIS.md — Métricas de Éxito Cuantitativas

---

## 1. Introducción

Este documento define los Indicadores Clave de Desempeño (KPIs) cuantitativos para el proyecto **Statistical Rethinking Interactive**. Estos KPIs permitirán medir el éxito de la plataforma, guiar las decisiones de mejora continua y evaluar el retorno de inversión (académico y técnico) del proyecto.

Los KPIs están alineados con los objetivos estratégicos del proyecto y se dividen en las siguientes categorías:

- **Adopción y alcance**: ¿Cuántas personas utilizan la plataforma?
- **Engagement y uso**: ¿Cómo interactúan los usuarios con el contenido y las funcionalidades?
- **Rendimiento técnico**: ¿La plataforma es rápida y estable?
- **Calidad del contenido**: ¿El contenido es preciso y útil?
- **Satisfacción del usuario**: ¿Los usuarios están satisfechos y recomiendan la plataforma?
- **Impacto educativo**: ¿Los usuarios están aprendiendo?

---

## 2. Resumen de KPIs por Categoría

| Categoría | KPI | Objetivo (Meta) | Periodicidad | Responsable |
|-----------|-----|-----------------|--------------|-------------|
| **Adopción** | Usuarios únicos mensuales (MAU) | > 500 en el primer mes, > 1000 a los 6 meses | Mensual | Product Owner |
| **Adopción** | Usuarios registrados (si aplica) | > 100 en el primer mes | Mensual | Product Owner |
| **Adopción** | Países de origen | > 10 países en el primer trimestre | Trimestral | Product Owner |
| **Engagement** | Páginas por sesión | > 3 páginas por sesión | Mensual | Product Owner |
| **Engagement** | Tasa de ejecución de código | > 60% de los usuarios que ven un bloque ejecutan código | Mensual | Product Owner |
| **Engagement** | Tiempo promedio por sesión | > 5 minutos | Mensual | Product Owner |
| **Engagement** | Tasa de retención (usuarios que vuelven a los 7 días) | > 20% | Mensual | Product Owner |
| **Rendimiento** | Tiempo de carga de página (LCP) | < 2.5s en móvil, < 1.5s en escritorio | Mensual | DevOps / Frontend |
| **Rendimiento** | Time to Interactive (TTI) | < 3.5s en móvil | Mensual | DevOps / Frontend |
| **Rendimiento** | Tasa de error de WebR | < 2% de ejecuciones fallidas | Mensual | Frontend |
| **Rendimiento** | Uptime | ≥ 99.9% | Mensual | DevOps |
| **Calidad** | Número de bugs críticos (P0/P1) abiertos | ≤ 2 | Quincenal | QA Engineer |
| **Calidad** | Tiempo medio de resolución de bugs críticos (MTTR) | < 4 horas | Mensual | QA Engineer |
| **Calidad** | Tasa de éxito de las pruebas E2E | 100% en CI | Cada PR | QA Engineer |
| **Satisfacción** | Net Promoter Score (NPS) | ≥ 50 | Trimestral | Product Owner / UX |
| **Satisfacción** | Calificación promedio de usabilidad (escala 1‑5) | ≥ 4.5 | Trimestral | Product Owner / UX |
| **Satisfacción** | Tasa de respuesta a encuestas | > 10% de los usuarios activos | Trimestral | Product Owner / UX |
| **Impacto** | Tasa de finalización de secciones | > 70% de los usuarios que comienzan una sección la completan | Mensual | Product Owner |
| **Impacto** | Incremento en auto-evaluación de conocimientos (pre/post) | > 20% de mejora | Semestral | Experto en R |
| **Impacto** | Número de referencias académicas (citas, enlaces, etc.) | > 5 en el primer año | Anual | Product Owner |

---

## 3. Detalle de KPIs

### 3.1. Adopción y Alcance

#### KPI 1: Usuarios únicos mensuales (MAU)

- **Definición**: Número de visitantes únicos a la plataforma en un mes calendario.
- **Fuente de datos**: Vercel Analytics / Google Analytics.
- **Objetivo**: > 500 en el primer mes, > 1000 a los 6 meses.
- **Justificación**: Indica el nivel de interés inicial y el crecimiento de la base de usuarios.

#### KPI 2: Usuarios registrados (si se implementa registro)

- **Definición**: Número de usuarios que crean una cuenta en la plataforma.
- **Fuente de datos**: Base de datos de usuarios (si se implementa).
- **Objetivo**: > 100 en el primer mes.
- **Justificación**: Los usuarios registrados son más propensos a regresar y a proporcionar feedback.

#### KPI 3: Países de origen

- **Definición**: Número de países diferentes desde los que se accede a la plataforma.
- **Fuente de datos**: Vercel Analytics / Google Analytics.
- **Objetivo**: > 10 países en el primer trimestre.
- **Justificación**: Mide el alcance geográfico y la relevancia internacional.

---

### 3.2. Engagement y Uso

#### KPI 4: Páginas por sesión

- **Definición**: Número promedio de páginas visitadas por sesión.
- **Fuente de datos**: Google Analytics.
- **Objetivo**: > 3 páginas por sesión.
- **Justificación**: Un mayor número de páginas por sesión indica un mayor interés y exploración del contenido.

#### KPI 5: Tasa de ejecución de código

- **Definición**: Porcentaje de usuarios que ven un bloque de código R y ejecutan al menos uno.
- **Fuente de datos**: Eventos personalizados de analytics.
- **Objetivo**: > 60%.
- **Justificación**: La ejecución de código es la funcionalidad principal interactiva; una alta tasa indica que los usuarios están aprovechando la interactividad.

#### KPI 6: Tiempo promedio por sesión

- **Definición**: Tiempo medio que los usuarios pasan en la plataforma por sesión.
- **Fuente de datos**: Google Analytics.
- **Objetivo**: > 5 minutos.
- **Justificación**: Un tiempo prolongado indica que el contenido es atractivo y que los usuarios están inmersos en el aprendizaje.

#### KPI 7: Tasa de retención (usuarios que vuelven a los 7 días)

- **Definición**: Porcentaje de usuarios que regresan a la plataforma dentro de los 7 días siguientes a su primera visita.
- **Fuente de datos**: Google Analytics (cohortes).
- **Objetivo**: > 20%.
- **Justificación**: Una alta retención indica que los usuarios encuentran valor y continúan usando la plataforma.

---

### 3.3. Rendimiento Técnico

#### KPI 8: Tiempo de carga de página (LCP)

- **Definición**: Largest Contentful Paint (métrica de Core Web Vitals).
- **Fuente de datos**: Vercel Analytics / Lighthouse.
- **Objetivo**: < 2.5s en móvil, < 1.5s en escritorio.
- **Justificación**: La velocidad de carga impacta directamente la experiencia de usuario y la tasa de rebote.

#### KPI 9: Time to Interactive (TTI)

- **Definición**: Tiempo hasta que la página es completamente interactiva.
- **Fuente de datos**: Lighthouse / Web Vitals.
- **Objetivo**: < 3.5s en móvil.
- **Justificación**: Los usuarios deben poder interactuar (ejecutar código, navegar) rápidamente.

#### KPI 10: Tasa de error de WebR

- **Definición**: Porcentaje de ejecuciones de código R que fallan (por timeout, error de paquete, etc.) sobre el total de ejecuciones intentadas.
- **Fuente de datos**: Eventos personalizados de analytics (éxito/error).
- **Objetivo**: < 2%.
- **Justificación**: Una baja tasa de error garantiza que la funcionalidad principal sea fiable.

#### KPI 11: Uptime

- **Definición**: Porcentaje de tiempo que la plataforma está disponible (sin errores 5xx).
- **Fuente de datos**: Vercel / UptimeRobot.
- **Objetivo**: ≥ 99.9%.
- **Justificación**: La disponibilidad es crítica para la confianza del usuario.

---

### 3.4. Calidad del Software

#### KPI 12: Número de bugs críticos (P0/P1) abiertos

- **Definición**: Bugs de prioridad P0 (crítico) o P1 (alto) que aún no han sido resueltos.
- **Fuente de datos**: GitHub Issues (etiquetas `P0` y `P1`).
- **Objetivo**: ≤ 2 bugs críticos abiertos en cualquier momento.
- **Justificación**: Mantener un bajo número de bugs críticos asegura la estabilidad del producto.

#### KPI 13: Tiempo medio de resolución de bugs críticos (MTTR)

- **Definición**: Tiempo promedio desde que se reporta un bug crítico hasta que se despliega la solución en producción.
- **Fuente de datos**: GitHub Issues y despliegues.
- **Objetivo**: < 4 horas.
- **Justificación**: Una respuesta rápida a los bugs críticos minimiza el impacto en los usuarios.

#### KPI 14: Tasa de éxito de las pruebas E2E

- **Definición**: Porcentaje de ejecuciones exitosas de la suite de pruebas E2E en el pipeline de CI.
- **Fuente de datos**: GitHub Actions (Playwright).
- **Objetivo**: 100% en cada ejecución.
- **Justificación**: Garantiza que los flujos críticos no se rompen con nuevos cambios.

---

### 3.5. Satisfacción del Usuario

#### KPI 15: Net Promoter Score (NPS)

- **Definición**: Pregunta: "¿Qué probabilidad hay de que recomiendes esta plataforma a un colega?" (escala 0‑10). NPS = %Promotores (9‑10) - %Detractores (0‑6).
- **Fuente de datos**: Encuesta post‑uso (dentro de la app o por correo).
- **Objetivo**: ≥ 50.
- **Justificación**: El NPS es un indicador estándar de lealtad y satisfacción general.

#### KPI 16: Calificación promedio de usabilidad

- **Definición**: Preguntas sobre facilidad de uso, claridad del contenido, utilidad de la interactividad (escala 1‑5).
- **Fuente de datos**: Encuesta de satisfacción.
- **Objetivo**: ≥ 4.5 sobre 5.
- **Justificación**: Alta satisfacción con la experiencia de usuario.

#### KPI 17: Tasa de respuesta a encuestas

- **Definición**: Porcentaje de usuarios activos que responden las encuestas de satisfacción.
- **Fuente de datos**: Herramienta de encuestas (Typeform, Google Forms).
- **Objetivo**: > 10% de los usuarios activos.
- **Justificación**: Una tasa de respuesta adecuada garantiza que el feedback sea representativo.

---

### 3.6. Impacto Educativo

#### KPI 18: Tasa de finalización de secciones

- **Definición**: Porcentaje de usuarios que comienzan una sección y llegan al final de la misma (medido por scroll o navegación a la siguiente sección).
- **Fuente de datos**: Google Analytics (eventos de scroll / navegación).
- **Objetivo**: > 70%.
- **Justificación**: Una alta tasa de finalización indica que el contenido es atractivo y comprensible.

#### KPI 19: Incremento en auto‑evaluación de conocimientos

- **Definición**: Diferencia entre la autoevaluación pre‑uso y post‑uso (escala 1‑5 o 1‑10) en cuanto a comprensión de conceptos bayesianos.
- **Fuente de datos**: Encuesta pre‑ y post‑uso (opcional).
- **Objetivo**: > 20% de mejora.
- **Justificación**: Mide directamente el impacto educativo de la plataforma.

#### KPI 20: Número de referencias académicas

- **Definición**: Número de citas académicas, enlaces desde blogs educativos, referencias en cursos, etc., que mencionen o utilicen la plataforma.
- **Fuente de datos**: Google Scholar, búsquedas web, contacto con docentes.
- **Objetivo**: > 5 en el primer año.
- **Justificación**: Indica la adopción y reconocimiento en el ámbito académico.

---

## 4. Herramientas de Medición

| KPI | Herramienta | Método |
|-----|-------------|--------|
| MAU, páginas por sesión, tiempo por sesión, retención | Google Analytics / Vercel Analytics | Dashboards y reportes programados |
| Tasa de ejecución de código, tasa de error de WebR | Eventos personalizados (gtag) + Vercel Analytics | Seguimiento de eventos |
| LCP, TTI | Vercel Speed Insights / Lighthouse | Monitoreo continuo |
| Uptime | UptimeRobot / Vercel Status | Alertas y reportes |
| Bugs y MTTR | GitHub Issues + GitHub Actions | Tablero de issues y despliegues |
| NPS, usabilidad, auto‑evaluación | Typeform / Google Forms + correo | Encuestas periódicas |
| Referencias académicas | Google Scholar, búsquedas manuales | Revisión trimestral |

---

## 5. Frecuencia de Revisión y Reporte

| KPI | Frecuencia de revisión | Reporte a |
|-----|------------------------|-----------|
| MAU, engagement, rendimiento | Mensual | Product Owner, Equipo |
| Bugs y calidad | Quincenal | Equipo de desarrollo |
| NPS, usabilidad | Trimestral | Product Owner, Stakeholders |
| Impacto educativo (auto‑evaluación, referencias) | Semestral / Anual | Product Owner, Departamento |

**Formato de reporte**: Se generará un dashboard en Google Data Studio (o Looker Studio) que integre las métricas clave, y un informe mensual en formato Markdown (en el repositorio) con análisis y acciones propuestas.

---

## 6. Plan de Acción ante Desviaciones

| KPI | Desviación | Acción |
|-----|------------|--------|
| MAU | Por debajo del objetivo | Reforzar campañas de comunicación, contactar a embajadores académicos, mejorar SEO. |
| Tasa de ejecución de código | Baja | Revisar UX del botón de ejecución, añadir ejemplos más atractivos, mejorar tiempos de carga de WebR. |
| LCP | > umbral | Optimizar imágenes, reducir tamaño de JS, implementar lazy loading de componentes pesados. |
| NPS | Bajo | Realizar entrevistas a usuarios, identificar puntos de dolor, priorizar mejoras en UX. |
| Bugs críticos | > 2 abiertos | Dedicar el próximo sprint exclusivamente a la corrección de bugs. |

---

## 7. Documentos Relacionados

- `CONTEXT_PROJECT.md`: Visión general y objetivos del proyecto.
- `QA_PLAN.md`: Plan de pruebas de rendimiento y calidad.
- `OPERATIONS.md`: Monitoreo y gestión de errores.
- `LAUNCH_PLAN.md`: Estrategia de lanzamiento y comunicación.

---

**Aprobado por**: (Product Owner / Director del Departamento)

**Última actualización**: 2025-06-26

**Versión del documento**: 1.0