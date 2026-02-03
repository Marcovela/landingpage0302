
export interface MediaItem {
  url: string;
  type: 'image' | 'video';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: string;
  priceInfo: string;
  images: string[];
  icon: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  media: MediaItem[]; // Cambiado de images a media para soportar videos
}

export type LegalPage = 'privacy' | 'terms' | 'complaints' | null;
