export type AdventureDuration = 'short' | 'medium' | 'long';
export type AdventurePrice = 'budget' | 'standard' | 'premium';
export type AdventureType = 'hike' | 'sightseeing' | 'sport' | 'spots';

export interface Adventure {
  id: number;
  title: string;
  city: string;
  duration: AdventureDuration;
  price: AdventurePrice;
  type: AdventureType;
  description: string;
  lat: number;
  lng: number;
}

export const adventures: Adventure[] = [
  {
    id: 1,
    title: 'Sunrise Peak Hike',
    city: 'Munich',
    duration: 'short',
    price: 'standard',
    type: 'hike',
    lat: 48.137154,
    lng: 11.576124,
    description: 'A scenic 2-hour hike with lake and city views.'
  },
  {
    id: 2,
    title: 'City Street Art Tour',
    city: 'Berlin',
    duration: 'medium',
    price: 'budget',
    type: 'sightseeing',
    lat: 52.520008,
    lng: 13.404954,
    description: 'Discover hidden murals, local galleries, and street culture.'
  },
  {
    id: 3,
    title: 'River Kayak Sprint',
    city: 'Hamburg',
    duration: 'short',
    price: 'premium',
    type: 'sport',
    lat: 53.551086,
    lng: 9.993682,
    description: 'A fast-paced kayak adventure through the harbor.'
  },
  {
    id: 4,
    title: 'Historic Spots Walk',
    city: 'Frankfurt',
    duration: 'medium',
    price: 'standard',
    type: 'spots',
    lat: 50.110924,
    lng: 8.682127,
    description: 'Visit iconic landmarks and charming hidden corners.'
  },
  {
    id: 5,
    title: 'Forest Trail Challenge',
    city: 'Munich',
    duration: 'long',
    price: 'premium',
    type: 'hike',
    lat: 48.096385,
    lng: 11.600721,
    description: 'A longer hike through forest trails and panoramic lookouts.'
  }
];
