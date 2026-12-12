import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

interface LoginPageProps {
  mode: 'admin' | 'officer';
}

export const LoginPage: React.FC<LoginPageProps> = ({ mode }) => {
  const { lang, setLang, t, loginAdmin, loginOfficer, navigate } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');

  const isAdmin = mode === 'admin';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const u = username.trim();
    if (!u || !password) {
      setError(t('emptyCreds'));
      return;
    }

    const ok = isAdmin ? loginAdmin(u, password) : loginOfficer(u, password);
    if (ok) {
      navigate(isAdmin ? '/admin-dashboard' : '/officer-dashboard');
    } else {
      setError(t('invalidCreds'));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
          <div className="lang-toggle" style={{ padding: '3px' }}>
            <button
              type="button"
              className={`lang-btn ${lang === 'bn' ? 'active' : ''}`}
              onClick={() => setLang('bn')}
              style={{ padding: '4px 10px', fontSize: '0.8rem', minHeight: '28px' }}
            >
              বাংলা
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
              style={{ padding: '4px 10px', fontSize: '0.8rem', minHeight: '28px' }}
            >
              EN
            </button>
          </div>
        </div>

        <div
          className="auth-icon-circle"
          style={
            isAdmin
              ? undefined
              : { background: 'var(--info-light)', color: 'var(--info)' }
          }
        >
          {isAdmin ? '🛡️' : '📋'}
        </div>

        <h2
          style={{
            textAlign: 'center',
            fontSize: isAdmin ? '1.5rem' : '1.45rem',
            fontWeight: 700,
            marginBottom: '4px',
          }}
        >
          {t(isAdmin ? 'adminLoginTitle' : 'officerLoginTitle')}
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            marginBottom: '20px',
          }}
        >
          {t('brandName')}
        </p>

        {error && <div className="auth-error-box">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="loginUsername">
              {t('usernameLabel')}
            </label>
            <input
              id="loginUsername"
              type="text"
              className="form-control"
              placeholder={lang === 'bn' ? 'ইউজারনেম লিখুন' : 'Enter username'}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="loginPassword">
              {t('passwordLabel')}
            </label>
            <div className="password-input-wrap">
              <input
                id="loginPassword"
                type={showPwd ? 'text' : 'password'}
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPwd((v) => !v)}
                aria-label="Show/Hide Password"
              >
                👁️
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {t('loginBtn')}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '18px' }}>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{ color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
          >
            {t('backToFarmer')}
          </button>
        </div>
      </div>
    </div>
  );
};
