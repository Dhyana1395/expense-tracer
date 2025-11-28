import { useState } from 'react';
import axios from 'axios';

export default function ExpenseForm({ expense, onClose, onSave }) {
  const [form, setForm] = useState({
    title: expense?.title || '',
    amount: expense?.amount || '',
    category: expense?.category || 'Food',
    date: expense?.date || new Date().toISOString().split('T')[0],
    type: expense?.type || 'expense'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (expense) {
        await axios.put(`/api/expenses/${expense.id}`, { ...form, amount: parseFloat(form.amount) });
      } else {
        await axios.post('/api/expenses', { ...form, amount: parseFloat(form.amount) });
      }
      onSave();
      onClose();
    } catch { alert('Failed'); }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
      <div style={{ background: '#1a1a2e', padding: '40px', borderRadius: '20px', width: '500px', color: 'white' }}>
        <h2>{expense ? 'Edit' : 'Add'} {form.type === 'income' ? 'Income' : 'Expense'}</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required
            style={{ width: '100%', padding: '14px', margin: '10px 0', borderRadius: '10px', background: '#16213e', border: 'none', color: 'white' }} />
          <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required
            style={{ width: '100%', padding: '14px', margin: '10px 0', borderRadius: '10px', background: '#16213e', border: 'none', color: 'white' }} />
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
            style={{ width: '100%', padding: '14px', margin: '10px 0', borderRadius: '10px', background: '#16213e', border: 'none', color: 'white' }}>
            <option>Food</option><option>Transport</option><option>Shopping</option><option>Bills</option><option>Entertainment</option><option>Health</option><option>Other</option>
          </select>
          <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required
            style={{ width: '100%', padding: '14px', margin: '10px 0', borderRadius: '10px', background: '#16213e', border: 'none', color: 'white' }} />
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="submit" style={{ flex: 1, padding: '14px', background: '#667eea', border: 'none', borderRadius: '10px' }}>Save</button>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: '14px', background: '#444', border: 'none', borderRadius: '10px' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}