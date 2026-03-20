import { AxiosError } from "axios";

import apiClient from "../../../lib/axios";
import type {
  RegisterRequest,
  RegisterResponse,
  User,
} from "../types/auth.types";

export async function signIn(
  phone_number: string,
  password: string,
): Promise<User> {
  await apiClient.post("/auth/sign-in/users", { phone_number, password });
  const response = await apiClient.get<User>("/users");
  return response.data;
}

export async function register(
  data: RegisterRequest,
): Promise<RegisterResponse> {
  const response = await apiClient.post<RegisterResponse>("/users", data);
  return response.data;
}

export async function logout(): Promise<void> {
  try {
    await apiClient.post("/auth/logout");
  } catch (error) {
    if (error instanceof AxiosError && error.response?.status === 401) {
      return;
    }
    throw error;
  }
}
