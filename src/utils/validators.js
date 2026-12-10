import { EVENT_TYPES, MODALITIES, ROLES } from '../constants';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const CODE_REGEX = /^[A-Za-z0-9-]{5,15}$/;
export const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

const EVENT_TYPE_VALUES = EVENT_TYPES.map((type) => type.value);
const MODALITY_VALUES = MODALITIES.map((modality) => modality.value);
const ROLE_VALUES = ROLES.map((role) => role.value);

const clean = (value) => String(value ?? '').trim();

/** Devuelve la fecha local de hoy en formato YYYY-MM-DD. */
export const todayISO = (date = new Date()) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

export const isValidDateString = (value) => {
  if (!DATE_REGEX.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
};

/**
 * Valida el formulario de eventos.
 * @param {object} values Valores del formulario.
 * @param {{today?: string}} options Permite fijar "hoy" en pruebas.
 * @returns {Record<string, string>} Errores por campo (vacío si todo es válido).
 */
export const validateEvent = (values = {}, options = {}) => {
  const errors = {};
  const today = options.today || todayISO();
  const title = clean(values.title);
  const location = clean(values.location);
  const speaker = clean(values.speaker);
  const description = clean(values.description);
  const capacity = Number(values.capacity);

  if (!title) errors.title = 'El título es obligatorio.';
  else if (title.length < 5) errors.title = 'El título debe tener al menos 5 caracteres.';
  else if (title.length > 100) errors.title = 'El título no debe superar los 100 caracteres.';

  if (!values.type) errors.type = 'Selecciona el tipo de evento.';
  else if (!EVENT_TYPE_VALUES.includes(values.type)) errors.type = 'El tipo de evento no es válido.';

  if (!values.date) errors.date = 'La fecha es obligatoria.';
  else if (!isValidDateString(values.date)) errors.date = 'Ingresa una fecha válida.';
  else if (values.date < today) errors.date = 'La fecha no puede ser anterior a hoy.';

  if (!values.time) errors.time = 'La hora es obligatoria.';
  else if (!TIME_REGEX.test(values.time)) errors.time = 'Ingresa una hora válida (HH:mm).';

  if (!location) errors.location = 'El lugar o enlace es obligatorio.';
  else if (location.length < 3) errors.location = 'El lugar debe tener al menos 3 caracteres.';
  else if (location.length > 120) errors.location = 'El lugar no debe superar los 120 caracteres.';

  if (!values.modality) errors.modality = 'Selecciona la modalidad.';
  else if (!MODALITY_VALUES.includes(values.modality)) errors.modality = 'La modalidad no es válida.';

  if (!speaker) errors.speaker = 'El nombre del ponente es obligatorio.';
  else if (speaker.length < 3) errors.speaker = 'El ponente debe tener al menos 3 caracteres.';
  else if (speaker.length > 80) errors.speaker = 'El ponente no debe superar los 80 caracteres.';

  if (values.capacity === '' || values.capacity === null || values.capacity === undefined) {
    errors.capacity = 'El cupo máximo es obligatorio.';
  } else if (!Number.isInteger(capacity)) {
    errors.capacity = 'El cupo debe ser un número entero.';
  } else if (capacity < 1) {
    errors.capacity = 'El cupo debe ser mayor que cero.';
  } else if (capacity > 1000) {
    errors.capacity = 'El cupo máximo permitido es 1000.';
  }

  if (!description) errors.description = 'La descripción es obligatoria.';
  else if (description.length < 20) {
    errors.description = 'Describe el evento con al menos 20 caracteres.';
  } else if (description.length > 600) {
    errors.description = 'La descripción no debe superar los 600 caracteres.';
  }

  return errors;
};

/**
 * Valida el formulario de participantes.
 * @param {object} values Valores del formulario.
 * @returns {Record<string, string>} Errores por campo.
 */
export const validateParticipant = (values = {}) => {
  const errors = {};
  const code = clean(values.code);
  const firstName = clean(values.firstName);
  const lastName = clean(values.lastName);
  const email = clean(values.email);
  const program = clean(values.program);

  if (!code) errors.code = 'El código o DNI es obligatorio.';
  else if (!CODE_REGEX.test(code)) {
    errors.code = 'Usa entre 5 y 15 caracteres alfanuméricos (sin espacios).';
  }

  if (!firstName) errors.firstName = 'Los nombres son obligatorios.';
  else if (firstName.length < 2) errors.firstName = 'Ingresa al menos 2 caracteres.';
  else if (firstName.length > 60) errors.firstName = 'Máximo 60 caracteres.';

  if (!lastName) errors.lastName = 'Los apellidos son obligatorios.';
  else if (lastName.length < 2) errors.lastName = 'Ingresa al menos 2 caracteres.';
  else if (lastName.length > 60) errors.lastName = 'Máximo 60 caracteres.';

  if (!email) errors.email = 'El correo institucional es obligatorio.';
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Ingresa un correo electrónico válido.';
  else if (email.length > 120) errors.email = 'El correo no debe superar los 120 caracteres.';

  if (!values.role) errors.role = 'Selecciona el rol del participante.';
  else if (!ROLE_VALUES.includes(values.role)) errors.role = 'El rol seleccionado no es válido.';

  if (!program) errors.program = 'Indica la carrera o área.';
  else if (program.length < 3) errors.program = 'Ingresa al menos 3 caracteres.';
  else if (program.length > 90) errors.program = 'Máximo 90 caracteres.';

  return errors;
};

/**
 * Valida una inscripción antes de enviarla al API.
 * Reglas: el evento debe existir, el participante no debe estar duplicado
 * y debe haber cupo disponible.
 * @returns {string|null} Mensaje de error o null si la inscripción es válida.
 */
export const validateEnrollment = (event, enrollments = [], participantId) => {
  if (!event) return 'El evento no existe.';
  if (participantId === null || participantId === undefined || participantId === '') {
    return 'Selecciona un participante.';
  }

  const eventEnrollments = enrollments.filter(
    (enrollment) => String(enrollment.eventId) === String(event.id),
  );

  const duplicated = eventEnrollments.some(
    (enrollment) => String(enrollment.participantId) === String(participantId),
  );
  if (duplicated) return 'Este participante ya está inscrito en el evento.';

  const capacity = Number(event.capacity) || 0;
  if (eventEnrollments.length >= capacity) {
    return 'El evento alcanzó su cupo máximo. No se pueden registrar más inscripciones.';
  }

  return null;
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;
