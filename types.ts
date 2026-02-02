
export type UserRole = 'CLIENT' | 'PROVIDER' | 'ADMIN';

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  location?: string;
  rating?: number;
  reviews?: number;
  jobsCount?: number;
  experience?: string;
  verified?: boolean;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  distance: string;
  image: string;
  sellerId: string;
  condition: 'new' | 'used';
  category: string;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: string;
  type: 'text' | 'image';
  content?: string;
}

export interface JobRequest {
  id: string;
  clientId: string;
  providerId?: string;
  category: string;
  description: string;
  status: 'searching' | 'pending' | 'active' | 'completed' | 'cancelled';
  price?: number;
  location: string;
  date: string;
}
