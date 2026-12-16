import {
  collection, addDoc, updateDoc, deleteDoc, doc, query, where, onSnapshot, serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebaseConfig';

const expensesRef = collection(db, 'expenses');

const clean = (d) => ({
  title: d.title.trim(),
  amount: Number(d.amount),
  category: d.category,
  description: (d.description || '').trim(),
  date: d.date,
  paymentMethod: d.paymentMethod,
});

export const addExpense = (uid, data) =>
  addDoc(expensesRef, { ...clean(data), userId: uid, createdAt: serverTimestamp() });

export const updateExpense = (id, data) => updateDoc(doc(db, 'expenses', id), clean(data));

export const deleteExpense = (id) => deleteDoc(doc(db, 'expenses', id));

// Only the signed-in user's documents are queried; sorting happens client-side (no composite index needed).
export const subscribeToExpenses = (uid, onData, onError) =>
  onSnapshot(
    query(expensesRef, where('userId', '==', uid)),
    (snap) =>
      onData(
        snap.docs.map((d) => {
          const x = d.data();
          return { id: d.id, ...x, createdAt: x.createdAt?.toMillis?.() ?? Date.now() };
        })
      ),
    onError
  );
