import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Other"];

export default function Budgets({ user }) {
  const [budgets, setBudgets] = useState({});

  useEffect(() => {
    axios.get('/api/budgets').then(res => {
      const map = {};
      res.data.forEach(b => map[b.category] = b.amount);
      setBudgets(map);
    });
  }, []);

  const saveBudget = (cat, amount) => {
    axios.post('/api/budgets', { category: cat, amount: parseFloat(amount) });
    setBudgets(prev => ({ ...prev, [cat]: parseFloat(amount) }));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1e' }}>
      <Navbar setUser={() => {}} />
      <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
        <h1 style={{ color: '#667eea', fontSize: '36px', textAlign: 'center' }}>Set Monthly Budgets</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '40px' }}>
          {categories.map(cat => (
            <div key={cat} style={{ background: '#1e1e2e', padding: '25px', borderRadius: '15px' }}>
              <h3 style={{ color: '#667eea' }}>{cat}</h3>
              <input
                type="number"
                placeholder="Enter budget amount"
                defaultValue={budgets[cat] || ''}
                onBlur={(e) => saveBudget(cat, e.target.value)}
                style={{ width: '100%', padding: '12px', marginTop: '10px', borderRadius: '10px', background: '#16213e', border: 'none', color: 'white' }}
              />
              <div style={{ marginTop: '15px', height: '10px', background: '#333', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{ width: budgets[cat] ? '70%' : '0%', height: '100%', background: '#667eea', transition: '0.4s' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}