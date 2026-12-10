import {
  validateEnrollment,
  validateEvent,
  validateParticipant,
  todayISO,
} from '../../utils/validators';
import { validEventValues, validParticipantValues } from '../fixtures';

describe('Validación de eventos', () => {
  it('acepta un evento con todos los datos válidos', () => {
    expect(validateEvent(validEventValues, { today: '2026-01-01' })).toEqual({});
  });

  it('exige los campos obligatorios cuando el formulario está vacío', () => {
    const errors = validateEvent({}, { today: '2026-01-01' });
    expect(errors.title).toBe('El título es obligatorio.');
    expect(errors.type).toBe('Selecciona el tipo de evento.');
    expect(errors.date).toBe('La fecha es obligatoria.');
    expect(errors.time).toBe('La hora es obligatoria.');
    expect(errors.location).toBe('El lugar o enlace es obligatorio.');
    expect(errors.modality).toBe('Selecciona la modalidad.');
    expect(errors.speaker).toBe('El nombre del ponente es obligatorio.');
    expect(errors.capacity).toBe('El cupo máximo es obligatorio.');
    expect(errors.description).toBe('La descripción es obligatoria.');
  });

  it('rechaza fechas anteriores a hoy y fechas inválidas', () => {
    expect(
      validateEvent({ ...validEventValues, date: '2025-12-31' }, { today: '2026-01-01' }).date,
    ).toBe('La fecha no puede ser anterior a hoy.');
    expect(
      validateEvent({ ...validEventValues, date: '2026-02-30' }, { today: '2026-01-01' }).date,
    ).toBe('Ingresa una fecha válida.');
  });

  it('valida cupo entero, tipo, modalidad y longitud de campos', () => {
    expect(validateEvent({ ...validEventValues, capacity: '2.5' }).capacity).toBe(
      'El cupo debe ser un número entero.',
    );
    expect(validateEvent({ ...validEventValues, capacity: 0 }).capacity).toBe(
      'El cupo debe ser mayor que cero.',
    );
    expect(validateEvent({ ...validEventValues, capacity: 1001 }).capacity).toBe(
      'El cupo máximo permitido es 1000.',
    );
    expect(validateEvent({ ...validEventValues, type: 'foro' }).type).toBe(
      'El tipo de evento no es válido.',
    );
    expect(validateEvent({ ...validEventValues, modality: 'mixta' }).modality).toBe(
      'La modalidad no es válida.',
    );
    expect(validateEvent({ ...validEventValues, title: 'ABC' }).title).toBe(
      'El título debe tener al menos 5 caracteres.',
    );
    expect(validateEvent({ ...validEventValues, description: 'Corto' }).description).toBe(
      'Describe el evento con al menos 20 caracteres.',
    );
  });

  it('devuelve la fecha de hoy en formato YYYY-MM-DD', () => {
    expect(todayISO(new Date('2026-12-10T12:00:00'))).toBe('2026-12-10');
  });
});

describe('Validación de participantes', () => {
  it('acepta un participante válido', () => {
    expect(validateParticipant(validParticipantValues)).toEqual({});
  });

  it('exige los campos obligatorios', () => {
    const errors = validateParticipant({});
    expect(errors.code).toBe('El código o DNI es obligatorio.');
    expect(errors.firstName).toBe('Los nombres son obligatorios.');
    expect(errors.lastName).toBe('Los apellidos son obligatorios.');
    expect(errors.email).toBe('El correo institucional es obligatorio.');
    expect(errors.role).toBe('Selecciona el rol del participante.');
    expect(errors.program).toBe('Indica la carrera o área.');
  });

  it('rechaza códigos y correos con formato inválido', () => {
    expect(validateParticipant({ ...validParticipantValues, code: '12 3' }).code).toBe(
      'Usa entre 5 y 15 caracteres alfanuméricos (sin espacios).',
    );
    expect(
      validateParticipant({ ...validParticipantValues, email: 'correo-invalido' }).email,
    ).toBe('Ingresa un correo electrónico válido.');
    expect(validateParticipant({ ...validParticipantValues, role: 'visitante' }).role).toBe(
      'El rol seleccionado no es válido.',
    );
  });
});

describe('Validación de inscripciones', () => {
  const event = { id: 10, capacity: 2 };
  const enrollments = [{ id: 1, eventId: 10, participantId: 5 }];

  it('acepta una inscripción cuando hay cupo y no está duplicada', () => {
    expect(validateEnrollment(event, enrollments, 6)).toBeNull();
  });

  it('evita inscribir dos veces al mismo participante', () => {
    expect(validateEnrollment(event, enrollments, 5)).toBe(
      'Este participante ya está inscrito en el evento.',
    );
  });

  it('rechaza la inscripción cuando el evento está lleno', () => {
    const fullEnrollments = [
      ...enrollments,
      { id: 2, eventId: 10, participantId: 7 },
    ];
    expect(validateEnrollment(event, fullEnrollments, 8)).toBe(
      'El evento alcanzó su cupo máximo. No se pueden registrar más inscripciones.',
    );
  });

  it('solicita un participante y un evento válidos', () => {
    expect(validateEnrollment(event, enrollments, '')).toBe('Selecciona un participante.');
    expect(validateEnrollment(null, enrollments, 6)).toBe('El evento no existe.');
  });
});
