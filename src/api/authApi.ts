import { buildApiUrl } from "@/config/env"
import type { AuthResponse, LoginPayload, RegisterPayload } from "@/types/user"

const API_ENDPOINTS = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
};

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.LOGIN), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Login failed");
    }

    return response.json();
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.REGISTER), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Registration failed");
    }

    return response.json();
  },
};
