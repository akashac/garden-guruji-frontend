// src/services/authService.ts
import api from '@/utilities/axios';

export interface LoginPayload { email: string; password: string }
export interface LoginResponse {
  token: string;
  user: { id: number; name: string; email: string };
}

export interface RegisterPayload {
  name?: string
  phone: string
  email: string
  password: string
  password_confirmation: string
}


export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/auth/login', payload);

  // persist & attach for subsequent requests
  localStorage.setItem('token', data.token);
  api.defaults.headers.common.Authorization = `Bearer ${data.token}`;

  return data; // { token, user }
}

export async function register(payload: RegisterPayload) {
  // Your API: POST /register -> 201 on success
  const { data } = await api.post('/register', payload)
  return data
}

export async function getMe() {
  const { data } = await api.get('/auth/me')
  return data.user
}
