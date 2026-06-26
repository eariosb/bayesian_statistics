import type { Locale } from '@/types'

export const dictionaries = {
  en: {
    home: 'Home',
    chapter: 'Chapter',
    section: 'Section',
    index: 'Index',
    previous: 'Previous',
    next: 'Next',
    run: 'Run',
    running: 'Running…',
    code: 'R Code',
    output: 'Output',
    error: 'Error',
    preferences: 'Preferences',
    search: 'Search…',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    language: 'Language',
    rethinking: 'Rethinking',
    overthinking: 'Overthinking',
    tableOfContents: 'Table of Contents',
  },
  es: {
    home: 'Inicio',
    chapter: 'Capítulo',
    section: 'Sección',
    index: 'Índice',
    previous: 'Anterior',
    next: 'Siguiente',
    run: 'Ejecutar',
    running: 'Ejecutando…',
    code: 'Código R',
    output: 'Salida',
    error: 'Error',
    preferences: 'Preferencias',
    search: 'Buscar…',
    darkMode: 'Modo oscuro',
    lightMode: 'Modo claro',
    language: 'Idioma',
    rethinking: 'Repensando',
    overthinking: 'Sobrepensando',
    tableOfContents: 'Tabla de Contenidos',
  },
} as const

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.en
}
