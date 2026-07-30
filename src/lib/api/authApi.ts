import { apiClient } from "./httpClient";
import type { User } from "@/types/user";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterDetails {
  name: string;
  email: string;
  password: string;
}

export interface AuthSession {
  accessToken: string;
  user: User;
}

export interface AuthApi {
  login(credentials: LoginCredentials): Promise<AuthSession>;
  register(details: RegisterDetails): Promise<AuthSession>;
  getCurrentUser(): Promise<User>;
}

export const authApi: AuthApi = {
  async login(credentials) {
    const response = await apiClient.post<AuthSession>("/auth/login", credentials);
    return response.data;
  },

  async register(details) {
    const response = await apiClient.post<AuthSession>("/auth/register", details);
    return response.data;
  },

  async getCurrentUser() {
    const response = await apiClient.get<User>("/auth/me");
    return response.data;
  },
};
