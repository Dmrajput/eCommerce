import { createSlice } from '@reduxjs/toolkit';
import { readStorage, writeStorage } from '../../utils/storage';

const initialState = readStorage('greencart-cart', { items: [], couponCode: '', discount: 0 });

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart(state, action) {
      return { ...state, ...action.payload };
    },
    addLocalItem(state, action) {
      const existing = state.items.find((item) => item.key === action.payload.key);
      if (existing) {
        existing.quantity += action.payload.quantity || 1;
      } else {
        state.items.push(action.payload);
      }
      writeStorage('greencart-cart', state);
    },
    updateLocalQuantity(state, action) {
      const item = state.items.find((entry) => entry.key === action.payload.key);
      if (item) {
        item.quantity = action.payload.quantity;
      }
      writeStorage('greencart-cart', state);
    },
    removeLocalItem(state, action) {
      state.items = state.items.filter((item) => item.key !== action.payload);
      writeStorage('greencart-cart', state);
    },
    clearLocalCart(state) {
      state.items = [];
      state.couponCode = '';
      state.discount = 0;
      localStorage.removeItem('greencart-cart');
    }
  }
});

export const { setCart, addLocalItem, updateLocalQuantity, removeLocalItem, clearLocalCart } = cartSlice.actions;
export default cartSlice.reducer;