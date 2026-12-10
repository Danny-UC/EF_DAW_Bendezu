export const sampleEvents = [
  {
    id: 1,
    title: 'Congreso de Innovación Educativa',
    type: 'conferencia',
    date: '2027-05-20',
    time: '09:00',
    location: 'Auditorio Central',
    modality: 'presencial',
    speaker: 'Dra. Ana Pérez',
    capacity: 2,
    description:
      'Un espacio para compartir experiencias de innovación docente y tecnología educativa.',
    createdAt: '2026-11-10T10:00:00.000Z',
  },
  {
    id: 2,
    title: 'Taller de React Avanzado',
    type: 'taller',
    date: '2027-06-10',
    time: '15:30',
    location: 'Laboratorio A-302',
    modality: 'presencial',
    speaker: 'Ing. Carlos Méndez',
    capacity: 30,
    description:
      'Taller práctico de arquitectura de componentes, hooks y consumo de APIs REST con React.',
    createdAt: '2026-11-12T11:00:00.000Z',
  },
  {
    id: 3,
    title: 'Seminario de Investigación Científica',
    type: 'seminario',
    date: '2027-07-02',
    time: '10:00',
    location: 'Sala de Posgrado',
    modality: 'hibrido',
    speaker: 'Dra. Lucía Torres',
    capacity: 45,
    description:
      'Seminario sobre metodología de investigación, publicación académica y ética científica.',
    createdAt: '2026-11-14T12:00:00.000Z',
  },
];

export const sampleParticipants = [
  {
    id: 1,
    code: '20230001',
    firstName: 'Valentina',
    lastName: 'Ríos Campos',
    email: 'valentina.rios@universidad.edu.pe',
    role: 'estudiante',
    program: 'Ingeniería de Sistemas',
    createdAt: '2026-11-05T10:00:00.000Z',
  },
  {
    id: 2,
    code: '20230002',
    firstName: 'Mateo',
    lastName: 'Herrera Lozano',
    email: 'mateo.herrera@universidad.edu.pe',
    role: 'estudiante',
    program: 'Administración de Empresas',
    createdAt: '2026-11-06T10:00:00.000Z',
  },
  {
    id: 3,
    code: '45872136',
    firstName: 'Patricia',
    lastName: 'Guillén Ortiz',
    email: 'patricia.guillen@universidad.edu.pe',
    role: 'docente',
    program: 'Facultad de Humanidades',
    createdAt: '2026-11-07T10:00:00.000Z',
  },
];

export const sampleEnrollments = [
  {
    id: 1,
    eventId: 1,
    participantId: 1,
    enrolledAt: '2026-11-15T10:00:00.000Z',
  },
  {
    id: 2,
    eventId: 2,
    participantId: 2,
    enrolledAt: '2026-11-16T10:00:00.000Z',
  },
];

export const validEventValues = {
  title: 'Congreso de Transformación Digital',
  type: 'conferencia',
  date: '2030-06-15',
  time: '10:30',
  location: 'Auditorio Institucional',
  modality: 'presencial',
  speaker: 'Dra. Rosa Medina',
  capacity: '80',
  description:
    'Evento académico sobre transformación digital, innovación y nuevas tecnologías en la universidad.',
};

export const validParticipantValues = {
  code: '20258899',
  firstName: 'Lucía',
  lastName: 'Mendoza Rivas',
  email: 'lucia.mendoza@universidad.edu.pe',
  role: 'estudiante',
  program: 'Ingeniería Industrial',
};
