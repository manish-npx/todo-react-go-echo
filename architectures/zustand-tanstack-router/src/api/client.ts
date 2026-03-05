import { API_ENDPOINTS } from "../constants/api";
import { useAuthStore } from "../store/authStore";

type ApiEnvelope<T> = {
  data?: T;
  message?: string;
  error?: string;
};

function unwrap<T>(payload: ApiEnvelope<T> | T): T {
  if (payload && typeof payload === "object" && "data" in payload) {
    const wrapped = payload as ApiEnvelope<T>;
    if (wrapped.data !== undefined) {
      return wrapped.data;
    }
  }
  return payload as T;
}

const AUTH_PATHS: Set<string> = new Set([API_ENDPOINTS.authLogin, API_ENDPOINTS.authRegister]);

export async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const token = useAuthStore.getState().token;
  const headers = new Headers(init?.headers);

  if (token && !AUTH_PATHS.has(path)) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch((import.meta.env.VITE_API_BASE_URL || "") + path, {
    ...init,
    headers,
  });

  const payload = (await response.json().catch(() => null)) as ApiEnvelope<T> | T | null;

  if (!response.ok) {
    const message =
      (payload && typeof payload === "object" && "message" in payload
        ? payload.message
        : undefined) ||
      (payload && typeof payload === "object" && "error" in payload
        ? payload.error
        : undefined) ||
      `Request failed (${response.status})`;

    throw new Error(message);
  }

  return unwrap(payload as ApiEnvelope<T> | T);
}

export { unwrap };
