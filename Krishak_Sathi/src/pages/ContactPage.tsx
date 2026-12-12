import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const { lang, t, fn } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFeedback({ text: t('contactError'), isError: true });
      return;
    }
    setFeedback({ text: t('contactSuccess'), isError: false });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <>
      <div className="page-banner">
        <h2 className="page-title">{t('contactPageTitle')}</h2>
      </div>

      <div className="contact-grid">
        <div
          className="card"
          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{t('contactIntroTitle')}</h3>
          <p style={{ color: 'var(--text-secondary)' }}>{t('contactIntroText')}</p>

          <div className="detail-block">
            <h4>📍 {lang === 'bn' ? 'অফিস ঠিকানা' : 'Office Address'}</h4>
            <p>
              {lang === 'bn'
                ? 'কৃষকসাথী তথ্য কেন্দ্র, ঢাকা, বাংলাদেশ'
                : 'Krishok Sathi Information Center, Dhaka, Bangladesh'}
            </p>
          </div>
          <div className="detail-block">
            <h4>📧 {lang === 'bn' ? 'ইমেইল' : 'Email'}</h4>
            <p>support@krishoksathi.bd</p>
          </div>
          <div className="detail-block">
            <h4>📞 {lang === 'bn' ? 'হেল্পলাইন' : 'Helpline'}</h4>
            <p className="tabular-nums">
              <span className="num-display">{fn('+880 1700-000000')}</span> (
              {lang === 'bn' ? 'সকাল ৯টা – বিকাল ৫টা' : '9 AM – 5 PM'})
            </p>
          </div>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="contactName">
                {t('contactName')}
              </label>
              <input
                id="contactName"
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contactEmail">
                {t('contactPhoneEmail')}
              </label>
              <input
                id="contactEmail"
                type="text"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contactSubject">
                {t('contactSubject')}
              </label>
              <input
                id="contactSubject"
                type="text"
                className="form-control"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contactMessage">
                {t('contactMessage')}
              </label>
              <textarea
                id="contactMessage"
                className="form-control"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {t('contactSubmit')}
            </button>

            {feedback && (
              <div
                style={{
                  marginTop: '14px',
                  padding: '12px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  background: feedback.isError ? 'var(--danger-light)' : 'var(--success-light)',
                  color: feedback.isError ? 'var(--danger)' : 'var(--success)',
                }}
              >
                {feedback.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
};
