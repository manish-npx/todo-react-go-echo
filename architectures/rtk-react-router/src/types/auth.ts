export interface AuthUser {
  id: number;
  name: string;
  email: string;
  mobile?: string;
  created_at?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  mobile: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user?: AuthUser;
}