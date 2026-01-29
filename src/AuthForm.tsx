import React, { useState } from 'react';

interface AuthFormProps {
  onAuthSuccess: (token: string) => void;
  mode: 'login' | 'register';
  switchMode: () => void;
}

const API_URL = process.env.REACT_APP_AUTH_API_URL || 'http://localhost:5259';

export default function AuthForm({ onAuthSuccess, mode, switchMode }: AuthFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      let payload: any = { username, password };
      if (mode === 'register') {
        payload.email = email;
        payload.isAdmin = isAdmin;
      }
      const res = await fetch(`${API_URL}/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');
      onAuthSuccess(data.token);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
        autoFocus
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      {mode === 'register' && (
        <>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <label style={{ display: 'block', margin: '8px 0' }}>
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={e => setIsAdmin(e.target.checked)}
            />
            {' '}Admin
          </label>
        </>
      )}
      <button type="submit" disabled={loading}>
        {loading ? (mode === 'login' ? 'Logging in...' : 'Registering...') : (mode === 'login' ? 'Login' : 'Register')}
      </button>
      <button type="button" className="switch-btn" onClick={switchMode}>
        {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
      </button>
      {error && <div className="auth-error">{error}</div>}
    </form>
  );
}
