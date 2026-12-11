// CLASES DE MUESTRA — reemplazar con el horario real (o con los datos de la app).
// Cada clase: hora (24h), programa, coach, cupo total.
export interface PranaClass { time: string; program: string; coach: string; spots: number }
export interface ScheduleDay { key: string; short: string; label: string; classes: PranaClass[] }

const weekday: PranaClass[] = [
  { time: '06:00', program: 'Hyrox Sim', coach: 'Maya Torres', spots: 14 },
  { time: '07:30', program: 'Motor', coach: 'Maya Torres', spots: 14 },
  { time: '12:00', program: 'Fuerza', coach: 'Diego Reyes', spots: 12 },
  { time: '18:00', program: 'Hyrox Sim', coach: 'Diego Reyes', spots: 14 },
  { time: '19:30', program: 'Motor', coach: 'Maya Torres', spots: 14 },
];

export const schedule: ScheduleDay[] = [
  { key: 'lun', short: 'Lun', label: 'Lunes', classes: weekday },
  { key: 'mar', short: 'Mar', label: 'Martes', classes: weekday },
  { key: 'mie', short: 'Mié', label: 'Miércoles', classes: weekday },
  { key: 'jue', short: 'Jue', label: 'Jueves', classes: weekday },
  { key: 'vie', short: 'Vie', label: 'Viernes', classes: weekday },
  { key: 'sab', short: 'Sáb', label: 'Sábado', classes: [
    { time: '08:00', program: 'Hyrox Sim', coach: 'Maya Torres', spots: 16 },
    { time: '10:00', program: 'Fuerza', coach: 'Diego Reyes', spots: 14 },
  ] },
  { key: 'dom', short: 'Dom', label: 'Domingo', classes: [
    { time: '09:00', program: 'Piso Abierto', coach: 'Coach de guardia', spots: 20 },
  ] },
];
