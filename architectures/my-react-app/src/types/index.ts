// This file contains type definitions for the application.

export interface User {
  id: string;
  name: string;
  email: string;
  token: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export interface RouteProps {
  component: React.FC;
  isProtected?: boolean;
}