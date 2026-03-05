import { create } from "zustand";
import { STORAGE_KEYS } from "../constants/storage";

type AuthState = {
  token: string;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  logout: () => void;
};

const initialToken = localStorage.getItem(STORAGE_KEYS.authToken) ?? "";

export const useAuthStore = create<AuthState>((set) => ({
  token: initialToken,
  isAuthenticated: Boolean(initialToken),
  setToken: (token) => {
    localStorage.setItem(STORAGE_KEYS.authToken, token);
    set({ token, isAuthenticated: Boolean(token) });
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.authToken);
    set({ token: "", isAuthenticated: false });
  },
}));