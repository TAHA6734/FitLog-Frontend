// Ortam değişkenleri .env / .env.local dosyasından okunur (bkz. .env.example).
// Değer verilmezse yerel geliştirme adresleri kullanılır.
export const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://localhost:7203').replace(/\/+$/, '');
export const API_URL = `${API_BASE_URL}/api`;
export const HUB_URL = `${API_BASE_URL}/hubs`;
export const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  '454646212937-v6shm2aq0nn2s2m6krj0d0vaqnka92c4.apps.googleusercontent.com';
