import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,   // যত slice আছে, সব এখানে যোগ করবে
    // user: userReducer,
    // cart: cartReducer,
  },
});