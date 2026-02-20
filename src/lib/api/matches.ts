import apiClient from './client';
import { Match } from '@/types';
import { API_ENDPOINTS } from '@/constants/api';

export interface MatchFilters {
  status?: 'scheduled' | 'live' | 'finished';
  league_code?: string;
  date_from?: string;
  date_to?: string;
}

export const matchesApi = {
  getAll: async (filters?: MatchFilters): Promise<Match[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.league_code) params.append('league_code', filters.league_code);
    if (filters?.date_from) params.append('date_from', filters.date_from);
    if (filters?.date_to) params.append('date_to', filters.date_to);

    const url = params.toString()
      ? `${API_ENDPOINTS.MATCHES}?${params}`
      : API_ENDPOINTS.MATCHES;

    const response = await apiClient.get(url);
    return response.data;
  },

  getById: async (id: number): Promise<Match> => {
    const response = await apiClient.get(`${API_ENDPOINTS.MATCHES}${id}/`);
    return response.data;
  },

  getLive: async (): Promise<Match[]> => {
    const response = await apiClient.get(API_ENDPOINTS.LIVE_MATCHES);
    return response.data;
  },

  getUpcoming: async (): Promise<Match[]> => {
    const response = await apiClient.get(API_ENDPOINTS.UPCOMING_MATCHES);
    return response.data;
  },

  getToday: async (): Promise<Match[]> => {
    const response = await apiClient.get(API_ENDPOINTS.TODAY_MATCHES);
    return response.data;
  },
};
