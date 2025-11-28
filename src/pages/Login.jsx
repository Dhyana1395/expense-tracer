import { useState } from 'react';
import axios from 'axios';

export default function Login({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`/api/${isLogin ? 'login' : 'register'}`, form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + res.data.token;
      setUser(res.data.user);
    } catch (err) {
      alert(err.response?.data?.error || 'Error');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', padding: '50px', borderRadius: '20px', width: '400px', color: '#333', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
        <h1 style={{ textAlign: 'center', fontSize: '36px', color: '#667eea', marginBottom: '10px' }}>Expense Tracer</h1>
        <p style={{ textAlign: 'center', color: '#888' }}>{isLogin ? 'Welcome back!' : 'Create account'}</p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input placeholder="Full Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              style={{ width: '100%', padding: '14px', margin: '10px 0', borderRadius: '10px', border: '1px solid #ddd' }} />
          )}
          <input placeholder="Email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
            style={{ width: '100%', padding: '14px', margin: '10px 0', borderRadius: '10px', border: '1px solid #ddd' }} />
          <input placeholder="Password" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
            style={{ width: '100%', padding: '14px', margin: '10px 0', borderRadius: '10px', border: '1px solid #ddd' }} />

          <button type="submit" style={{ width: '100%', padding: '14px', background: '#667eea', color: 'white', border: 'none', borderRadius: '10px', fontSize: '18px', marginTop: '20px' }}>
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)} style={{ color: '#667eea', cursor: 'pointer', fontWeight: 'bold' }}>
            {isLogin ? 'Sign Up' : 'Sign In'}
          </span>
        </p>
      </div>
    </div>
  );
}