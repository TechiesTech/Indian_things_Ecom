import axios from 'axios';

export const authApi = axios.create({
  baseURL: import.meta.env.DEV ? '/api' : import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
  timeout: 10000,
});

export function getAuthErrorMessage(error, fallback) {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return `Cannot connect to the API at ${authApi.defaults.baseURL}. Make sure the backend is running.`;
    }
    return error.response.data?.message || `${fallback} (HTTP ${error.response.status}).`;
  }
  return error instanceof Error ? error.message : fallback;
}

export async function signIn(credentials) {
  const { data } = await authApi.post('/auth/login', credentials);
  return data;
}

export async function registerAccount(details) {
  const { data } = await authApi.post('/auth/register', details);
  return data;
}

export async function getCurrentUser() {
  try {
    const { data } = await authApi.get('/auth/me');
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    throw error;
  }
}

export async function signOut() {
  await authApi.post('/auth/logout');
}
