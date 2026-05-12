import { createSlice } from '@reduxjs/toolkit';
import { readStorage, writeStorage } from '../../utils/storage';

const initialState = readStorage('greencart-wishlist', { items: [] });

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action) {
      const exists = state.items.includes(action.payload);
      state.items = exists ? state.items.filter((id) => id !== action.payload) : [...state.items, action.payload];
      writeStorage('greencart-wishlist', state);
    }
  }
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;