import { STORAGE_KEYS } from "../../constants/storage";

export function getStoredToken(): string {
  return localStorage.getItem(STORAGE_KEYS.authToken) ?? "";
}

export function setStoredToken(token: string): void {
  localStorage.setItem(STORAGE_KEYS.authToken, token);
}

export function clearStoredToken(): void {
  localStorage.removeItem(STORAGE_KEYS.authToken);
}
