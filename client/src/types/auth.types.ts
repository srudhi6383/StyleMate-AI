export interface Preferences {
  styles: string[];
  favoriteColors: string[];
  clothingPreferences: string[];
  stylingGoals: string[];
}

export interface User {
  _id: string;
  name: string;
  email: string;
  avatar: string;
  preferences: Preferences;
  isOnboarded: boolean;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

export interface AuthState {
  user: User | null;
  initialized: boolean;
}

export interface UpdateProfileRequest {
  name: string;
}