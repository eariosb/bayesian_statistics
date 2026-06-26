import type { Locale } from '@/types'

const sectionContentEs: Record<string, string> = {
  '1.1':
    'Los modelos estadísticos son como gólems — criaturas poderosas que hacen exactamente lo que se les dice, pero sin sabiduría. Esta sección introduce la analogía y explica por qué los procedimientos estadísticos necesitan ingeniería cuidadosa.',
  '1.2':
    'Una crítica a la falsación popperiana ingenua en la ciencia. Las hipótesis no son modelos, y los modelos no son hipótesis. El capítulo argumenta a favor de un enfoque más matizado para la inferencia científica.',
  '1.3':
    'Tres herramientas para mejor ingeniería estadística: inferencia bayesiana, modelos multinivel y comparación de modelos mediante criterios de información. Estas forman la base del resto del libro.',
  '1.4':
    'Un resumen del Capítulo 1, recapitulando la analogía del gólem y las tres herramientas de ingeniería de golems.',
  '2.1':
    'La inferencia bayesiana como conteo de caminos a través de un jardín de datos que bifurcan. Cada observación elimina algunas posibilidades, y la posterior es proporcional al número de caminos consistentes.',
  '2.2':
    'Construyendo un modelo bayesiano paso a paso, usando el ejemplo del lanzamiento de globo. Desde una prior hasta una posterior a través de la verosimilitud.',
  '2.3':
    'Los tres componentes de un modelo bayesiano: la verosimilitud, los parámetros y la prior. Cada uno juega un papel distinto en la especificación del modelo.',
  '2.4':
    'Haciendo que el modelo funcione — calculando la posterior. Tres enfoques: aproximación por cuadrícula, aproximación cuadrática y MCMC.',
  '2.5': 'Un resumen del Capítulo 2 sobre mundos pequeños y mundos grandes.',
  '2.6': 'Problemas de práctica del Capítulo 2.',
  '3.1':
    'Muestreo de una posterior aproximada por cuadrícula para entender qué representa la distribución posterior.',
  '3.2':
    'Uso de muestras para resumir distribuciones posteriores — intervalos, estimaciones puntuales y verificaciones predictivas posteriores.',
  '3.3':
    'Uso de muestras para simular predicciones de la posterior, incluyendo distribuciones predictivas posteriores.',
  '3.4': 'Un resumen del Capítulo 3 sobre muestreo de lo imaginario.',
  '3.5': 'Problemas de práctica del Capítulo 3.',
  '4.1':
    'Por qué las distribuciones normales son normales — la distribución Gaussiana surge naturalmente al sumar muchas fluctuaciones independientes pequeñas.',
  '4.2':
    'Un lenguaje para describir modelos usando fórmulas de modelo, separando la verosimilitud del modelo lineal.',
  '4.3':
    'Un modelo Gaussiano de altura — ajustando una distribución normal simple a datos usando aproximación cuadrática.',
  '4.4':
    'Añadiendo una variable predictora al modelo — de un modelo de un solo parámetro a una regresión lineal con pendiente.',
  '4.5':
    'Regresión polinomial — modelando relaciones curvas con términos de orden superior.',
  '4.6': 'Un resumen del Capítulo 4 sobre modelos lineales.',
  '4.7': 'Problemas de práctica del Capítulo 4.',
  '5.1':
    'Asociación espuria — cuando relaciones bivariadas desaparecen o se invierten al controlar otras variables.',
  '5.2':
    'Relación enmascarada — cuando una asociación real está oculta por otra variable.',
  '5.3':
    'Cuando añadir variables perjudica — multicolinealidad y sesgo post-tratamiento.',
  '5.4':
    'Variables categóricas — manejo de predictores discretos con variables dummy y variables de índice.',
  '5.5':
    'Mínimos cuadrados ordinarios y la función lm — el enfoque frecuentista y su equivalente bayesiano.',
  '5.6': 'Un resumen del Capítulo 5 sobre modelos lineales multivariados.',
  '5.7': 'Problemas de práctica del Capítulo 5.',
  '6.1':
    'El problema con los parámetros — más parámetros no siempre significa mejores modelos. Sobreajuste y subajuste.',
  '6.2':
    'Teoría de la información y rendimiento del modelo — los fundamentos de los criterios de información.',
  '6.3':
    'Regularización — uso de priors para prevenir el sobreajuste y mejorar la predicción fuera de muestra.',
  '6.4':
    'Criterios de información — WAIC y PSIS como herramientas para comparación de modelos.',
  '6.5':
    'Uso de criterios de información para comparación y promediado de modelos.',
  '6.6':
    'Un resumen del Capítulo 6 sobre sobreajuste y criterios de información.',
  '6.7': 'Problemas de práctica del Capítulo 6.',
  '7.1':
    'Construyendo una interacción — cómo el efecto de una variable depende del valor de otra.',
  '7.2':
    'Simetría de la interacción lineal — las interacciones son simétricas, lo cual tiene importantes consecuencias interpretativas.',
  '7.3':
    'Interacciones continuas — interacciones entre variables continuas y su interpretación.',
  '7.4':
    'Interacciones en fórmulas de diseño — especificación de interacciones en la sintaxis de fórmulas de R.',
  '7.5': 'Un resumen del Capítulo 7 sobre interacciones.',
  '7.6': 'Problemas de práctica del Capítulo 7.',
  '8.1':
    'El buen Rey Markov y su reino insular — una introducción intuitiva a MCMC.',
  '8.2':
    'Markov Chain Monte Carlo — el algoritmo general para muestrear distribuciones posteriores.',
  '8.3':
    'HMC fácil con map2stan — Hamiltonian Monte Carlo con el paquete rethinking.',
  '8.4':
    'Cuidado y mantenimiento de tu cadena de Markov — diagnóstico de convergencia y solución de problemas.',
  '8.5': 'Un resumen del Capítulo 8 sobre MCMC.',
  '8.6': 'Problemas de práctica del Capítulo 8.',
  '9.1':
    'Entropía máxima — el principio que lleva a elegir distribuciones que son menos sorprendentes.',
  '9.2':
    'Modelos lineales generalizados — extendiendo el modelo lineal a resultados no Gaussianos.',
  '9.3':
    'Priors de entropía máxima — uso del principio de entropía máxima para elegir distribuciones a priori.',
  '9.4': 'Un resumen del Capítulo 9 sobre entropía y GLMs.',
  '10.1':
    'Regresión binomial — modelando resultados binarios y binomiales con enlaces logit.',
  '10.2':
    'Regresión Poisson — modelando datos de conteo con la distribución Poisson.',
  '10.3':
    'Otras regresiones de conteo — binomial negativa, inflada con ceros y modelos hurdle.',
  '10.4': 'Un resumen del Capítulo 10 sobre conteo y clasificación.',
  '10.5': 'Problemas de práctica del Capítulo 10.',
  '11.1':
    'Resultados categóricos ordenados — modelando datos ordinales con modelos de enlace acumulativo.',
  '11.2':
    'Resultados inflados con ceros — modelos de mezcla para datos con exceso de ceros.',
  '11.3':
    'Resultados sobredispersos — usando mezclas beta-binomial y gamma-Poisson.',
  '11.4': 'Un resumen del Capítulo 11 sobre monstruos y mezclas.',
  '11.5': 'Problemas de práctica del Capítulo 11.',
  '12.1':
    'Ejemplo: Renacuajos multinivel — una introducción a interceptos variables con los datos de renacuajos.',
  '12.2':
    'Efectos variables y el balance subajuste/sobreajuste — cómo el pooling parcial mejora las estimaciones.',
  '12.3': 'Más de un tipo de cluster — efectos aleatorios cruzados y anidados.',
  '12.4':
    'Predicciones posteriores multinivel — generando predicciones de modelos multinivel.',
  '12.5': 'Un resumen del Capítulo 12 sobre modelos multinivel.',
  '12.6': 'Problemas de práctica del Capítulo 12.',
  '13.1':
    'Pendientes variables por construcción — extendiendo interceptos variables a pendientes variables.',
  '13.2':
    'Ejemplo: Decisiones de admisión y género — un modelo de pendientes variables con datos de UC Berkeley.',
  '13.3':
    'Ejemplo: Chimpancés cruzados — pendientes variables con múltiples factores de agrupación.',
  '13.4':
    'Categorías continuas y el proceso Gaussiano — modelando correlaciones espaciales y temporales.',
  '13.5': 'Un resumen del Capítulo 13 sobre aventuras en covarianza.',
  '13.6': 'Problemas de práctica del Capítulo 13.',
  '14.1':
    'Error de medición — incorporando incertidumbre en variables predictoras al modelo.',
  '14.2':
    'Datos faltantes — imputación bayesiana de valores perdidos dentro del modelo.',
  '14.3':
    'Un resumen del Capítulo 14 sobre datos faltantes y otras oportunidades.',
  '14.4': 'Problemas de práctica del Capítulo 14.',
}

export function getSectionContentEs(section: string): string | undefined {
  return sectionContentEs[section]
}

export function hasSectionContentEs(section: string): boolean {
  return section in sectionContentEs
}

export function getSectionContent(
  section: string,
  locale: Locale,
  enContent: string
): string {
  if (locale === 'es') {
    return sectionContentEs[section] ?? enContent
  }
  return enContent
}
