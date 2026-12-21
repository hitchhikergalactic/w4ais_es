// Colores de la etiqueta de categoría de cada sesión.
// «card» es la tarjeta de seminar.html; «more» la tarjeta pequeña de «More sessions».
export const categories = {
  'Technical research': {
    light: { color: '#3f56a1', card: '#f2f5fe', more: '#eef2fe' },
    dark: { color: '#bac9fc', card: '#2a3050', more: '#2a3050' },
  },
  'Governance & policy': {
    light: { color: '#8a5a3f', card: '#fbeee2', more: '#fbeee2' },
    dark: { color: '#f6b98a', card: '#4a3226', more: '#4a3226' },
  },
  Career: {
    light: { color: '#6a4c9c', card: '#f1ecf9', more: '#f1ecf9' },
    dark: { color: '#d3c2f0', card: '#352c48', more: '#352c48' },
  },
  Biosecurity: {
    light: { color: '#3d6b2f', card: '#eef6e8', more: '#eef6e8' },
    dark: { color: '#b5dea0', card: '#2c3a26', more: '#2c3a26' },
  },
  'Career transition': {
    light: { color: '#9c3d6a', card: '#fbe9f1', more: '#fbe9f1' },
    dark: { color: '#f3b3cf', card: '#4a2a3a', more: '#4a2a3a' },
  },
} as const;

export type Category = keyof typeof categories;

// Curso de BlueDot Impact que se recomienda al final de cada sesión, según su categoría.
export const courses: Record<Category, { name: string; url: string }> = {
  'Technical research': { name: 'Technical AI Safety', url: 'https://bluedot.org/courses/technical-ai-safety' },
  'Governance & policy': { name: 'AI Governance', url: 'https://bluedot.org/courses/ai-governance' },
  Career: { name: 'AGI Strategy', url: 'https://bluedot.org/courses/agi-strategy' },
  'Career transition': { name: 'AGI Strategy', url: 'https://bluedot.org/courses/agi-strategy' },
  Biosecurity: { name: 'Biosecurity', url: 'https://bluedot.org/courses/biosecurity' },
};
