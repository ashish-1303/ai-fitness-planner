import { createContext } from "react";
import { User } from "../types/authTypes";

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;  

  login: (token: string, user: User) => void;
  logout: () => void;
};
export const AuthContext = createContext<AuthContextType | null>(null);
