import { create } from "zustand";
import { STORAGE_KEYS } from "../constants/storage";

type AuthState = {
  token: string;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  logout: () => void;
};

const initialToken = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) ?? "";

export const useAuthStore = create<AuthState>((set) => ({
  token: initialToken,
  isAuthenticated: Boolean(initialToken),
  setToken: (token: string) => {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    set({ token, isAuthenticated: Boolean(token) });
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    set({ token: "", isAuthenticated: false });
  },
}));