export const PAGE_ROUTES = {
  home: '/',
  building: '/batiment',
  wellness: '/bien-etre',
  memberships: '/abonnements',
  events: '/evenements',
  experience: '/experience',
  reviews: '/avis',
  contact: '/contact',
} as const;

export type PageKey = keyof typeof PAGE_ROUTES;
export type Lang = 'fr' | 'en';

export const CLUB_IMAGE_URL = '/assets/aistudio/fit_in_photos__64_of_139__-_Copy_43e58456.jpg';
export const CLINIC_IMAGE_URL = '/assets/clinic-wellness.jpg';
export const SPA_IMAGE_URL = '/assets/spa-thermal.jpg';
export const LOUNGE_IMAGE_URL = '/assets/club/espace-detente.webp';
export const GYM_IMAGE_URL = '/assets/club/salle-de-sport.webp';
export const MEETING_ROOM_IMAGE_URL = '/assets/club/salle-de-reunion.webp';
export const SAUNA_IMAGE_URL = '/assets/club/sauna.webp';
export const HAMMAM_IMAGE_URL = '/assets/club/hammam.webp';
export const SITE_ORIGIN = 'https://fitininternational.com';
