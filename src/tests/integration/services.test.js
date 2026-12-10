import MockAdapter from 'axios-mock-adapter';
import apiClient from '../../services/apiClient';
import eventsService from '../../services/eventsService';
import participantsService from '../../services/participantsService';
import enrollmentsService from '../../services/enrollmentsService';
import { API_BASE_URL, API_TIMEOUT } from '../../config/env';
import { sampleEvents, sampleParticipants, sampleEnrollments } from '../fixtures';

describe('Configuración de Axios', () => {
  it('usa la URL base y el timeout definidos en .env', () => {
    expect(apiClient.defaults.baseURL).toBe(API_BASE_URL);
    expect(apiClient.defaults.timeout).toBe(API_TIMEOUT);
    expect(apiClient.defaults.headers.Accept).toBe('application/json');
  });

  it('agrega la cabecera de trazabilidad mediante el interceptor de request', async () => {
    const mock = new MockAdapter(apiClient);
    let capturedConfig;
    mock.onGet('/events').reply((config) => {
      capturedConfig = config;
      return [200, []];
    });

    await eventsService.getEvents();
    expect(capturedConfig.headers['X-Client-App']).toBe('EventAcad-Web');
    mock.restore();
  });
});

describe('Servicio de eventos', () => {
  let mock;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.restore();
  });

  it('GET /events devuelve el listado de eventos', async () => {
    mock.onGet('/events').reply(200, sampleEvents);
    const result = await eventsService.getEvents();
    expect(result).toHaveLength(3);
    expect(result[0].title).toBe('Congreso de Innovación Educativa');
    expect(mock.history.get[0].url).toBe('/events');
  });

  it('POST /events crea un evento y devuelve el registro creado', async () => {
    const payload = { title: 'Nuevo evento', capacity: 20 };
    mock.onPost('/events', payload).reply(201, { id: 4, ...payload });
    const result = await eventsService.createEvent(payload);
    expect(result).toEqual({ id: 4, ...payload });
    expect(mock.history.post[0].url).toBe('/events');
    expect(JSON.parse(mock.history.post[0].data)).toEqual(payload);
  });

  it('PUT /events/:id actualiza el evento', async () => {
    const payload = { ...sampleEvents[0], title: 'Título actualizado' };
    mock.onPut('/events/1', payload).reply(200, payload);
    const result = await eventsService.updateEvent(1, payload);
    expect(result.title).toBe('Título actualizado');
    expect(mock.history.put[0].url).toBe('/events/1');
  });

  it('DELETE /events/:id elimina el evento', async () => {
    mock.onDelete('/events/1').reply(200, {});
    await eventsService.deleteEvent(1);
    expect(mock.history.delete[0].url).toBe('/events/1');
  });

  it('normaliza un error 404 con un mensaje para la interfaz', async () => {
    mock.onGet('/events/999').reply(404);
    await expect(eventsService.getEventById(999)).rejects.toMatchObject({
      userMessage:
        'No se encontró el recurso solicitado. Es posible que haya sido eliminado.',
    });
  });

  it('normaliza un error 500 con un mensaje para la interfaz', async () => {
    mock.onGet('/events').reply(500);
    await expect(eventsService.getEvents()).rejects.toMatchObject({
      userMessage:
        'Ocurrió un error en el servidor. Inténtalo nuevamente en unos minutos.',
    });
  });

  it('maneja errores de red cuando el backend no está disponible', async () => {
    mock.onGet('/events').networkError();
    await expect(eventsService.getEvents()).rejects.toMatchObject({
      userMessage: expect.stringContaining('No se pudo conectar con el servidor'),
    });
  });
});

describe('Servicio de participantes', () => {
  let mock;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.restore();
  });

  it('GET /participants devuelve los participantes', async () => {
    mock.onGet('/participants').reply(200, sampleParticipants);
    const result = await participantsService.getParticipants();
    expect(result).toHaveLength(3);
  });

  it('POST /participants registra un participante', async () => {
    const payload = { ...sampleParticipants[0], id: undefined };
    mock.onPost('/participants').reply(201, { ...payload, id: 4 });
    const result = await participantsService.createParticipant(payload);
    expect(result.id).toBe(4);
    expect(mock.history.post[0].url).toBe('/participants');
  });
});

describe('Servicio de inscripciones', () => {
  let mock;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.restore();
  });

  it('GET /enrollments devuelve todas las inscripciones', async () => {
    mock.onGet('/enrollments').reply(200, sampleEnrollments);
    const result = await enrollmentsService.getEnrollments();
    expect(result).toHaveLength(2);
  });

  it('GET /enrollments?eventId=2 envía el parámetro de filtro', async () => {
    mock.onGet('/enrollments').reply(200, [sampleEnrollments[1]]);
    const result = await enrollmentsService.getEnrollmentsByEvent(2);
    expect(result).toHaveLength(1);
    expect(mock.history.get[0].params).toEqual({ eventId: 2 });
  });

  it('POST /enrollments registra una inscripción', async () => {
    const payload = { eventId: 3, participantId: 1, enrolledAt: '2026-12-10T10:00:00.000Z' };
    mock.onPost('/enrollments', payload).reply(201, { id: 3, ...payload });
    const result = await enrollmentsService.createEnrollment(payload);
    expect(result.id).toBe(3);
  });

  it('DELETE /enrollments/:id elimina la inscripción', async () => {
    mock.onDelete('/enrollments/1').reply(200, {});
    await enrollmentsService.deleteEnrollment(1);
    expect(mock.history.delete[0].url).toBe('/enrollments/1');
  });
});
