import React from 'react';
import { useApp } from '../context/AppContext';
import { WEATHER_CONDITIONS } from '../data/weatherData';
import { getRelativeIsoDate } from '../utils/dateUtils';

export const WeatherPage: React.FC = () => {
  const { lang, t, fn, ft, fp, fd, districtId, getDistrictLabel, getDistrictWeather } = useApp();

  const distName = getDistrictLabel(districtId);
  const weather = getDistrictWeather(districtId);
  const condObj =
    WEATHER_CONDITIONS.find((c) => c.id === weather.conditionId) || WEATHER_CONDITIONS[0];

  return (
    <>
      <div className="page-banner">
        <h2 className="page-title">{t('weatherPageTitle')}</h2>
      </div>

      <div className="weather-hero-card">
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '10px',
              flexWrap: 'wrap',
            }}
          >
            <span className="badge badge-yellow">📍 {distName}</span>
          </div>
          <div className="weather-hero-current">
            <span style={{ fontSize: '4rem', lineHeight: 1 }}>{condObj.icon}</span>
            <div style={{ minWidth: 0 }}>
              <div className="weather-hero-temp tabular-nums">
                {ft(weather.temp)}
              </div>
              <div
                style={{
                  fontSize: '1.15rem',
                  color: '#D8F3E0',
                  fontWeight: 600,
                  marginTop: '4px',
                }}
              >
                {lang === 'bn' ? condObj.bn : condObj.en}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: '16px',
              padding: '12px 14px',
              background: 'rgba(255,255,255,0.12)',
              borderRadius: '10px',
              fontSize: '0.92rem',
              color: '#F0FAF3',
            }}
          >
            ⚠️ {fn(lang === 'bn' ? weather.alertBn : weather.alertEn)}
          </div>
        </div>

        <div className="weather-hero-metrics">
          <div className="weather-hero-metric">
            <span>{t('maxMinTemp')}</span>
            <strong className="tabular-nums">
              <span className="num-display num-nowrap">{ft(weather.maxTemp)}</span>
              <span>/</span>
              <span className="num-display num-nowrap">{ft(weather.minTemp)}</span>
            </strong>
          </div>
          <div className="weather-hero-metric">
            <span>{t('rainProb')}</span>
            <strong className="tabular-nums">
              <span className="num-display num-nowrap">{fp(weather.rainProb)}</span>
            </strong>
          </div>
          <div className="weather-hero-metric">
            <span>{t('expectedRain')}</span>
            <strong className="tabular-nums">
              <span className="num-display num-nowrap">{fn(weather.rainfall)}</span>{' '}
              <span>{lang === 'bn' ? 'মিমি' : 'mm'}</span>
            </strong>
          </div>
          <div className="weather-hero-metric">
            <span>{t('windSpeed')}</span>
            <strong className="tabular-nums">
              <span className="num-display num-nowrap">{fn(weather.wind)}</span>{' '}
              <span>{lang === 'bn' ? 'কিমি/ঘ' : 'km/h'}</span>
            </strong>
          </div>
          <div className="weather-hero-metric">
            <span>{lang === 'bn' ? 'মাটির আর্দ্রতা' : 'Soil Moisture'}</span>
            <strong className="tabular-nums">
              <span className="num-display num-nowrap">{fp(64)}</span>
            </strong>
          </div>
          <div className="weather-hero-metric">
            <span>{lang === 'bn' ? 'হালনাগাদ' : 'Updated'}</span>
            <strong className="tabular-nums">
              <span className="num-display num-nowrap">{fd(getRelativeIsoDate(0))}</span>
            </strong>
          </div>
        </div>
      </div>

      <div className="section-header-row">
        <h3 className="section-title">
          <span>📅</span> <span>{t('weatherForecastHeading')}</span>
        </h3>
      </div>

      <div className="forecast-grid-15">
        {(weather.forecast || []).map((day) => (
          <div key={day.dayIndex} className="forecast-day-card">
            <div className="forecast-day-top">
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                  {fn(lang === 'bn' ? day.dateBn : day.dateEn)}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {lang === 'bn' ? day.weekdayBn : day.weekdayEn}
                </div>
              </div>
              <div style={{ fontSize: '2rem' }}>{day.icon}</div>
            </div>
            <div
              style={{
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--primary-dark)',
              }}
            >
              {lang === 'bn' ? day.conditionBn : day.conditionEn}
            </div>
            <div className="forecast-temps tabular-nums">
              <span className="num-display num-nowrap">{ft(day.maxTemp)}</span>
              <span className="temp-min num-display num-nowrap">/ {ft(day.minTemp)}</span>
            </div>
            <div className="forecast-meta tabular-nums">
              <span>
                🌧️ {t('rainProb')}:{' '}
                <strong className="num-display num-nowrap">{fp(day.rainProb)}</strong> (
                <span className="num-display num-nowrap">{fn(day.rainfall)}</span>{' '}
                {lang === 'bn' ? 'মিমি' : 'mm'})
              </span>
              <span>
                💨 {t('windSpeed')}:{' '}
                <strong className="num-display num-nowrap">
                  {fn(day.wind)} {lang === 'bn' ? 'কিমি/ঘ' : 'km/h'}
                </strong>
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
