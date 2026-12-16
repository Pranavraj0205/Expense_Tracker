import { configureStore } from '@reduxjs/toolkit';
import auth from '../redux/authSlice';
import expenses from '../redux/expenseSlice';
import ui from '../redux/uiSlice';

export const store = configureStore({ reducer: { auth, expenses, ui } });
