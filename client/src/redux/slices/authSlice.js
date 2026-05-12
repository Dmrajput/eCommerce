import { createSlice } from '@reduxjs/toolkit';
import { readStorage, writeStorage } from '../../utils/storage';

const initialState = readStorage('greencart-auth', { token: null, user: null });

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      writeStorage('greencart-auth', state);
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem('greencart-auth');
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;