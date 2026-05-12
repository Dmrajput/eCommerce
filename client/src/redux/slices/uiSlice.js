import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { cartDrawerOpen: false, mobileMenuOpen: false },
  reducers: {
    openCartDrawer(state) {
      state.cartDrawerOpen = true;
    },
    closeCartDrawer(state) {
      state.cartDrawerOpen = false;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    }
  }
});

export const { openCartDrawer, closeCartDrawer, toggleMobileMenu, closeMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;