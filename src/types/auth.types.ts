// src/types/auth.types.ts

export type UserRole = 'admin' | 'receptionniste';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: UserRole;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<Omit<User, 'id' | 'role'>>) => void;
}

export interface LoginFormData {
  email: string;
  password: string;
}
