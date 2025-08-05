import api from '@/utilities/axios';

export interface LoginPayload { email: string; password: string }
export async function login(payload: LoginPayload) {
  const { data } = await api.post('/auth/login', payload);
  localStorage.setItem('token', data.token);
  api.defaults.headers.common.Authorization = `Bearer ${data.token}`;
  return data.user; // { id, name, email }
}
