import apiClient from './apiClient';

const RESOURCE = '/participants';

export const getParticipants = async () => {
  const { data } = await apiClient.get(RESOURCE);
  return data;
};

export const getParticipantById = async (id) => {
  const { data } = await apiClient.get(`${RESOURCE}/${id}`);
  return data;
};

export const createParticipant = async (payload) => {
  const { data } = await apiClient.post(RESOURCE, payload);
  return data;
};

const participantsService = {
  getParticipants,
  getParticipantById,
  createParticipant,
};

export default participantsService;
