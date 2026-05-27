import axios, {
  AxiosHeaders,
  isAxiosError,
  type InternalAxiosRequestConfig,
} from 'axios';
import { AUTH_TOKEN_KEY } from './auth';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001',
});

api.interceptors.request.use((requestConfig: InternalAxiosRequestConfig) => {
  if (typeof window === 'undefined') {
    return requestConfig;
  }
  const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
  if (token === null || token.length === 0) {
    return requestConfig;
  }
  const headers =
    requestConfig.headers instanceof AxiosHeaders
      ? requestConfig.headers
      : new AxiosHeaders(requestConfig.headers);
  headers.set('Authorization', `Bearer ${token}`);
  requestConfig.headers = headers;
  return requestConfig;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      isAxiosError(error) &&
      error.response?.status === 401 &&
      typeof window !== 'undefined'
    ) {
      window.localStorage.removeItem(AUTH_TOKEN_KEY);
      window.location.assign('/login');
    }
    return Promise.reject(error);
  },
);
