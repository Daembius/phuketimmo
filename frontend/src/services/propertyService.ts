import apiClient from './api';
import { Property, PropertyFormData } from '../types/Property';

export const propertyService = {
  // Get all properties with optional filters
  getAll: async (filters?: Record<string, any>) => {
    const response = await apiClient.get('/api/properties', { params: filters });
    return response.data.data as Property[];
  },

  // Get single property by ID
  getById: async (id: string) => {
    const response = await apiClient.get(`/api/properties/${id}`);
    return response.data.data as Property;
  },

  // Create new property
  create: async (data: PropertyFormData) => {
    const response = await apiClient.post('/api/properties', data);
    return response.data.data as Property;
  },

  // Update property
  update: async (id: string, data: PropertyFormData) => {
    const response = await apiClient.put(`/api/properties/${id}`, data);
    return response.data.data as Property;
  },

  // Delete property
  delete: async (id: string) => {
    const response = await apiClient.delete(`/api/properties/${id}`);
    return response.data;
  },
};
