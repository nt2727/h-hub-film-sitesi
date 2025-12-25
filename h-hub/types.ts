
export interface Movie {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  genre: string;
  rating: number;
  year: number;
  director?: string;
  cast?: string[];
  duration?: string;
}

export interface AIRecommendation {
  title: string;
  reason: string;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}

export type AudioPreference = 'dubbed' | 'subtitled' | 'original';
export type Theme = 'light' | 'dark';
export type Language = 'tr' | 'en';
