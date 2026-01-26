
export enum ServiceType {
  INDIVIDUAL = 'Bireysel Terapi (45-50 Dakika)',
  COUPLE = 'Çift Terapisi (90 Dakika)'
}

export interface AppointmentData {
  id: string;
  fullName: string;
  email: string;
  day: string;
  time: string;
  service: ServiceType;
  status: 'confirmed' | 'pending';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export enum SystemStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
  CHECKING = 'CHECKING'
}

export type AppView = 'client' | 'admin';
