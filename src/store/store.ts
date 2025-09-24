import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import profileReducer from './profileSlice';
import userReducer from './userSlice'
import authReducer from './authSlice'

const store = configureStore({
  reducer: {
    products: productsReducer,
    profile: profileReducer,
    user: userReducer,
    auth: authReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
