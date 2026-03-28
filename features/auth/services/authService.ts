import { AxiosError } from "axios";

import apiClient from "../../../lib/axios";
import type {
  RegisterRequest,
  RegisterResponse,
  User,
} from "../types/auth.types";

export async function getCurrentUser(): Promise<User> {
  const response = await apiClient.get<User>('/users');
  return response.data;
}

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
  try {
    const response = await apiClient.post<RegisterResponse>("/users", data);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.log("Error status:", error.response?.status);
      console.log("Error response:", JSON.stringify(error.response?.data));
    }
    throw error;
  }
}

export async function logout(): Promise<void> {
  try {
    await apiClient.delete("/auth/logout");
  } catch (error) {
    if (error instanceof AxiosError && error.response?.status === 404) {
      // Sesión no encontrada — ya expiró, se trata como logout exitoso
      return;
    }
    throw error;
  }
}
