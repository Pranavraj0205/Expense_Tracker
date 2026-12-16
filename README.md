# Ledgerly – Expense Tracker

A responsive expense tracker built with **React, Redux Toolkit, Firebase Authentication and Cloud Firestore**. Each user sees only their own data, the UI updates live through Firestore listeners, and expenses export to Excel.

## Features
- Email/password and Google sign-in, logout, password reset, persistent sessions, protected routes
- Expense CRUD in a modal form, with real-time sync across tabs and devices
- Search by title, filter by category and date range, sort by date or amount
- Dashboard: total, this month, transaction count, highest expense, recent transactions, category breakdown, 6-month overview
- Excel export (all or filtered) with SheetJS: `expense-history.xlsx`
- Light/dark theme, responsive sidebar layout, toasts, loading and empty states
- Redux Toolkit with three slices: `auth`, `expenses`, `ui`
- Firestore security rules limiting every read and write to the owner

## Tech stack
React 18, Vite, Redux Toolkit, React Router, Firebase 10, Recharts, SheetJS (xlsx), React Icons, React Hot Toast, CSS3.

## Setup
1. `npm install`
2. Create a project at https://console.firebase.google.com.
3. **Authentication** → Sign-in method → enable **Email/Password** and **Google**.
4. **Firestore Database** → create a database (production mode).
5. **Project settings** → Your apps → add a **Web app** and copy its config.
6. `cp .env.example .env` and fill in the six `VITE_FIREBASE_*` values.
7. Publish the rules in `firestore.rules` (Firestore → Rules tab, or `firebase deploy --only firestore:rules`).
8. `npm run dev` and open http://localhost:5173.

For deployment, add your hosting domain under Authentication → Settings → Authorized domains.

## Project structure
```
src/
  app/store.js
  components/  Navbar, Sidebar, ExpenseForm, ExpenseTable, ExpenseCard, ProtectedRoute, ...
  pages/       Login, Register, Dashboard, Expenses, Profile
  redux/       authSlice, expenseSlice, uiSlice
  firebase/    firebaseConfig, authService, expenseService
  hooks/       useAuthListener, useExpenseSync
  utils/       exportToExcel, formatCurrency, constants
  styles/index.css
```
Firebase calls live only in `src/firebase`; Redux thunks and hooks call those services.

## Screenshots
Add your own captures to `docs/screenshots/` and link them here:
`![Dashboard](docs/screenshots/dashboard.png)`

## Push to GitHub
```bash
git init
git add .
git commit -m "feat: initial Expense Tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/expense-tracker.git
git push -u origin main
```
Never commit `.env`; it is listed in `.gitignore`.
