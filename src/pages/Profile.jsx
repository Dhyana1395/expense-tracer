import Navbar from '../components/Navbar';

export default function Profile({ user, setUser }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1e' }}>
      <Navbar setUser={setUser} />
      <div style={{ padding: '50px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ background: '#667eea', width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 30px', fontSize: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
          {user.name?.[0]?.toUpperCase()}
        </div>
        <h1 style={{ color: 'white', fontSize: '36px' }}>{user.name}</h1>
        <p style={{ color: '#aaa', fontSize: '20px' }}>{user.email}</p>
        <div style={{ marginTop: '50px', background: '#1e1e2e', padding: '30px', borderRadius: '20px' }}>
          <h2 style={{ color: '#667eea' }}>Account Settings</h2>
          <p style={{ color: '#ccc' }}>Change Password • Dark Mode • Notifications</p>
          <button style={{ marginTop: '20px', padding: '12px 30px', background: '#667eea', border: 'none', borderRadius: '10px', color: 'white' }}>
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}