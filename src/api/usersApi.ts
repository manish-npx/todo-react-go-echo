import { buildApiUrl } from "@/config/env"
import type { User } from "@/types/user"

const API_ENDPOINTS = {
  USERS: "/users",
};

export const usersApi = {
  async fetchUsers(signal?: AbortSignal): Promise<User[]> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.USERS), {
      signal,
    });

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    return response.json();
  },
};
