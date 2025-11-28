import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import ExpenseForm from '../components/ExpenseForm';
import CategoryGrid from '../components/CategoryGrid';
import { MdEdit, MdDelete } from 'react-icons/md';

export default function Dashboard({ user, setUser }) {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = () => axios.get('/api/expenses').then(res => setExpenses(res.data));

  useEffect(() => { load(); }, []);

  const deleteExpense = async (id) => {
    if (confirm('Delete this expense?')) {
      await axios.delete(`/api/expenses/${id}`);
      load();
    }
  };

  const editExpense = (expense) => {
    setEditing(expense);
    setShowForm(true);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1e' }}>
      <Navbar setUser={setUser} />
      <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ color: '#667eea', fontSize: '36px' }}>Welcome, {user.name?.split(' ')[0]}!</h1>
        <CategoryGrid onSelect={cat => { setEditing(null); setShowForm(true); }} />

        {/* Expenses List */}
        <div style={{ marginTop: '50px' }}>
          <h2 style={{ color: '#667eea', marginBottom: '20px' }}>Recent Expenses</h2>
          {expenses.length === 0 ? (
            <p style={{ color: '#aaa', textAlign: 'center', padding: '40px' }}>No expenses yet. Click a category to add one!</p>
          ) : (
            <div style={{ display: 'grid', gap: '15px' }}>
              {expenses.map(exp => (
                <div
                  key={exp.id}
                  style={{
                    background: '#1e1e2e',
                    padding: '20px',
                    borderRadius: '15px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    border: '1px solid #333',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 5px 20px rgba(102,126,234,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                >
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: 'white', margin: '0 0 8px 0' }}>{exp.title}</h3>
                    <div style={{ display: 'flex', gap: '20px', color: '#aaa', fontSize: '14px' }}>
                      <span>{exp.category}</span>
                      <span>{exp.date}</span>
                      <span style={{ color: exp.type === 'income' ? '#27ae60' : '#e74c3c' }}>
                        {exp.type === 'income' ? '+' : '-'} ₹{exp.amount}
                      </span>
                    </div>
                  </div>

                  {/* Edit & Delete Buttons */}
                  <div style={{ display: 'flex', gap: '10px', marginLeft: '20px' }}>
                    <button
                      onClick={() => editExpense(exp)}
                      style={{
                        background: '#667eea',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        transition: 'all 0.3s'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#5568d3'}
                      onMouseLeave={e => e.currentTarget.style.background = '#667eea'}
                    >
                      <MdEdit /> Edit
                    </button>
                    <button
                      onClick={() => deleteExpense(exp.id)}
                      style={{
                        background: '#e74c3c',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        transition: 'all 0.3s'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#c0392b'}
                      onMouseLeave={e => e.currentTarget.style.background = '#e74c3c'}
                    >
                      <MdDelete /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button onClick={() => setShowForm(true)} style={{ position: 'fixed', bottom: 30, right: 30, width: 60, height: 60, borderRadius: '50%', background: '#667eea', color: 'white', fontSize: '30px', border: 'none', boxShadow: '0 10px 30px rgba(102,126,234,0.5)', cursor: 'pointer', transition: 'all 0.3s' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          +
        </button>

        {showForm && <ExpenseForm expense={editing} onClose={() => setShowForm(false)} onSave={load} />}
      </div>
    </div>
  );
}