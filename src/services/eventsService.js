import apiClient from './apiClient';

const RESOURCE = '/events';

export const getEvents = async () => {
  const { data } = await apiClient.get(RESOURCE);
  return data;
};

export const getEventById = async (id) => {
  const { data } = await apiClient.get(`${RESOURCE}/${id}`);
  return data;
};

export const createEvent = async (payload) => {
  const { data } = await apiClient.post(RESOURCE, payload);
  return data;
};

export const updateEvent = async (id, payload) => {
  const { data } = await apiClient.put(`${RESOURCE}/${id}`, payload);
  return data;
};

export const deleteEvent = async (id) => {
  const { data } = await apiClient.delete(`${RESOURCE}/${id}`);
  return data;
};

const eventsService = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};

export default eventsService;
