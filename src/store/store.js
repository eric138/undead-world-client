import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice.js';
import blocksReducer from './blocksSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    blocks: blocksReducer,
  },
})