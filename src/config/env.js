// Environment configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const APP_ENV = import.meta.env.MODE || 'development';

export const IS_DEV = APP_ENV === 'development';

export const IS_PROD = APP_ENV === 'production';

// Feature flags
export const FEATURES = {
  ENABLE_AUTH: import.meta.env.VITE_ENABLE_AUTH !== 'false',
  ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
};
