// Adapted from the IBM Developer Skills Network e-plantShopping starter.
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice.jsx';

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
