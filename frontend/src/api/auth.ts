import { apiClient } from "./client";
import type { ApiResponse, AuthResponse } from "../types/auth";

export type RegisterPayload = {
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  password: string;
  confirmPassword: string;
};

export type LoginPayload = {
  identifier: string;
  password: string;
  rememberMe: boolean;
};

export async function login(payload: LoginPayload) {
  const response = await apiClient.post<ApiResponse<AuthResponse>>("/auth/login", payload);
  return response.data.data;
}

export async function register(payload: RegisterPayload) {
  const response = await apiClient.post<ApiResponse<AuthResponse>>("/auth/register", payload);
  return response.data.data;
}

export async function logout(refreshToken: string) {
  await apiClient.post("/auth/logout", { refreshToken });
}
