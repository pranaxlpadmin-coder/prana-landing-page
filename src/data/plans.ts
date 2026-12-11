// Precios de lista tomados de docs/ESPECIFICACION.md de la app (sección 6). Confirmar antes de publicar.
export interface Plan { name: string; price: number; period: string; note: string; featured?: boolean }

export const plans: Plan[] = [
  { name: 'Drop In', price: 150, period: '1 día', note: 'Una clase, sin compromiso.' },
  { name: 'Week Pass', price: 625, period: '5 días', note: 'Para quien visita o quiere probar una semana.' },
  { name: 'Base', price: 900, period: '1 mes', note: 'Sin límite de clases.', featured: true },
  { name: '3 Month', price: 2100, period: '3 meses', note: 'El mejor precio por mes para quien va en serio.' },
];
