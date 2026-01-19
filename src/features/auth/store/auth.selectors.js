import { AUTH_STATUS } from '../auth.constants';

export const selectAuth = (state) => state.auth;

export const selectUser = (state) => state.auth.user;

export const selectIsAuthenticated = (state) => 
  state.auth.status === AUTH_STATUS.AUTHENTICATED && state.auth.user !== null;

export const selectAuthLoading = (state) => 
  state.auth.status === AUTH_STATUS.LOADING;

export const selectAuthError = (state) => state.auth.error;

export const selectAuthToken = (state) => state.auth.token;
