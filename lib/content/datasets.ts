export interface DatasetInfo {
  name: string
  fileName: string
  description: string
  descriptionEs: string
  chapters: number[]
}

export const datasets: DatasetInfo[] = [
  {
    name: 'Howell1',
    fileName: 'Howell1.csv',
    description: 'Height and weight data from the !Kung San people',
    descriptionEs: 'Datos de altura y peso del pueblo !Kung San',
    chapters: [4],
  },
  {
    name: 'chimpanzees',
    fileName: 'chimpanzees.csv',
    description: 'Chimpanzee prosociality experiment data',
    descriptionEs: 'Datos del experimento de prosocialidad en chimpancés',
    chapters: [5, 7, 12, 13],
  },
  {
    name: 'milk',
    fileName: 'milk.csv',
    description: 'Milk energy and primate life history data',
    descriptionEs: 'Datos de energía láctea e historia de vida de primates',
    chapters: [5, 6, 13],
  },
  {
    name: 'foxes',
    fileName: 'foxes.csv',
    description: 'Fox food provisioning experiment data',
    descriptionEs: 'Datos del experimento de provisión de comida en zorros',
    chapters: [5],
  },
  {
    name: 'waffledivorce',
    fileName: 'waffledivorce.csv',
    description: 'Waffle House and divorce rates by US state',
    descriptionEs: 'Tasas de divorcio y Waffle House por estado de EE.UU.',
    chapters: [5, 6],
  },
  {
    name: 'rugged',
    fileName: 'rugged.csv',
    description: 'Terrain ruggedness and economic outcomes',
    descriptionEs: 'Rugosidad del terreno y resultados económicos',
    chapters: [7, 8],
  },
  {
    name: 'tulips',
    fileName: 'tulips.csv',
    description: 'Tulip growth experiment with water and shade',
    descriptionEs: 'Experimento de crecimiento de tulipanes con agua y sombra',
    chapters: [7],
  },
  {
    name: 'Kline',
    fileName: 'Kline.csv',
    description: 'Oceanic societies and tool complexity',
    descriptionEs: 'Sociedades oceánicas y complejidad de herramientas',
    chapters: [10, 11],
  },
  {
    name: 'UCBadmit',
    fileName: 'UCBadmit.csv',
    description: 'UC Berkeley graduate admissions data',
    descriptionEs: 'Datos de admisiones de posgrado de UC Berkeley',
    chapters: [10, 11],
  },
  {
    name: 'AustinCats',
    fileName: 'AustinCats.csv',
    description: 'Cat adoption outcomes from Austin animal shelter',
    descriptionEs: 'Resultados de adopción de gatos del refugio de Austin',
    chapters: [10, 11],
  },
  {
    name: 'Trolley',
    fileName: 'Trolley.csv',
    description: 'Trolley problem moral intuition survey data',
    descriptionEs:
      'Datos de encuesta de intuición moral del problema del tranvía',
    chapters: [11, 12],
  },
  {
    name: 'Wines2012',
    fileName: 'Wines2012.csv',
    description: 'Wine tasting judge evaluation data',
    descriptionEs: 'Datos de evaluación de catadores de vino',
    chapters: [12, 13],
  },
  {
    name: 'Primates301',
    fileName: 'Primates301.csv',
    description: 'Primate phylogeny and social traits dataset',
    descriptionEs: 'Dataset de filogenia y rasgos sociales de primates',
    chapters: [13, 14],
  },
  {
    name: 'Laffer',
    fileName: 'Laffer.csv',
    description: 'Tax revenue and tax rates data',
    descriptionEs: 'Datos de ingresos fiscales y tasas de impuestos',
    chapters: [14],
  },
  {
    name: 'BMJSubmissions',
    fileName: 'BMJSubmissions.csv',
    description: 'BMJ manuscript submission outcomes (2026 course)',
    descriptionEs: 'Resultados de manuscritos enviados al BMJ (curso 2026)',
    chapters: [5, 6],
  },
  {
    name: 'amtl_homo_aggregated',
    fileName: 'amtl_homo_aggregated.csv',
    description: 'Hominin tool use aggregated data (2026 course)',
    descriptionEs:
      'Datos agregados de uso de herramientas de homínidos (curso 2026)',
    chapters: [10, 14],
  },
]

export function getDatasetsForChapter(chapter: number): DatasetInfo[] {
  return datasets.filter((d) => d.chapters.includes(chapter))
}

export function getDatasetByName(name: string): DatasetInfo | undefined {
  return datasets.find((d) => d.name === name)
}
