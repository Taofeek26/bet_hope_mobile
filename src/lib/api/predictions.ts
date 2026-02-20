import apiClient from './client';
import { Prediction, PredictionFilters, AIRecommendation, AIProvider } from '@/types';
import { API_ENDPOINTS } from '@/constants/api';

export const predictionsApi = {
  getAll: async (filters?: PredictionFilters): Promise<Prediction[]> => {
    const params = new URLSearchParams();
    if (filters?.date_from) params.append('date_from', filters.date_from);
    if (filters?.date_to) params.append('date_to', filters.date_to);
    if (filters?.min_confidence) params.append('min_confidence', String(filters.min_confidence));
    if (filters?.league_code) params.append('league_code', filters.league_code);

    const url = params.toString()
      ? `${API_ENDPOINTS.PREDICTIONS}?${params}`
      : API_ENDPOINTS.PREDICTIONS;

    const response = await apiClient.get(url);
    return response.data;
  },

  getById: async (id: number): Promise<Prediction> => {
    const response = await apiClient.get(`${API_ENDPOINTS.PREDICTIONS}${id}/`);
    return response.data;
  },

  getValueBets: async (): Promise<Prediction[]> => {
    const response = await apiClient.get(API_ENDPOINTS.VALUE_BETS);
    return response.data;
  },

  getStats: async () => {
    const response = await apiClient.get(API_ENDPOINTS.PREDICTION_STATS);
    return response.data;
  },

  // AI Recommendations
  getAIRecommendation: async (
    predictionId: number,
    provider: string
  ): Promise<AIRecommendation> => {
    const response = await apiClient.post(API_ENDPOINTS.AI_GENERATE, {
      prediction_id: predictionId,
      provider: provider,
    });
    return response.data;
  },

  getAIProviders: async (): Promise<AIProvider[]> => {
    const response = await apiClient.get(API_ENDPOINTS.AI_PROVIDERS);
    return response.data;
  },
};
