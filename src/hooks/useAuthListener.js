import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { listenToAuth } from '../firebase/authService';
import { setUser } from '../redux/authSlice';

// Keeps Redux in sync with Firebase's persisted session.
export default function useAuthListener() {
  const dispatch = useDispatch();
  useEffect(() => listenToAuth((u) => dispatch(setUser(u)), () => dispatch(setUser(null))), [dispatch]);
}
