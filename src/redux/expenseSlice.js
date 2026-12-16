import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import * as api from '../firebase/expenseService';

const fail = (e) =>
  e?.code === 'permission-denied' ? 'Permission denied. Check your Firestore rules.' : 'Could not save your changes. Try again.';

export const createExpense = createAsyncThunk('expenses/create', async (data, { getState, rejectWithValue }) => {
  try { await api.addExpense(getState().auth.user.uid, data); } catch (e) { return rejectWithValue(fail(e)); }
});
export const editExpense = createAsyncThunk('expenses/edit', async ({ id, data }, { rejectWithValue }) => {
  try { await api.updateExpense(id, data); } catch (e) { return rejectWithValue(fail(e)); }
});
export const removeExpense = createAsyncThunk('expenses/remove', async (id, { rejectWithValue }) => {
  try { await api.deleteExpense(id); } catch (e) { return rejectWithValue(fail(e)); }
});

const defaultFilters = { search: '', category: 'all', dateFrom: '', dateTo: '', sortBy: 'date', sortDir: 'desc' };

const expenseSlice = createSlice({
  name: 'expenses',
  initialState: { items: [], loading: true, error: null, filters: defaultFilters },
  reducers: {
    setExpenses(s, { payload }) { s.items = payload; s.loading = false; s.error = null; },
    setLoading(s, { payload }) { s.loading = payload; },
    setError(s, { payload }) { s.error = payload; s.loading = false; },
    clearExpenses(s) { s.items = []; s.loading = true; s.error = null; s.filters = defaultFilters; },
    setFilter(s, { payload }) { s.filters = { ...s.filters, ...payload }; },
    resetFilters(s) { s.filters = defaultFilters; },
  },
});

export const { setExpenses, setLoading, setError, clearExpenses, setFilter, resetFilters } = expenseSlice.actions;

export const selectExpenses = (s) => s.expenses.items;
export const selectFilters = (s) => s.expenses.filters;
export const selectFilteredExpenses = createSelector([selectExpenses, selectFilters], (items, f) => {
  const q = f.search.trim().toLowerCase();
  const dir = f.sortDir === 'asc' ? 1 : -1;
  return items
    .filter((e) =>
      (!q || e.title.toLowerCase().includes(q)) &&
      (f.category === 'all' || e.category === f.category) &&
      (!f.dateFrom || e.date >= f.dateFrom) &&
      (!f.dateTo || e.date <= f.dateTo))
    .sort((a, b) => {
      const d = f.sortBy === 'amount' ? a.amount - b.amount : a.date.localeCompare(b.date) || a.createdAt - b.createdAt;
      return d * dir;
    });
});
export default expenseSlice.reducer;
