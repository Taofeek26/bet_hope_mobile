import apiClient from './client';
import { League, LeagueStanding } from '@/types';
import { API_ENDPOINTS } from '@/constants/api';

export const leaguesApi = {
  getAll: async (): Promise<League[]> => {
    const response = await apiClient.get(API_ENDPOINTS.LEAGUES);
    return response.data;
  },

  getById: async (code: string): Promise<League> => {
    const response = await apiClient.get(`${API_ENDPOINTS.LEAGUES}${code}/`);
    return response.data;
  },

  getStandings: async (code: string): Promise<LeagueStanding[]> => {
    const response = await apiClient.get(API_ENDPOINTS.LEAGUE_STANDINGS(code));
    return response.data;
  },
};
