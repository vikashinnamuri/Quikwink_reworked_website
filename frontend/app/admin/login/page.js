"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include'
      });
      const data = await res.json();
      
      if (data.success) {
        // The cookie is automatically set by the browser.
        router.push('/admin');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error or server is down');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--background)', position: 'relative', overflow: 'hidden' }}>
      <div className="glow-blob glow-purple" style={{ top: '20%', left: '20%', width: '500px', height: '500px', opacity: 0.5 }}></div>
      <div className="glow-blob glow-cyan" style={{ bottom: '20%', right: '20%', width: '500px', height: '500px', opacity: 0.5 }}></div>
      
      <form onSubmit={handleLogin} className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '3rem 2rem', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <img src="/icon-192.png" alt="Quikwink" style={{ width: '48px', height: '48px', borderRadius: '12px' }} />
        </div>
        <h2 style={{ marginBottom: '0.5rem', textAlign: 'center', color: '#fff', fontSize: '1.5rem' }}>Admin Access</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>Secure dashboard authentication</p>
        
        {error && <p style={{ color: '#ef4444', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label" style={{ color: '#ccc' }}>Email</label>
          <input 
            type="email" 
            className="form-input" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </div>
        
        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="form-label" style={{ color: '#ccc' }}>Password</label>
          <input 
            type="password" 
            className="form-input" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Logging in...' : 'Log In'}
        </button>
      </form>
    </div>
  );
}
