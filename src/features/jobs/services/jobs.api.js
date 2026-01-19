import apiClient from '../../../services/apiClient';
import { JOBS_API_ENDPOINTS } from '../jobs.constants';

export const jobsApi = {
  getAll: async (params) => {
    const response = await apiClient.get(JOBS_API_ENDPOINTS.LIST, { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`${JOBS_API_ENDPOINTS.DETAIL}/${id}`);
    return response.data;
  },

  create: async (jobData) => {
    const response = await apiClient.post(JOBS_API_ENDPOINTS.CREATE, jobData);
    return response.data;
  },

  update: async (id, jobData) => {
    const response = await apiClient.put(`${JOBS_API_ENDPOINTS.UPDATE}/${id}`, jobData);
    return response.data;
  },

  delete: async (id) => {
    const response = await apiClient.delete(`${JOBS_API_ENDPOINTS.DELETE}/${id}`);
    return response.data;
  },
};
