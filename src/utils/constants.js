export const CATEGORIES = [
  { name: 'Food & Dining', color: '#e0793a' }, { name: 'Transport', color: '#3b82c4' },
  { name: 'Shopping', color: '#b05fc4' }, { name: 'Bills & Utilities', color: '#d4a017' },
  { name: 'Rent', color: '#1f8a70' }, { name: 'Health', color: '#d9534f' },
  { name: 'Entertainment', color: '#5b6ee1' }, { name: 'Education', color: '#2aa5b8' },
  { name: 'Travel', color: '#8a9a2b' }, { name: 'Other', color: '#7a8c95' },
];
export const PAYMENT_METHODS = ['Cash', 'UPI', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallet'];
export const categoryMeta = (n) => CATEGORIES.find((c) => c.name === n) || CATEGORIES[CATEGORIES.length - 1];
export const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
