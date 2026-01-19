// Application-wide constants

export const APP_NAME = 'React 19 Boilerplate';

export const APP_VERSION = '1.0.0';

export const DEFAULT_PAGE_SIZE = 20;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

export const STORAGE_KEYS = {
  TOKEN: 'token',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
  THEME: 'theme',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  JOBS: '/jobs',
  JOB_DETAIL: '/jobs/:id',
  NOT_FOUND: '/404',
};
