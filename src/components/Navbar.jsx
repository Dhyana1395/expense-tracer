import { NavLink } from 'react-router-dom';

export default function Navbar({ setUser }) {
  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <nav style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', padding: '15px 30px', position: 'sticky', top: 0, zIndex: 1000 }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#667eea', fontSize: '28px' }}>Expense Tracer</h1>
        <div style={{ display: 'flex', gap: '30px', fontSize: '18px' }}>
          <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#667eea' : 'white', fontWeight: isActive ? 'bold' : 'normal' })}>Home</NavLink>
          <NavLink to="/budgets" style={({ isActive }) => ({ color: isActive ? '#667eea' : 'white' })}>Budgets</NavLink>
          <NavLink to="/reports" style={({ isActive }) => ({ color: isActive ? '#667eea' : 'white' })}>Reports</NavLink>
          <NavLink to="/profile" style={({ isActive }) => ({ color: isActive ? '#667eea' : 'white' })}>Profile</NavLink>
        </div>
        <button onClick={logout} style={{ background: '#e74c3c', padding: '10px 20px', border: 'none', borderRadius: '10px', color: 'white', cursor: 'pointer' }}>
          Logout
        </button>
      </div>
    </nav>
  );
}