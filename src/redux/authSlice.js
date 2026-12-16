import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../firebase/authService';

const wrap = (name, fn) =>
  createAsyncThunk(`auth/${name}`, async (arg, { rejectWithValue }) => {
    try { return await fn(arg); } catch (e) { return rejectWithValue(api.friendlyError(e)); }
  });

export const loginUser = wrap('login', ({ email, password }) => api.login(email, password));
export const registerUser = wrap('register', ({ name, email, password }) => api.register(name, email, password));
export const googleLogin = wrap('google', () => api.loginWithGoogle());
export const logoutUser = wrap('logout', () => api.logout());
export const sendResetEmail = wrap('reset', (email) => api.resetPassword(email));

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, initializing: true, loading: false, error: null },
  reducers: {
    setUser(state, { payload }) { state.user = payload; state.initializing = false; },
    clearAuthError(state) { state.error = null; },
  },
  extraReducers: (b) => {
    const all = [loginUser, registerUser, googleLogin, logoutUser, sendResetEmail];
    all.forEach((t) => {
      b.addCase(t.pending, (s) => { s.loading = true; s.error = null; });
      b.addCase(t.rejected, (s, a) => { s.loading = false; s.error = a.payload || 'Something went wrong.'; });
    });
    [loginUser, registerUser, googleLogin].forEach((t) =>
      b.addCase(t.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
    );
    b.addCase(logoutUser.fulfilled, (s) => { s.loading = false; s.user = null; });
    b.addCase(sendResetEmail.fulfilled, (s) => { s.loading = false; });
  },
});

export const { setUser, clearAuthError } = authSlice.actions;
export const selectUser = (s) => s.auth.user;
export default authSlice.reducer;
