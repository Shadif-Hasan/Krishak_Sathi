import React from 'react';
import { CropMedia } from '../components/CropMedia';
import { useApp } from '../context/AppContext';
import { WEATHER_CONDITIONS } from '../data/weatherData';
import { resolveAssetUrl } from '../utils/assetUrl';
import { getRelativeIsoDate } from '../utils/dateUtils';

export const FarmerDashboard: React.FC = () => {
  const {
    lang,
    t,
    fn,
    fc,
    ft,
    fp,
    fd,
    navigate,
    districtId,
    getDistrictLabel,
    getDistrictWeather,
    districtNotifications,
    prices,
    advice,
  } = useApp();

  const distName = getDistrictLabel(districtId);
  const weather = getDistrictWeather(districtId);
  const condObj =
    WEATHER_CONDITIONS.find((c) => c.id === weather.conditionId) || WEATHER_CONDITIONS[0];

  const topNotifs = districtNotifications.slice(0, 3);
  const distMatches = prices.filter((p) => p.districtId === districtId);
  const displayPrices = (distMatches.length >= 4 ? distMatches : prices).slice(0, 4);
  const publishedAdvice = advice.filter((a) => a.status !== 'draft').slice(0, 3);

  const catLabels = {
    growers: { bn: 'কৃষক পর্যায়ের দাম', en: 'Growers Price', cls: 'badge-yellow' },
    wholesale: { bn: 'পাইকারি দাম', en: 'Wholesale Price', cls: 'badge-green' },
    retail: { bn: 'খুচরা দাম', en: 'Retail Price', cls: 'badge-neutral' },
  };

  return (
    <>
      {/* Welcome Hero */}
      <section className="welcome-hero">
        <div className="welcome-hero-content">
          <h2>{t('heroGreeting')}</h2>
          <p>{t('heroSubtitle')}</p>
          <div className="hero-district-pill">
            <span>📍</span>
            <span>{t('locationPrefix')}</span>
            <span>{distName}</span>
          </div>
        </div>
        <div className="welcome-hero-img">
          <img
            src={resolveAssetUrl('/assets/images/hero_bangladesh_farm_1796580924090.jpg')}
            alt="Bangladeshi paddy fields and farmer"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Today's Farmer Updates */}
      <section className="updates-section">
        <div className="section-header-row" style={{ marginBottom: '8px' }}>
          <h3 className="section-title">
            <span>📢</span> <span>{t('todaysUpdatesTitle')}</span>
          </h3>
        </div>
        <div className="updates-grid">
          <div className="update-item-card">
            <div className="update-item-icon">{condObj.icon}</div>
            <div>
              <h4>{lang === 'bn' ? 'আবহাওয়া ও ফসল সতর্কতা' : 'Weather & Crop Advisory'}</h4>
              <p>{fn(lang === 'bn' ? weather.alertBn : weather.alertEn)}</p>
              <div className="update-item-meta tabular-nums">
                📍 {distName} • <span className="num-display">{fd(getRelativeIsoDate(0))}</span>
              </div>
            </div>
          </div>

          {topNotifs.map((n) => (
            <div key={n.id} className="update-item-card">
              <div className="update-item-icon">{n.icon || '📢'}</div>
              <div>
                <h4>{fn(lang === 'bn' ? n.titleBn : n.titleEn)}</h4>
                <p>{fn(lang === 'bn' ? n.descBn : n.descEn)}</p>
                <div className="update-item-meta tabular-nums">
                  📍 {n.districtId === 'all' ? distName : getDistrictLabel(n.districtId)} •{' '}
                  <span className="num-display">{fd(n.date)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Four Feature Cards */}
      <section className="feature-cards-grid">
        <button type="button" onClick={() => navigate('/weather')} className="feature-card">
          <div className="feature-icon-box" style={{ background: '#E0F2FE' }}>
            🌦️
          </div>
          <h3>{t('cardWeatherTitle')}</h3>
          <p>{t('cardWeatherDesc')}</p>
          <span className="feature-link-text">{t('exploreLink')}</span>
        </button>

        <button type="button" onClick={() => navigate('/market-prices')} className="feature-card">
          <div className="feature-icon-box" style={{ background: '#FFF8DC' }}>
            📊
          </div>
          <h3>{t('cardMarketTitle')}</h3>
          <p>{t('cardMarketDesc')}</p>
          <span className="feature-link-text">{t('exploreLink')}</span>
        </button>

        <button type="button" onClick={() => navigate('/crops')} className="feature-card">
          <div className="feature-icon-box" style={{ background: '#E7F5EC' }}>
            🌱
          </div>
          <h3>{t('cardCropsTitle')}</h3>
          <p>{t('cardCropsDesc')}</p>
          <span className="feature-link-text">{t('exploreLink')}</span>
        </button>

        <button type="button" onClick={() => navigate('/advice')} className="feature-card">
          <div className="feature-icon-box" style={{ background: '#FEF3C7' }}>
            📖
          </div>
          <h3>{t('cardAdviceTitle')}</h3>
          <p>{t('cardAdviceDesc')}</p>
          <span className="feature-link-text">{t('exploreLink')}</span>
        </button>
      </section>

      {/* Weather Overview & Today's Market Prices */}
      <section className="dashboard-two-col">
        <div>
          <div className="section-header-row">
            <h3 className="section-title">
              <span>🌤️</span> <span>{t('weatherOverviewTitle')}</span>
            </h3>
          </div>
          <div className="weather-overview-card">
            <div className="weather-temp-row">
              <div style={{ minWidth: 0 }}>
                <span className="badge badge-green" style={{ marginBottom: '6px' }}>
                  📍 {distName}
                </span>
                <div className="weather-temp-big tabular-nums">{ft(weather.temp)}</div>
                <div
                  style={{
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    marginTop: '4px',
                  }}
                >
                  {lang === 'bn' ? condObj.bn : condObj.en}
                </div>
              </div>
              <div style={{ fontSize: '3.5rem', lineHeight: 1 }}>{condObj.icon}</div>
            </div>

            <div className="weather-stats-grid">
              <div className="weather-stat-box">
                <span>{t('maxMinTemp')}</span>
                <strong className="tabular-nums">
                  <span className="num-display num-nowrap">{ft(weather.maxTemp)}</span>
                  <span>/</span>
                  <span className="num-display num-nowrap">{ft(weather.minTemp)}</span>
                </strong>
              </div>
              <div className="weather-stat-box">
                <span>{t('rainProb')}</span>
                <strong className="tabular-nums">
                  <span className="num-display num-nowrap">{fp(weather.rainProb)}</span>
                </strong>
              </div>
              <div className="weather-stat-box">
                <span>{t('windSpeed')}</span>
                <strong className="tabular-nums">
                  <span className="num-display num-nowrap">{fn(weather.wind)}</span>{' '}
                  <span>{lang === 'bn' ? 'কিমি/ঘ' : 'km/h'}</span>
                </strong>
              </div>
              <div className="weather-stat-box">
                <span>{t('expectedRain')}</span>
                <strong className="tabular-nums">
                  <span className="num-display num-nowrap">{fn(weather.rainfall)}</span>{' '}
                  <span>{lang === 'bn' ? 'মিমি' : 'mm'}</span>
                </strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/weather')}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {t('viewForecastBtn')}
            </button>
          </div>
        </div>

        <div>
          <div className="section-header-row">
            <h3 className="section-title">
              <span>🧺</span> <span>{t('todaysMarketTitle')}</span>
            </h3>
            <button
              type="button"
              onClick={() => navigate('/market-prices')}
              className="btn btn-outline btn-sm"
            >
              {t('viewAllPricesBtn')}
            </button>
          </div>

          <div className="mini-prices-grid">
            {displayPrices.map((p) => {
              const cat = catLabels[p.category] || catLabels.growers;
              return (
                <div key={p.id} className="mini-price-card card-hover">
                  <CropMedia
                    image={p.image}
                    illustration={p.illustration}
                    alt={lang === 'bn' ? p.productBn : p.productEn}
                    height={110}
                  />
                  <div className="mini-price-body">
                    <span className={`badge ${cat.cls}`} style={{ marginBottom: '6px' }}>
                      {lang === 'bn' ? cat.bn : cat.en}
                    </span>
                    <div className="mini-price-title">
                      {lang === 'bn' ? p.productBn : p.productEn}
                    </div>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--text-muted)',
                        marginBottom: '6px',
                      }}
                    >
                      {lang === 'bn' ? p.productEn : p.productBn}
                    </div>
                    <div className="mini-price-amount tabular-nums">
                      <span className="num-display num-nowrap">{fc(p.price)}</span>
                      <span
                        className="num-display"
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          color: 'var(--text-muted)',
                        }}
                      >
                        / {fn(lang === 'bn' ? p.unitBn : p.unitEn)}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--text-muted)',
                        marginTop: '6px',
                      }}
                    >
                      📍 {lang === 'bn' ? p.marketBn : p.marketEn}
                    </div>
                    <div
                      style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}
                      className="tabular-nums"
                    >
                      🕒 <span className="num-display">{fd(p.date)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Today's Foshol Poramorsho */}
      <section>
        <div className="section-header-row">
          <h3 className="section-title">
            <span>💡</span> <span>{t('todaysAdviceTitle')}</span>
          </h3>
          <button
            type="button"
            onClick={() => navigate('/advice')}
            className="btn btn-outline btn-sm"
          >
            {t('viewMoreAdviceBtn')}
          </button>
        </div>

        <div className="advice-preview-grid">
          {publishedAdvice.map((a) => (
            <div
              key={a.id}
              className="card card-hover"
              style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <span className="badge badge-green">
                  {a.icon || '🌱'} {lang === 'bn' ? a.categoryBn : a.categoryEn}
                </span>
                <span
                  style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
                  className="tabular-nums"
                >
                  <span className="num-display">{fd(a.date)}</span>
                </span>
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                {fn(lang === 'bn' ? a.titleBn : a.titleEn)}
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                {fn(lang === 'bn' ? a.shortBn : a.shortEn)}
              </p>
              <button
                type="button"
                onClick={() => navigate('/advice')}
                className="feature-link-text"
                style={{ textAlign: 'left' }}
              >
                {t('viewDetails')} →
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
