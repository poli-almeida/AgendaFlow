
export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
  CLIENT = 'CLIENT'
}

export enum AppointmentStatus {
  RESERVED = 'RESERVED', // Yellow
  IN_SERVICE = 'IN_SERVICE', // Green
  NO_SHOW = 'NO_SHOW', // Red
  COMPLETED = 'COMPLETED', // Dark Gray
  BLOCKED = 'BLOCKED' // Gray
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  durationMinutes: number;
}

export interface Appointment {
  id: string;
  professionalId: string;
  serviceId: string;
  clientName: string;
  clientPhone: string;
  date: string; // ISO string
  time: string; // HH:mm
  status: AppointmentStatus;
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  categories: Category[];
  services: Service[];
  appointments: Appointment[];
}
