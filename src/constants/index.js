export const APP_NAME = 'EventAcad';
export const APP_SUBTITLE = 'Gestión de eventos académicos';
export const INSTITUTION = 'Universidad Nacional';

export const ROUTES = {
  home: '/',
  events: '/eventos',
  newEvent: '/eventos/nuevo',
  eventDetail: (id) => `/eventos/${id}`,
  editEvent: (id) => `/eventos/${id}/editar`,
  participants: '/participantes',
  newParticipant: '/participantes/nuevo',
};

export const EVENT_TYPES = [
  {
    value: 'conferencia',
    label: 'Conferencia',
    color: '#17427A',
    background: '#E9F1FB',
    description: 'Exposición magistral a cargo de un especialista.',
  },
  {
    value: 'taller',
    label: 'Taller',
    color: '#0F766E',
    background: '#E6F6F1',
    description: 'Actividad práctica con participación activa.',
  },
  {
    value: 'seminario',
    label: 'Seminario',
    color: '#6D28D9',
    background: '#F2ECFE',
    description: 'Espacio de análisis y discusión académica.',
  },
];

export const EVENT_TYPE_MAP = Object.fromEntries(
  EVENT_TYPES.map((type) => [type.value, type]),
);

export const MODALITIES = [
  { value: 'presencial', label: 'Presencial', color: '#0F766E', background: '#E6F6F1' },
  { value: 'virtual', label: 'Virtual', color: '#1D4ED8', background: '#E8EFFE' },
  { value: 'hibrido', label: 'Híbrido', color: '#B45309', background: '#FEF3E2' },
];

export const MODALITY_MAP = Object.fromEntries(
  MODALITIES.map((modality) => [modality.value, modality]),
);

export const ROLES = [
  { value: 'estudiante', label: 'Estudiante', color: '#17427A', background: '#E9F1FB' },
  { value: 'docente', label: 'Docente', color: '#9A3412', background: '#FDEEE4' },
];

export const ROLE_MAP = Object.fromEntries(
  ROLES.map((role) => [role.value, role]),
);

export const ROWS_PER_PAGE = 8;

export const DATE_FILTER_LABEL = 'Fecha exacta';
