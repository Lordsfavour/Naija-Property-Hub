import { Timestamp } from "firebase/firestore";

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: 'House' | 'Apartment' | 'Land';
  bedrooms: number;
  bathrooms: number;
  area: number; // in sq meters
  images: string[]; // image urls or data URIs
  videos?: string[]; // video urls
  agentId: string;
  isFeatured?: boolean;
  isSold?: boolean;
  amenities: string[];
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  imageId: string; // image id from placeholder-images.json
}

export interface Testimonial {
  id: string;
  agentId: string;
  creatorId: string;
  author: string;
  content: string;
  rating: number;
  location?: string;
  imageId: string; // image id from placeholder-images.json
  date: Timestamp;
}
