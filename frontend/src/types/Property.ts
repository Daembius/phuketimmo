export interface BilingualText {
  fr: string;
  en: string;
}

export interface PropertyPrice {
  amount: number;
  currency: string;
  period: string;
}

export interface PropertyLocation {
  coordinates: {
    type: string;
    coordinates: [number, number];
  };
  district: string;
  address?: BilingualText;
}

export interface PropertyFeatures {
  bedrooms?: number;
  bathrooms?: number;
  area?: {
    living?: number;
    land?: number;
  };
  parking?: number;
  pool?: boolean;
  garden?: boolean;
  furnished?: boolean;
  aircon?: boolean;
}

export interface PropertyImage {
  url: string;
  caption?: BilingualText;
  isMain: boolean;
}

export interface PropertyAgent {
  name: string;
  phone: string;
  email: string;
}

export interface Property {
  _id: string;
  title: BilingualText;
  description: BilingualText;
  type: string;
  status: string;
  price: PropertyPrice;
  location: PropertyLocation;
  features: PropertyFeatures;
  images: PropertyImage[];
  agent?: PropertyAgent;
}

export interface PropertyFormData {
  title: BilingualText;
  description: BilingualText;
  type: string;
  status: string;
  price: PropertyPrice;
  location: PropertyLocation;
  features: PropertyFeatures;
  images: PropertyImage[];
}

export interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
}
