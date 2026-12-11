import apiClient from './apiClient';

const RESOURCE = '/enrollments';

export const getEnrollments = async () => {
  const { data } = await apiClient.get(RESOURCE);
  return data;
};

export const getEnrollmentsByEvent = async (eventId) => {
  const { data } = await apiClient.get(RESOURCE, {
    params: { eventId },
  });
  return data;
};

export const getEnrollmentsByParticipant = async (participantId) => {
  const { data } = await apiClient.get(RESOURCE, {
    params: { participantId },
  });
  return data;
};

export const createEnrollment = async (payload) => {
  const { data } = await apiClient.post(RESOURCE, payload);
  return data;
};

export const deleteEnrollment = async (id) => {
  const { data } = await apiClient.delete(`${RESOURCE}/${id}`);
  return data;
};

const enrollmentsService = {
  getEnrollments,
  getEnrollmentsByEvent,
  getEnrollmentsByParticipant,
  createEnrollment,
  deleteEnrollment,
};

export default enrollmentsService;
