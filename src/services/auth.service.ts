import { api } from '../lib/api';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string | null;
  phone: string | null;
  role: string;
}

export const authService = {
  async sync(): Promise<void> {
    await api.post('/auth/sync');
  },

  async getMe(): Promise<AuthUser> {
    const response = await api.get<AuthUser>('/auth/me');

    return response.data;
  },
};