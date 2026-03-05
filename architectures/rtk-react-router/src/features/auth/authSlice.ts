import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { clearStoredToken, getStoredToken, setStoredToken } from "./tokenStorage";

type AuthState = {
  token: string;
  isAuthenticated: boolean;
};

const initialToken = getStoredToken();

const initialState: AuthState = {
  token: initialToken,
  isAuthenticated: Boolean(initialToken),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      state.isAuthenticated = Boolean(action.payload);
      setStoredToken(action.payload);
    },
    logout: (state) => {
      state.token = "";
      state.isAuthenticated = false;
      clearStoredToken();
    },
  },
});

export const { setToken, logout } = authSlice.actions;
export default authSlice.reducer;