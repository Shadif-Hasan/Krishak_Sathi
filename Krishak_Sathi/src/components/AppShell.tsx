import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ALL_DISTRICTS, KRISHOK_DIVISIONS } from '../data/locations';
import type { PageRoute } from '../types';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const {
    route,
    navigate,
    lang,
    setLang,
    t,
    fn,
    fd,
    districtId,
    setDistrictId,
    getDistrictLabel,
    role,
    logout,
    districtNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    toasts,
    locationModalOpen,
    setLocationModalOpen,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedDiv, setSelectedDiv] = useState('all');
  const [districtSearch, setDistrictSearch] = useState('');

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const unreadCount = useMemo(
    () => districtNotifications.filter((n) => !n.read).length,
    [districtNotifications]
  );

  const filteredDistricts = useMemo(() => {
    const q = districtSearch.trim().toLowerCase();
    return ALL_DISTRICTS.filter((d) => {
      const matchDiv = selectedDiv === 'all' || d.divisionId === selectedDiv;
      const matchQ =
        !q || d.nameBn.toLowerCase().includes(q) || d.nameEn.toLowerCase().includes(q);
      return matchDiv && matchQ;
    });
  }, [selectedDiv, districtSearch]);

  const handleNavClick = (to: PageRoute) => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
    setNotifOpen(false);
    navigate(to);
  };

  const navItems: Array<{ to: PageRoute; icon: string; label: string }> = [
    { to: '/', icon: '🏠', label: t('navDashboard') },
    { to: '/weather', icon: '🌦️', label: t('navWeather') },
    { to: '/market-prices', icon: '📊', label: t('navMarket') },
    { to: '/crops', icon: '🌱', label: t('navCrops') },
    { to: '/advice', icon: '📖', label: t('navAdvice') },
    { to: '/contact', icon: '📞', label: t('navContact') },
  ];

  const profileAvatar = role === 'admin' ? '🛡️' : role === 'officer' ? '👨‍🌾' : '🌾';
  const profileLabel =
    role === 'admin' ? t('roleAdmin') : role === 'officer' ? t('roleOfficer') : t('roleFarmer');
  const mobileProfileLabel =
    lang === 'bn'
      ? role === 'admin'
        ? 'অ্যাডমিন'
        : role === 'officer'
        ? 'কর্মকর্তা'
        : 'কৃষক'
      : role === 'admin'
      ? 'Admin'
      : role === 'officer'
      ? 'Officer'
      : 'Farmer';

  return (
    <div className="app-shell">
      {mobileMenuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Dark Agricultural-Green Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">🌾</div>
          <div className="brand-text">
            <h1>{t('brandName')}</h1>
            <span>{t('brandTagline')}</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <div className="nav-section-label">{t('navMainLabel')}</div>
          {navItems.map((item) => (
            <button
              key={item.to}
              type="button"
              onClick={() => handleNavClick(item.to)}
              className={`nav-link ${route === item.to ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}

          {role !== 'farmer' && (
            <>
              <div className="nav-section-label">{t('navManageLabel')}</div>
              {role === 'admin' && (
                <button
                  type="button"
                  onClick={() => handleNavClick('/admin-dashboard')}
                  className={`nav-link ${route === '/admin-dashboard' ? 'active' : ''}`}
                >
                  <span className="nav-icon">🛡️</span>
                  <span>{t('navAdminDash')}</span>
                </button>
              )}
              {role === 'officer' && (
                <button
                  type="button"
                  onClick={() => handleNavClick('/officer-dashboard')}
                  className={`nav-link ${route === '/officer-dashboard' ? 'active' : ''}`}
                >
                  <span className="nav-icon">📋</span>
                  <span>{t('navOfficerDash')}</span>
                </button>
              )}
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-demo-note">
            <span>
              {role === 'admin' ? '🛡️' : role === 'officer' ? '📋' : '🌾'}
            </span>
            <span>
              {role === 'admin'
                ? lang === 'bn'
                  ? 'পূর্ণ অ্যাডমিন অনুমতি'
                  : 'Full Admin Access'
                : role === 'officer'
                ? t('roleOfficer')
                : t('brandTagline')}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="main-wrapper">
        <header className="top-header">
          <div className="header-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              ☰
            </button>
            <button
              type="button"
              className="location-trigger-btn"
              onClick={() => setLocationModalOpen(true)}
            >
              <span>📍</span>
              <span className="loc-label-prefix">{t('locationPrefix')}</span>
              <span>{getDistrictLabel()}</span>
              <span>▾</span>
            </button>
          </div>

          <div className="header-right">
            <div className="lang-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`lang-btn ${lang === 'bn' ? 'active' : ''}`}
                onClick={() => setLang('bn')}
              >
                বাংলা
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            {/* Notification Bell */}
            <div className="notif-wrapper" ref={notifRef}>
              <button
                type="button"
                className="notif-bell-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-label={t('notificationsTitle')}
              >
                <span>🔔</span>
                {unreadCount > 0 && (
                  <span className="notif-badge tabular-nums">{fn(unreadCount)}</span>
                )}
              </button>

              {notifOpen && (
                <div className="notif-dropdown" onClick={(e) => e.stopPropagation()}>
                  <div className="notif-dropdown-header">
                    <strong>{t('notificationsTitle')}</strong>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={markAllNotificationsRead}
                    >
                      {t('markAllRead')}
                    </button>
                  </div>
                  <div className="notif-list">
                    {districtNotifications.length === 0 ? (
                      <div
                        style={{
                          padding: '20px',
                          textAlign: 'center',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {t('noNotifications')}
                      </div>
                    ) : (
                      districtNotifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className={`notif-item ${n.read ? '' : 'unread'}`}
                        >
                          <div className="notif-item-icon">{n.icon || '🔔'}</div>
                          <div className="notif-item-body">
                            <h4>{fn(lang === 'bn' ? n.titleBn : n.titleEn)}</h4>
                            <p>{fn(lang === 'bn' ? n.descBn : n.descEn)}</p>
                            <div className="notif-item-meta">
                              <span>
                                📅 <span className="num-display">{fd(n.date)}</span>
                              </span>
                              <span>•</span>
                              <span>
                                {n.districtId === 'all'
                                  ? lang === 'bn'
                                    ? 'সকল জেলা'
                                    : 'All Districts'
                                  : getDistrictLabel(n.districtId)}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Top-Right Profile Dropdown */}
            <div className="profile-wrapper" ref={profileRef}>
              <button
                type="button"
                className="profile-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
              >
                <span
                  className={`profile-avatar ${
                    role === 'admin'
                      ? 'role-admin'
                      : role === 'officer'
                      ? 'role-officer'
                      : ''
                  }`}
                >
                  {profileAvatar}
                </span>
                <span className="profile-label-text profile-label-desktop">{profileLabel}</span>
                <span className="profile-label-text profile-label-mobile">{mobileProfileLabel}</span>
                <span>▾</span>
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <button
                    type="button"
                    onClick={() => handleNavClick('/')}
                    className={`profile-menu-item ${role === 'farmer' ? 'active-role' : ''}`}
                  >
                    <span>🌾</span>
                    <span>{t('menuFarmer')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/admin-login')}
                    className={`profile-menu-item ${role === 'admin' ? 'active-role' : ''}`}
                  >
                    <span>🛡️</span>
                    <span>{t('menuAdminLogin')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/officer-login')}
                    className={`profile-menu-item ${role === 'officer' ? 'active-role' : ''}`}
                  >
                    <span>📋</span>
                    <span>{t('menuOfficerLogin')}</span>
                  </button>

                  {role === 'admin' && (
                    <>
                      <div className="profile-menu-divider" />
                      <button
                        type="button"
                        onClick={() => handleNavClick('/admin-dashboard')}
                        className="profile-menu-item"
                      >
                        <span>⚙️</span>
                        <span>{t('menuGoAdmin')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          logout();
                        }}
                        className="profile-menu-item"
                      >
                        <span>🚪</span>
                        <span>{t('menuLogout')}</span>
                      </button>
                    </>
                  )}

                  {role === 'officer' && (
                    <>
                      <div className="profile-menu-divider" />
                      <button
                        type="button"
                        onClick={() => handleNavClick('/officer-dashboard')}
                        className="profile-menu-item"
                      >
                        <span>📊</span>
                        <span>{t('menuGoOfficer')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          logout();
                        }}
                        className="profile-menu-item"
                      >
                        <span>🚪</span>
                        <span>{t('menuLogout')}</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="page-content">{children}</main>

        <footer className="app-footer">
          <span className="tabular-nums">
            © <span className="num-display">{fn('2026')}</span> {t('brandName')}
          </span>
          <span>{t('brandTagline')}</span>
        </footer>
      </div>

      {/* Location Picker Modal (All 8 Divisions & 64 Districts) */}
      {locationModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setLocationModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{t('selectLocationTitle')}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setLocationModalOpen(false)}
                aria-label={t('close')}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="location-picker-grid">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">{t('divisionLabel')}</label>
                  <select
                    className="form-control"
                    value={selectedDiv}
                    onChange={(e) => setSelectedDiv(e.target.value)}
                  >
                    <option value="all">{t('allDivisions')}</option>
                    {KRISHOK_DIVISIONS.map((div) => (
                      <option key={div.id} value={div.id}>
                        {lang === 'bn' ? div.nameBn : div.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">{t('locationPrefix')}</label>
                  <input
                    type="text"
                    className="form-control"
                    value={districtSearch}
                    onChange={(e) => setDistrictSearch(e.target.value)}
                    placeholder={t('searchDistrictPlaceholder')}
                  />
                </div>
              </div>

              <div className="district-list-box">
                {filteredDistricts.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={`district-chip ${d.id === districtId ? 'selected' : ''}`}
                    onClick={() => {
                      setDistrictId(d.id);
                      setLocationModalOpen(false);
                    }}
                  >
                    {lang === 'bn'
                      ? `${d.nameBn} (${d.divisionBn})`
                      : `${d.nameEn} (${d.divisionEn})`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Container */}
      {toasts.length > 0 && (
        <div className="toast-container" aria-live="polite">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`toast ${toast.isError ? 'toast-error' : ''}`}
            >
              <span>{toast.isError ? '⚠️' : '✅'}</span>
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
