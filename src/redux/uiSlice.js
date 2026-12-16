import { createSlice } from '@reduxjs/toolkit';

const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null;
const prefersDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;

const uiSlice = createSlice({
  name: 'ui',
  initialState: { theme: stored || (prefersDark ? 'dark' : 'light'), sidebarOpen: false, modal: { open: false, expense: null } },
  reducers: {
    toggleTheme(s) { s.theme = s.theme === 'dark' ? 'light' : 'dark'; },
    setSidebar(s, { payload }) { s.sidebarOpen = payload; },
    openModal(s, { payload }) { s.modal = { open: true, expense: payload || null }; },
    closeModal(s) { s.modal = { open: false, expense: null }; },
  },
});
export const { toggleTheme, setSidebar, openModal, closeModal } = uiSlice.actions;
export default uiSlice.reducer;
