import {
  countEnrollmentsByEvent,
  countEnrollmentsByParticipant,
  filterEvents,
  filterParticipants,
  formatDate,
  formatIsoDate,
  formatTime,
  getDateBadge,
  getFullName,
  getInitials,
  getSeatsInfo,
  normalizeText,
  sortEventsByDate,
} from '../../utils/formatters';
import {
  sampleEnrollments,
  sampleEvents,
  sampleParticipants,
} from '../fixtures';

describe('Utilidades de formato', () => {
  it('formatea una fecha ISO en formato corto en español', () => {
    expect(formatDate('2026-12-18')).toBe('18 dic 2026');
  });

  it('formatea la hora en formato de 12 horas', () => {
    expect(formatTime('09:00')).toBe('09:00 a. m.');
    expect(formatTime('15:30')).toBe('03:30 p. m.');
    expect(formatTime('00:15')).toBe('12:15 a. m.');
  });

  it('retorna un valor por defecto ante fechas u horas inválidas', () => {
    expect(formatDate('')).toBe('Fecha por definir');
    expect(formatTime('99:99')).toBe('Hora por definir');
    expect(formatIsoDate(null)).toBe('—');
  });

  it('genera el badge de día y mes para las tarjetas', () => {
    expect(getDateBadge('2026-12-18')).toEqual({ day: '18', month: 'DIC' });
  });

  it('construye el nombre completo y las iniciales', () => {
    expect(getFullName(sampleParticipants[0])).toBe('Valentina Ríos Campos');
    expect(getInitials('Valentina', 'Ríos')).toBe('VR');
    expect(getInitials('', '')).toBe('?');
  });

  it('normaliza tildes y mayúsculas para búsquedas', () => {
    expect(normalizeText('  Innovación EDUCATIVA ')).toBe('innovacion educativa');
  });
});

describe('Cálculo de cupos', () => {
  it('calcula cupos disponibles y ocupación', () => {
    const seats = getSeatsInfo({ capacity: 30 }, 3);
    expect(seats.available).toBe(27);
    expect(seats.occupancy).toBe(10);
    expect(seats.isFull).toBe(false);
    expect(seats.color).toBe('#0F8A5F');
  });

  it('marca el evento como lleno cuando se alcanza el cupo', () => {
    const seats = getSeatsInfo({ capacity: 2 }, 2);
    expect(seats.available).toBe(0);
    expect(seats.isFull).toBe(true);
    expect(seats.color).toBe('#C33B3B');
  });

  it('cuenta inscripciones por evento y por participante', () => {
    expect(countEnrollmentsByEvent(sampleEnrollments, 1)).toBe(1);
    expect(countEnrollmentsByParticipant(sampleEnrollments, 2)).toBe(1);
    expect(countEnrollmentsByEvent(sampleEnrollments, 99)).toBe(0);
  });
});

describe('Filtros y ordenamiento', () => {
  it('busca eventos por título sin distinguir tildes', () => {
    const result = filterEvents(sampleEvents, { search: 'innovacion' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it('busca eventos por ponente o lugar', () => {
    expect(filterEvents(sampleEvents, { search: 'Carlos Méndez' })).toHaveLength(1);
    expect(filterEvents(sampleEvents, { search: 'posgrado' })).toHaveLength(1);
  });

  it('filtra eventos por tipo y fecha exacta', () => {
    expect(filterEvents(sampleEvents, { type: 'taller' })).toHaveLength(1);
    expect(filterEvents(sampleEvents, { date: '2027-05-20' })).toHaveLength(1);
    expect(
      filterEvents(sampleEvents, { type: 'taller', date: '2027-05-20' }),
    ).toHaveLength(0);
  });

  it('ordena eventos por fecha y hora ascendente sin mutar el arreglo', () => {
    const reversed = [...sampleEvents].reverse();
    const sorted = sortEventsByDate(reversed);
    expect(sorted.map((event) => event.id)).toEqual([1, 2, 3]);
    expect(reversed.map((event) => event.id)).toEqual([3, 2, 1]);
  });

  it('filtra participantes por nombre, código o rol', () => {
    expect(filterParticipants(sampleParticipants, { search: 'valentina' })).toHaveLength(1);
    expect(filterParticipants(sampleParticipants, { search: '45872136' })).toHaveLength(1);
    expect(filterParticipants(sampleParticipants, { role: 'docente' })).toHaveLength(1);
    expect(
      filterParticipants(sampleParticipants, { search: 'universidad', role: 'estudiante' }),
    ).toHaveLength(2);
  });
});
