import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import eventsService from '../services/eventsService';
import participantsService from '../services/participantsService';
import enrollmentsService from '../services/enrollmentsService';
import { getErrorMessage } from '../services/apiClient';
import { validateEnrollment } from '../utils/validators';

const DataContext = createContext(null);

/**
 * Fuente de verdad del dominio en el cliente.
 * Carga eventos, participantes e inscripciones una sola vez y mantiene el
 * estado sincronizado después de cada operación CRUD.
 */
export const DataProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const initialized = useRef(false);

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const [eventsData, participantsData, enrollmentsData] = await Promise.all([
        eventsService.getEvents(),
        participantsService.getParticipants(),
        enrollmentsService.getEnrollments(),
      ]);
      setEvents(Array.isArray(eventsData) ? eventsData : []);
      setParticipants(Array.isArray(participantsData) ? participantsData : []);
      setEnrollments(Array.isArray(enrollmentsData) ? enrollmentsData : []);
      setError('');
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Evita la doble petición que provoca React StrictMode en desarrollo.
    if (initialized.current) return;
    initialized.current = true;
    refreshData();
  }, [refreshData]);

  const createEvent = useCallback(async (payload) => {
    const created = await eventsService.createEvent(payload);
    setEvents((previous) => [...previous, created]);
    return created;
  }, []);

  const updateEvent = useCallback(async (id, payload) => {
    const updated = await eventsService.updateEvent(id, payload);
    setEvents((previous) =>
      previous.map((event) =>
        String(event.id) === String(id) ? { ...event, ...updated } : event,
      ),
    );
    return updated;
  }, []);

  const deleteEvent = useCallback(
    async (id) => {
      const relatedEnrollments = enrollments.filter(
        (enrollment) => String(enrollment.eventId) === String(id),
      );

      // Eliminación en cascada de las inscripciones del evento.
      if (relatedEnrollments.length > 0) {
        await Promise.all(
          relatedEnrollments.map((enrollment) =>
            enrollmentsService.deleteEnrollment(enrollment.id),
          ),
        );
      }

      await eventsService.deleteEvent(id);
      setEnrollments((previous) =>
        previous.filter((enrollment) => String(enrollment.eventId) !== String(id)),
      );
      setEvents((previous) =>
        previous.filter((event) => String(event.id) !== String(id)),
      );
    },
    [enrollments],
  );

  const createParticipant = useCallback(async (payload) => {
    const created = await participantsService.createParticipant(payload);
    setParticipants((previous) => [...previous, created]);
    return created;
  }, []);

  const enrollParticipant = useCallback(
    async (event, participantId) => {
      const validationError = validateEnrollment(event, enrollments, participantId);
      if (validationError) {
        const enrollmentError = new Error(validationError);
        enrollmentError.userMessage = validationError;
        throw enrollmentError;
      }

      const created = await enrollmentsService.createEnrollment({
        eventId: event.id,
        participantId,
        enrolledAt: new Date().toISOString(),
      });
      setEnrollments((previous) => [...previous, created]);
      return created;
    },
    [enrollments],
  );

  const removeEnrollment = useCallback(async (enrollmentId) => {
    await enrollmentsService.deleteEnrollment(enrollmentId);
    setEnrollments((previous) =>
      previous.filter((enrollment) => String(enrollment.id) !== String(enrollmentId)),
    );
  }, []);

  const getEventEnrollments = useCallback(
    (eventId) =>
      enrollments.filter(
        (enrollment) => String(enrollment.eventId) === String(eventId),
      ),
    [enrollments],
  );

  const getEnrollmentCount = useCallback(
    (eventId) => getEventEnrollments(eventId).length,
    [getEventEnrollments],
  );

  const isParticipantEnrolled = useCallback(
    (eventId, participantId) =>
      enrollments.some(
        (enrollment) =>
          String(enrollment.eventId) === String(eventId) &&
          String(enrollment.participantId) === String(participantId),
      ),
    [enrollments],
  );

  const getParticipantEnrollmentCount = useCallback(
    (participantId) =>
      enrollments.filter(
        (enrollment) =>
          String(enrollment.participantId) === String(participantId),
      ).length,
    [enrollments],
  );

  const value = useMemo(
    () => ({
      events,
      participants,
      enrollments,
      loading,
      error,
      refreshData,
      createEvent,
      updateEvent,
      deleteEvent,
      createParticipant,
      enrollParticipant,
      removeEnrollment,
      getEventEnrollments,
      getEnrollmentCount,
      isParticipantEnrolled,
      getParticipantEnrollmentCount,
    }),
    [
      events,
      participants,
      enrollments,
      loading,
      error,
      refreshData,
      createEvent,
      updateEvent,
      deleteEvent,
      createParticipant,
      enrollParticipant,
      removeEnrollment,
      getEventEnrollments,
      getEnrollmentCount,
      isParticipantEnrolled,
      getParticipantEnrollmentCount,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData debe utilizarse dentro de <DataProvider>.');
  }
  return context;
};

export default DataContext;
