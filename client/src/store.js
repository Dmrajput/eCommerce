import { configureStore } from '@reduxjs/toolkit';
import authReducer from './redux/slices/authSlice';
import cartReducer from './redux/slices/cartSlice';
import wishlistReducer from './redux/slices/wishlistSlice';
import uiReducer from './redux/slices/uiSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    ui: uiReducer
  }
});

export default store;