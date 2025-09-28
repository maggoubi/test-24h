export const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export type Role = 'trainer' | 'admin';

export type User = {
  id: number;
  role: Role;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  assigned_trainings?: number;
  role_label?: string | null;
  joined_at: string;
};

export type Stats = { trainer: number; admin: number };

export const endpoints = {
  stats: `${API_URL}/stats`,
  trainers: `${API_URL}/trainers`,
  admins: `${API_URL}/admins`,
};
