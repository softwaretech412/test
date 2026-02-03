// Mock data for events detail pages

export interface Artist {
  name: string;
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  content: string;
}

export interface EventMarker {
  id: number;
  x: number;
  y: number;
  image: string;
  borderColor: string;
  title: string;
  venue: string;
  attendees: number;
}

// Mock artists data
export const mockArtists: Artist[] = [
  { name: 'DJ Snake' },
  { name: 'Alesso' },
  { name: 'Tchami' },
  { name: 'Malaa' },
];

// Mock reviews data
export const mockReviews: Review[] = [
  {
    id: '1',
    user: 'María González',
    avatar: 'https://picsum.photos/seed/maria/100/100',
    rating: 5,
    date: '2d',
    content: '¡Increíble experiencia! El ambiente estuvo genial y la música espectacular. Definitivamente volveré.'
  },
  {
    id: '2',
    user: 'Carlos Ruiz',
    avatar: 'https://picsum.photos/seed/carlos/100/100',
    rating: 4,
    date: '5d',
    content: 'Muy buen evento, la organización fue excelente. Solo el sonido pudo haber estado mejor.'
  }
];

// Default tags for events
export const defaultTags = ['EDM', 'premium', 'masivo', 'festival'];

// Mock map markers
export const mockMapMarkers: EventMarker[] = [
  // Club venues
  { 
    id: 1, 
    x: 52, 
    y: 35, 
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=200&h=200&fit=crop', 
    borderColor: 'border-white/40',
    title: 'Electronic Nights',
    venue: 'Club Metropol',
    attendees: 1200
  },
  { 
    id: 2, 
    x: 30, 
    y: 60, 
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop', 
    borderColor: 'border-white/40',
    title: 'House Music Festival',
    venue: 'Bass Arena',
    attendees: 850
  },
  { 
    id: 3, 
    x: 70, 
    y: 25, 
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&h=200&fit=crop', 
    borderColor: 'border-white/40',
    title: 'DJ Championship',
    venue: 'Pulse Nightclub',
    attendees: 1500
  },
  
  // Underground/Bajo Mundo venues
  { 
    id: 4, 
    x: 20, 
    y: 40, 
    image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=200&h=200&fit=crop', 
    borderColor: 'border-purple-400',
    title: 'Underground Sessions',
    venue: 'Basement Sounds',
    attendees: 300
  },
  { 
    id: 5, 
    x: 65, 
    y: 70, 
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop', 
    borderColor: 'border-purple-400',
    title: 'Alternative Beats',
    venue: 'The Underground',
    attendees: 450
  },
  
  // Electronic music venues
  { 
    id: 6, 
    x: 40, 
    y: 20, 
    image: 'https://images.unsplash.com/photo-1571266028243-d220c6a8b0e3?w=200&h=200&fit=crop', 
    borderColor: 'border-blue-400',
    title: 'Techno Marathon',
    venue: 'Rhythm Factory',
    attendees: 900
  },
  { 
    id: 7, 
    x: 80, 
    y: 50, 
    image: 'https://images.unsplash.com/photo-1508854710579-5cecc3a9ff17?w=200&h=200&fit=crop', 
    borderColor: 'border-blue-400',
    title: 'EDM Spectacular',
    venue: 'Neon Dreams',
    attendees: 2000
  },
  
  // Other venues
  { 
    id: 8, 
    x: 15, 
    y: 80, 
    image: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=200&h=200&fit=crop', 
    borderColor: 'border-yellow-400',
    title: 'Live Music Night',
    venue: 'Acoustic Hall',
    attendees: 600
  },
  { 
    id: 9, 
    x: 85, 
    y: 15, 
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=200&h=200&fit=crop', 
    borderColor: 'border-green-400',
    title: 'Jazz Evening',
    venue: 'Blue Note Lounge',
    attendees: 250
  }
];

// Default additional images for event carousel
export const defaultEventImages = [
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
];

// Helper function to get mock data for an event
export const getEventMockData = (eventId: string) => {
  return {
    tags: defaultTags,
    artists: mockArtists,
    reviews: mockReviews
  };
};

// Helper function to get event images array (main image + additional images)
export const getEventImages = (mainImage: string): string[] => {
  return [mainImage, ...defaultEventImages];
};
