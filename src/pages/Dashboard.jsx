import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { selectExpenses } from '../redux/expenseSlice';
import { openModal } from '../redux/uiSlice';
import { categoryMeta } from '../utils/constants';
import { formatCurrency } from '../utils/formatCurrency';
import ExpenseCard from '../components/ExpenseCard';
import Spinner from '../components/Spinner';

export default function Dashboard() {
  const dispatch = useDispatch();
  const items = useSelector(selectExpenses);
  const loading = useSelector((s) => s.expenses.loading);

  const data = useMemo(() => {
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const total = items.reduce((t, e) => t + e.amount, 0);
    const month = items.filter((e) => e.date.startsWith(monthKey)).reduce((t, e) => t + e.amount, 0);
    const highest = items.reduce((m, e) => (!m || e.amount > m.amount ? e : m), null);
    const byCat = {};
    items.forEach((e) => { byCat[e.category] = (byCat[e.category] || 0) + e.amount; });
    const categories = Object.entries(byCat).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      return { label: d.toLocaleString('en-IN', { month: 'short' }), total: items.filter((e) => e.date.startsWith(key)).reduce((t, e) => t + e.amount, 0) };
    });
    const recent = [...items].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt).slice(0, 5);
    return { total, month, highest, categories, months, recent };
  }, [items]);

  if (loading) return <Spinner />;
  if (!items.length) {
    return (
      <div className="empty">
        <h2>No expenses yet</h2>
        <p>Add your first expense to see totals, charts and monthly trends here.</p>
        <button className="btn primary" onClick={() => dispatch(openModal())}>Add expense</button>
      </div>
    );
  }
  const tip = { contentStyle: { background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10 }, formatter: (v) => formatCurrency(v) };

  return (
    <>
      <h1 className="page-title">Dashboard</h1>
      <div className="stats">
        <div className="stat lead"><span>This month</span><strong>{formatCurrency(data.month)}</strong></div>
        <div className="stat"><span>Total expenses</span><strong>{formatCurrency(data.total)}</strong></div>
        <div className="stat"><span>Transactions</span><strong>{items.length}</strong></div>
        <div className="stat"><span>Highest expense</span><strong>{formatCurrency(data.highest.amount)}</strong><small>{data.highest.title}</small></div>
      </div>
      <div className="grid2">
        <section className="panel">
          <h3>Monthly overview</h3>
          <div className="chart">
            <ResponsiveContainer>
              <BarChart data={data.months}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} width={48} />
                <Tooltip {...tip} cursor={{ fill: 'var(--line)', opacity: 0.4 }} />
                <Bar dataKey="total" fill="var(--brand)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="panel">
          <h3>Category breakdown</h3>
          <div className="chart">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data.categories} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" stroke="var(--surface)">
                  {data.categories.map((c) => <Cell key={c.name} fill={categoryMeta(c.name).color} />)}
                </Pie>
                <Tooltip {...tip} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="legend">
            {data.categories.slice(0, 5).map((c) => (
              <li key={c.name}><i style={{ background: categoryMeta(c.name).color }} />{c.name}<b>{formatCurrency(c.value)}</b></li>
            ))}
          </ul>
        </section>
      </div>
      <section className="panel">
        <div className="panel-head"><h3>Recent transactions</h3><Link to="/expenses">View all</Link></div>
        <div className="card-list always">{data.recent.map((e) => <ExpenseCard key={e.id} expense={e} />)}</div>
      </section>
    </>
  );
}
