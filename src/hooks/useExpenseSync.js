import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { subscribeToExpenses } from '../firebase/expenseService';
import { setExpenses, setLoading, setError, clearExpenses } from '../redux/expenseSlice';

// Real-time Firestore listener: every add/edit/delete updates Redux (and the UI) automatically.
export default function useExpenseSync() {
  const dispatch = useDispatch();
  const uid = useSelector((s) => s.auth.user?.uid);
  useEffect(() => {
    if (!uid) return undefined;
    dispatch(setLoading(true));
    const unsub = subscribeToExpenses(
      uid,
      (items) => dispatch(setExpenses(items)),
      (err) => dispatch(setError(err.code === 'permission-denied' ? 'Permission denied. Check your Firestore rules.' : 'Could not load expenses.'))
    );
    return () => { unsub(); dispatch(clearExpenses()); };
  }, [uid, dispatch]);
}
