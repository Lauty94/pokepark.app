import { configureStore } from '@reduxjs/toolkit';
import skateparksReducer from './skateparksSlice';

export const store = configureStore({
  reducer: {
    skateparks: skateparksReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
