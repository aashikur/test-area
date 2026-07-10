import { configureStore } from '@reduxjs/toolkit';
import { rlsApi } from './api';

export const makeStore = () => {
  return configureStore({
    reducer: {
      [rlsApi.reducerPath]: rlsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(rlsApi.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
