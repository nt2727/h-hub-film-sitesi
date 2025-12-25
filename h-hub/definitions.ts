
export interface Movie {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl?: string;
  genre: string;
  rating: number;
  year: number;
  director?: string;
  cast?: string[];
  duration?: string;
  isForKids?: boolean;
}

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  isKids: boolean;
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

export interface AIReview {
  pros: string[];
  cons: string[];
  verdict: string;
}

export type AudioPreference = 'dubbed' | 'subtitled' | 'original';
export type Theme = 'light' | 'dark';
export type Language = 'tr' | 'en';
