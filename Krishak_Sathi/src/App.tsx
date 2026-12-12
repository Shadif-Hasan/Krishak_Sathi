/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { AppShell } from './components/AppShell';
import { AppProvider, useApp } from './context/AppContext';
import { AdminDashboard } from './pages/AdminDashboard';
import { ContactPage } from './pages/ContactPage';
import { CropLibraryPage } from './pages/CropLibraryPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { FosholPoramorshoPage } from './pages/FosholPoramorshoPage';
import { LoginPage } from './pages/LoginPage';
import { MarketPricesPage } from './pages/MarketPricesPage';
import { OfficerDashboard } from './pages/OfficerDashboard';
import { WeatherPage } from './pages/WeatherPage';

const AppRouter: React.FC = () => {
  const { route } = useApp();

  if (route === '/admin-login') {
    return <LoginPage mode="admin" />;
  }

  if (route === '/officer-login') {
    return <LoginPage mode="officer" />;
  }

  const renderPage = () => {
    switch (route) {
      case '/weather':
        return <WeatherPage />;
      case '/market-prices':
        return <MarketPricesPage />;
      case '/crops':
        return <CropLibraryPage />;
      case '/advice':
        return <FosholPoramorshoPage />;
      case '/contact':
        return <ContactPage />;
      case '/admin-dashboard':
        return <AdminDashboard />;
      case '/officer-dashboard':
        return <OfficerDashboard />;
      case '/':
      default:
        return <FarmerDashboard />;
    }
  };

  return <AppShell>{renderPage()}</AppShell>;
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '32px', maxWidth: '520px', margin: '48px auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '12px' }}>
            কৃষকসাথী (Krishok Sathi)
          </h2>
          <p style={{ marginBottom: '16px', color: '#355240' }}>
            পৃষ্ঠাটি লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে রিসেট করে আবার চেষ্টা করুন।
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              try {
                localStorage.clear();
              } catch {
                // ignore
              }
              window.location.href = './';
            }}
          >
            Reset &amp; Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppProvider>
        <AppRouter />
      </AppProvider>
    </AppErrorBoundary>
  );
}
