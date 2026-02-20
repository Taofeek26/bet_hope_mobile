import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '@/constants/api';
import { User, AuthTokens, LoginCredentials, RegisterData } from '@/types';

interface LoginResponse extends AuthTokens {
  user: User;
}

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await axios.post(`${API_BASE_URL}${API_ENDPOINTS.LOGIN}`, credentials);
    return response.data;
  },

  register: async (data: RegisterData): Promise<User> => {
    const response = await axios.post(`${API_BASE_URL}${API_ENDPOINTS.REGISTER}`, data);
    return response.data;
  },

  refreshToken: async (refreshToken: string): Promise<{ access: string }> => {
    const response = await axios.post(`${API_BASE_URL}${API_ENDPOINTS.REFRESH}`, {
      refresh: refreshToken,
    });
    return response.data;
  },
};
