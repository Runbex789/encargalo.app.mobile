import { AxiosError } from 'axios';

import apiClient from '../../../lib/axios';
import type {
  RegisterRequest,
  RegisterResponse,
  SignInRequest,
  SignInResponse,
} from '../types/auth.types';

export async function signIn(
  email: string,
  password: string,
): Promise<SignInResponse> {
  const body: SignInRequest = { email, password };
  const response = await apiClient.post<SignInResponse>(
    '/auth/sign-in/users',
    body,
  );
  return response.data;
}

export async function register(
  data: RegisterRequest,
): Promise<RegisterResponse> {
  const response = await apiClient.post<RegisterResponse>('/customers', data);
  return response.data;
}

export async function logout(): Promise<void> {
  try {
    await apiClient.post('/auth/logout');
  } catch (error) {
    if (error instanceof AxiosError && error.response?.status === 401) {
      return;
    }
    throw error;
  }
}
