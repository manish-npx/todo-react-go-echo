export interface User {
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

export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface TodoPayload {
  title: string;
  description: string;
  completed: boolean;
}