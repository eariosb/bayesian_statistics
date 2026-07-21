export interface Homework {
  id: string
  track: 'A' | 'B'
  week: number
  title: string
  titleEs: string
  description: string
  descriptionEs: string
  chapters: number[]
  hasSolution: boolean
}

export const homeworks: Homework[] = [
  {
    id: 'A01',
    track: 'A',
    week: 1,
    title: 'Introduction & Golems',
    titleEs: 'Introducción y Golems',
    description: 'Statistical models as golems, causal inference basics',
    descriptionEs: 'Modelos estadísticos como golems, inferencia causal básica',
    chapters: [1],
    hasSolution: false,
  },
  {
    id: 'A02',
    track: 'A',
    week: 2,
    title: 'Garden of Forking Data',
    titleEs: 'Jardín de los Caminos que Bifurcan',
    description:
      'Bayesian updating, grid approximation, posterior distributions',
    descriptionEs:
      'Actualización bayesiana, aproximación por cuadrícula, distribuciones posteriores',
    chapters: [2, 3],
    hasSolution: true,
  },
  {
    id: 'A03',
    track: 'A',
    week: 3,
    title: 'Geocentric Models',
    titleEs: 'Modelos Geocéntricos',
    description: 'Linear regression, Gaussian models, posterior prediction',
    descriptionEs: 'Regresión lineal, modelos gaussianos, predicción posterior',
    chapters: [4],
    hasSolution: true,
  },
  {
    id: 'A04',
    track: 'A',
    week: 4,
    title: 'Categories & Causes',
    titleEs: 'Categorías y Causas',
    description: 'Multivariate regression, causal diagrams, confounding',
    descriptionEs: 'Regresión multivariada, diagramas causales, confounding',
    chapters: [5],
    hasSolution: false,
  },
  {
    id: 'A05',
    track: 'A',
    week: 5,
    title: 'Estimands and Estiplans',
    titleEs: 'Estimandos y Estiplanes',
    description:
      'Overfitting, regularization, information criteria, causal estimation',
    descriptionEs:
      'Sobreajuste, regularización, criterios de información, estimación causal',
    chapters: [6],
    hasSolution: true,
  },
  {
    id: 'A06',
    track: 'A',
    week: 6,
    title: 'Elemental Confounds',
    titleEs: 'Confounders Elementales',
    description: 'Interactions, mediation, post-treatment bias',
    descriptionEs: 'Interacciones, mediación, sesgo post-tratamiento',
    chapters: [7],
    hasSolution: false,
  },
  {
    id: 'A07',
    track: 'A',
    week: 7,
    title: 'Good and Bad Controls',
    titleEs: 'Controles Buenos y Malos',
    description: 'MCMC, Hamiltonian Monte Carlo, model diagnostics',
    descriptionEs: 'MCMC, Hamiltonian Monte Carlo, diagnóstico de modelos',
    chapters: [8],
    hasSolution: false,
  },
  {
    id: 'A08',
    track: 'A',
    week: 8,
    title: 'Modeling Events',
    titleEs: 'Modelando Eventos',
    description: 'GLMs, binomial and Poson regression, maximum entropy',
    descriptionEs: 'GLMs, regresión binomial y Poisson, entropía máxima',
    chapters: [9, 10],
    hasSolution: false,
  },
  {
    id: 'A09',
    track: 'A',
    week: 9,
    title: 'Monsters and Mixtures',
    titleEs: 'Monstruos y Mezclas',
    description: 'Ordered categorical, zero-inflated, over-dispersed outcomes',
    descriptionEs: 'Categóricos ordinales, inflación de ceros, sobredispersión',
    chapters: [11],
    hasSolution: false,
  },
  {
    id: 'B01',
    track: 'B',
    week: 1,
    title: 'Multilevel Models',
    titleEs: 'Modelos Multinivel',
    description:
      'Varying effects, partial pooling, nested and crossed clusters',
    descriptionEs:
      'Efectos variables, pooling parcial, clusters anidados y cruzados',
    chapters: [12],
    hasSolution: true,
  },
  {
    id: 'B02',
    track: 'B',
    week: 2,
    title: 'Multilevel Model Expansion',
    titleEs: 'Expansión de Modelos Multinivel',
    description: 'Varying slopes, covariance, Gaussian processes',
    descriptionEs: 'Pendientes variables, covarianza, procesos Gaussianos',
    chapters: [13],
    hasSolution: true,
  },
  {
    id: 'B03',
    track: 'B',
    week: 3,
    title: 'Correlated Features',
    titleEs: 'Características Correlacionadas',
    description: 'Gaussian processes, spatial models, phylogenetic regression',
    descriptionEs:
      'Procesos Gaussianos, modelos espaciales, regresión filogenética',
    chapters: [13],
    hasSolution: false,
  },
  {
    id: 'B04',
    track: 'B',
    week: 4,
    title: 'Group-level Confounds',
    titleEs: 'Confounders a Nivel de Grupo',
    description: 'Social networks, measurement models, item response',
    descriptionEs: 'Redes sociales, modelos de medición, respuesta a ítems',
    chapters: [14],
    hasSolution: false,
  },
  {
    id: 'B05',
    track: 'B',
    week: 5,
    title: 'Social Networks',
    titleEs: 'Redes Sociales',
    description: 'Network effects, dyadic models, generalized linear madness',
    descriptionEs:
      'Efectos de red, modelos diádicos, locura lineal generalizada',
    chapters: [14],
    hasSolution: false,
  },
  {
    id: 'B06',
    track: 'B',
    week: 6,
    title: 'Gaussian Processes',
    titleEs: 'Procesos Gaussianos',
    description: 'GP regression, covariance functions, spatial prediction',
    descriptionEs: 'Regresión GP, funciones de covarianza, predicción espacial',
    chapters: [13],
    hasSolution: false,
  },
  {
    id: 'B07',
    track: 'B',
    week: 7,
    title: 'Measurement Models',
    titleEs: 'Modelos de Medición',
    description: 'Missing data, imputation, measurement error models',
    descriptionEs: 'Datos faltantes, imputación, modelos de error de medición',
    chapters: [14],
    hasSolution: false,
  },
  {
    id: 'B08',
    track: 'B',
    week: 8,
    title: 'Missing and Censored Data',
    titleEs: 'Datos Faltantes y Censurados',
    description: 'Bayesian imputation, censoring, discrete missing values',
    descriptionEs: 'Imputación bayesiana, censura, valores faltantes discretos',
    chapters: [14],
    hasSolution: false,
  },
  {
    id: 'B09',
    track: 'B',
    week: 9,
    title: 'Hidden Markov Models',
    titleEs: 'Modelos de Markov Ocultos',
    description: 'HMMs, state-space models, time series with latent states',
    descriptionEs:
      'HMMs, modelos espacio-estado, series temporales con estados latentes',
    chapters: [14],
    hasSolution: false,
  },
]

export function getHomeworksByTrack(track: 'A' | 'B'): Homework[] {
  return homeworks.filter((h) => h.track === track)
}

export function getHomeworksForChapter(chapter: number): Homework[] {
  return homeworks.filter((h) => h.chapters.includes(chapter))
}
