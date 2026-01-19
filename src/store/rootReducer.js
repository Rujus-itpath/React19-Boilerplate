import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '../features/auth/store/auth.slice';
import jobsReducer from '../features/jobs/store/jobs.slice';

const rootReducer = combineReducers({
  auth: authReducer,
  jobs: jobsReducer,
});

export default rootReducer;
