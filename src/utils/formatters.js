import { EVENT_TYPE_MAP, MODALITY_MAP, ROLE_MAP } from '../constants';

/** Quita tildes y normaliza a minúsculas para búsquedas tolerantes. */
export const normalizeText = (value = '') =>
  String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

/** Convierte una fecha ISO (YYYY-MM-DD) a un Date local sin desfase horario. */
const parseLocalDate = (dateString) => {
  if (!dateString) return null;
  const [year, month, day] = String(dateString).split('-').map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const formatDate = (dateString) => {
  const date = parseLocalDate(dateString);
  if (!date) return 'Fecha por definir';
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(date)
    .replace('.', '');
};

export const formatLongDate = (dateString) => {
  const date = parseLocalDate(dateString);
  if (!date) return 'Fecha por definir';
  const formatted = new Intl.DateTimeFormat('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

export const formatTime = (timeString) => {
  const match = /^(\d{2}):(\d{2})$/.exec(String(timeString || ''));
  if (!match) return 'Hora por definir';
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return 'Hora por definir';
  const suffix = hours >= 12 ? 'p. m.' : 'a. m.';
  const hour12 = hours % 12 || 12;
  return `${String(hour12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${suffix}`;
};

export const formatDateTime = (dateString, timeString) =>
  `${formatDate(dateString)} · ${formatTime(timeString)}`;

export const formatDateTimeLong = (dateString, timeString) =>
  `${formatLongDate(dateString)} a las ${formatTime(timeString)}`;

export const formatIsoDate = (isoDate) => {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(date)
    .replace('.', '');
};

export const getDateBadge = (dateString) => {
  const date = parseLocalDate(dateString);
  if (!date) return { day: '--', month: '---' };
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: new Intl.DateTimeFormat('es-PE', { month: 'short' })
      .format(date)
      .replace('.', '')
      .toUpperCase(),
  };
};

export const getEventTypeMeta = (type) =>
  EVENT_TYPE_MAP[type] || {
    value: type,
    label: type || 'Sin tipo',
    color: '#5A6B85',
    background: '#EEF2F7',
  };

export const getModalityMeta = (modality) =>
  MODALITY_MAP[modality] || {
    value: modality,
    label: modality || 'Sin modalidad',
    color: '#5A6B85',
    background: '#EEF2F7',
  };

export const getRoleMeta = (role) =>
  ROLE_MAP[role] || {
    value: role,
    label: role || 'Sin rol',
    color: '#5A6B85',
    background: '#EEF2F7',
  };

export const getInitials = (firstName = '', lastName = '') => {
  const first = String(firstName).trim().charAt(0);
  const last = String(lastName).trim().charAt(0);
  return `${first}${last}`.toUpperCase() || '?';
};

export const getFullName = (participant) =>
  [participant?.firstName, participant?.lastName].filter(Boolean).join(' ');

export const getSeatsInfo = (event, enrolledCount = 0) => {
  const capacity = Number(event?.capacity) || 0;
  const enrolled = Number(enrolledCount) || 0;
  const available = Math.max(capacity - enrolled, 0);
  const occupancy = capacity > 0 ? Math.min((enrolled / capacity) * 100, 100) : 0;

  let color = '#0F8A5F';
  if (occupancy >= 100) color = '#C33B3B';
  else if (occupancy >= 75) color = '#D97706';

  return {
    enrolled,
    capacity,
    available,
    occupancy,
    color,
    isFull: capacity > 0 && enrolled >= capacity,
  };
};

export const getOccupancyLabel = (occupancy) => {
  if (occupancy >= 100) return 'Cupo completo';
  if (occupancy >= 75) return 'Últimos cupos';
  if (occupancy >= 40) return 'Cupos disponibles';
  return 'Inscripciones abiertas';
};

export const compareEventsByDate = (a, b) => {
  const dateA = `${a.date}T${a.time || '00:00'}`;
  const dateB = `${b.date}T${b.time || '00:00'}`;
  return dateA.localeCompare(dateB);
};

export const sortEventsByDate = (events = []) =>
  [...events].sort(compareEventsByDate);

export const filterEvents = (events = [], filters = {}) => {
  const search = normalizeText(filters.search || '');
  const type = filters.type || '';
  const date = filters.date || '';

  return events.filter((event) => {
    const matchesSearch =
      !search ||
      [event.title, event.speaker, event.location, event.description]
        .map(normalizeText)
        .some((field) => field.includes(search));
    const matchesType = !type || event.type === type;
    const matchesDate = !date || event.date === date;
    return matchesSearch && matchesType && matchesDate;
  });
};

export const filterParticipants = (participants = [], filters = {}) => {
  const search = normalizeText(filters.search || '');
  const role = filters.role || '';

  return participants.filter((participant) => {
    const matchesSearch =
      !search ||
      [
        getFullName(participant),
        participant.code,
        participant.email,
        participant.program,
      ]
        .map(normalizeText)
        .some((field) => field.includes(search));
    const matchesRole = !role || participant.role === role;
    return matchesSearch && matchesRole;
  });
};

export const countEnrollmentsByEvent = (enrollments = [], eventId) =>
  enrollments.filter((enrollment) => String(enrollment.eventId) === String(eventId))
    .length;

export const countEnrollmentsByParticipant = (enrollments = [], participantId) =>
  enrollments.filter(
    (enrollment) => String(enrollment.participantId) === String(participantId),
  ).length;

export const isPastEvent = (date, time = '23:59') => {
  if (!date) return false;
  const eventDate = new Date(`${date}T${time || '23:59'}:00`);
  return eventDate.getTime() < Date.now();
};
