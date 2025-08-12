// src/services/authService.ts
import api from '@/utilities/axios';

export interface LoginPayload { email: string; password: string }
export interface LoginResponse {
  token: string;
  user: { id: number; name: string; email: string };
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/auth/login', payload);

  // persist & attach for subsequent requests
  localStorage.setItem('token', data.token);
  api.defaults.headers.common.Authorization = `Bearer ${data.token}`;

  return data; // { token, user }
}
