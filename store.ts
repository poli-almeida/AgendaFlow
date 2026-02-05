
import { UserRole, AppointmentStatus, AppState } from './types';

const INITIAL_DATE = new Date().toISOString().split('T')[0];

export const INITIAL_STATE: AppState = {
  currentUser: null,
  users: [
    { id: 'u1', email: 'dona@cadeiralivre.com.br', name: 'Dona Maria (Admin)', role: UserRole.ADMIN },
    { id: 'u2', email: 'profissional@cadeiralivre.com.br', name: 'Ana Silva', role: UserRole.STAFF },
    { id: 'u3', email: 'joao@cadeiralivre.com.br', name: 'João Manicure', role: UserRole.STAFF },
    { id: 'u4', email: 'carla@cadeiralivre.com.br', name: 'Carla Estética', role: UserRole.STAFF },
  ],
  categories: [
    { id: 'c1', name: 'Cabelo' },
    { id: 'c2', name: 'Unhas' },
    { id: 'c3', name: 'Estética' },
  ],
  services: [
    { id: 's1', categoryId: 'c1', name: 'Corte Feminino', price: 80, durationMinutes: 60 },
    { id: 's2', categoryId: 'c1', name: 'Progressiva', price: 250, durationMinutes: 120 },
    { id: 's3', categoryId: 'c2', name: 'Manicure Simples', price: 40, durationMinutes: 45 },
    { id: 's4', categoryId: 'c3', name: 'Limpeza de Pele', price: 120, durationMinutes: 90 },
  ],
  appointments: [
    {
      id: 'a1',
      professionalId: 'u2',
      serviceId: 's1',
      clientName: 'Julia Santos',
      clientPhone: '5511999999999',
      date: INITIAL_DATE,
      time: '09:00',
      status: AppointmentStatus.RESERVED
    },
    {
      id: 'a2',
      professionalId: 'u2',
      serviceId: 's2',
      clientName: 'Beatriz Lima',
      clientPhone: '5511888888888',
      date: INITIAL_DATE,
      time: '14:00',
      status: AppointmentStatus.IN_SERVICE
    },
    {
      id: 'a3',
      professionalId: 'u3',
      serviceId: 's3',
      clientName: 'Fernanda Oliveira',
      clientPhone: '5511777777777',
      date: INITIAL_DATE,
      time: '10:00',
      status: AppointmentStatus.NO_SHOW
    }
  ],
};

export const STORAGE_KEY = 'cadeira_livre_state_v1';

export const saveState = (state: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const loadState = (): AppState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return INITIAL_STATE;
  try {
    const parsed = JSON.parse(saved);
    return { ...INITIAL_STATE, ...parsed, currentUser: null }; // Reset session on load
  } catch {
    return INITIAL_STATE;
  }
};
