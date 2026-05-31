// === EVENTS ===

export type EventStatus = 'DRAFT' | 'PUBLISHED' | 'CANCELLED';

export interface ImageAsset {
  id: string;
  url: string;
  thumbnail_url: string;
}

export interface Location {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface Event {
  id: string;
  name: string;
  venue_name: string;
  status: EventStatus;
  short_description: string;
  long_description: string;
  date: string; // ISO date-time
  main_image: ImageAsset;
  gallery_images: ImageAsset[];
}

export interface EventDetail extends Event {
  locations: Location[];
}
