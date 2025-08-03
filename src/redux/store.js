// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slice/authSlice.js';
import adminReducer from './slice/adminSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
  },
});
