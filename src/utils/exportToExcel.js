import * as XLSX from 'xlsx';

export function exportToExcel(expenses, filename = 'expense-history.xlsx') {
  const rows = expenses.map((e) => ({
    Title: e.title,
    'Amount (INR)': Number(e.amount),
    Category: e.category,
    Description: e.description || '',
    Date: e.date,
    'Payment Method': e.paymentMethod,
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const keys = Object.keys(rows[0]);
  ws['!cols'] = keys.map((k) => ({ wch: Math.min(50, Math.max(k.length, ...rows.map((r) => String(r[k]).length)) + 2) }));
  ws['!autofilter'] = { ref: ws['!ref'] };
  rows.forEach((_, i) => { const c = ws[`B${i + 2}`]; if (c) c.z = '#,##0.00'; });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Expenses');
  XLSX.writeFile(wb, filename);
}
