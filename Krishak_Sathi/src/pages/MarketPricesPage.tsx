import React, { useMemo, useState } from 'react';
import { CropMedia } from '../components/CropMedia';
import { PriceHistoryChart } from '../components/PriceHistoryChart';
import { useApp } from '../context/AppContext';
import { ALL_DISTRICTS } from '../data/locations';
import type { PriceCategory } from '../types';

export const MarketPricesPage: React.FC = () => {
  const { lang, t, fn, fc, fp, fd, prices, getDistrictLabel } = useApp();

  const uniqueProds = useMemo(() => {
    const seen = new Set<string>();
    return prices.filter((p) => {
      if (seen.has(p.productId)) return false;
      seen.add(p.productId);
      return true;
    });
  }, [prices]);

  const [chartProd, setChartProd] = useState<string>(() => uniqueProds[0]?.productId || 'paddy');
  const [chartCat, setChartCat] = useState<PriceCategory>('growers');
  const [search, setSearch] = useState('');
  const [distFilter, setDistFilter] = useState('all');
  const [priceCatFilter, setPriceCatFilter] = useState('all');
  const [prodCatFilter, setProdCatFilter] = useState('all');

  const chartRecord = useMemo(() => {
    return (
      prices.find((p) => p.productId === chartProd && p.category === chartCat) ||
      prices.find((p) => p.productId === chartProd) ||
      prices[0]
    );
  }, [prices, chartProd, chartCat]);

  const filteredPrices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return prices.filter((p) => {
      const matchSearch =
        !q ||
        p.productBn.toLowerCase().includes(q) ||
        p.productEn.toLowerCase().includes(q) ||
        p.marketBn.toLowerCase().includes(q) ||
        p.marketEn.toLowerCase().includes(q);
      const matchDist = distFilter === 'all' || p.districtId === distFilter;
      const matchPriceCat = priceCatFilter === 'all' || p.category === priceCatFilter;
      const matchProdCat = prodCatFilter === 'all' || p.productCategory === prodCatFilter;
      return matchSearch && matchDist && matchPriceCat && matchProdCat;
    });
  }, [prices, search, distFilter, priceCatFilter, prodCatFilter]);

  const catMap = {
    growers: { bn: 'কৃষক পর্যায়ের দাম', en: 'Growers Price', cls: 'badge-yellow' },
    wholesale: { bn: 'পাইকারি দাম', en: 'Wholesale Price', cls: 'badge-green' },
    retail: { bn: 'খুচরা দাম', en: 'Retail Price', cls: 'badge-neutral' },
  };

  const chartDiff = chartRecord ? chartRecord.price - chartRecord.prevPrice : 0;
  const chartPctNum =
    chartRecord && chartRecord.prevPrice
      ? (chartDiff / chartRecord.prevPrice) * 100
      : 0;
  const chartSeries =
    chartRecord && chartRecord.history7Days && chartRecord.history7Days.length === 7
      ? chartRecord.history7Days
      : chartRecord
      ? [
          chartRecord.prevPrice,
          chartRecord.prevPrice,
          chartRecord.prevPrice,
          chartRecord.prevPrice,
          chartRecord.prevPrice,
          chartRecord.prevPrice,
          chartRecord.price,
        ]
      : [0, 0, 0, 0, 0, 0, 0];

  return (
    <>
      <div className="page-banner">
        <h2 className="page-title">{t('marketPageTitle')}</h2>
      </div>

      {/* 3 Price Categories Explanation */}
      <section className="price-categories-info">
        <div className="price-cat-box growers">
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>
            {t('growersTitle')}
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t('growersDesc')}
          </p>
        </div>
        <div className="price-cat-box">
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>
            {t('wholesaleTitle')}
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t('wholesaleDesc')}
          </p>
        </div>
        <div className="price-cat-box">
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>
            {t('retailTitle')}
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t('retailDesc')}
          </p>
        </div>
      </section>

      {/* 7-Day Price History Graph */}
      <section className="chart-section-card">
        <div className="section-header-row">
          <h3 className="section-title">
            <span>📈</span> <span>{t('chartTitle')}</span>
          </h3>
          <div className="chart-controls">
            <select
              className="form-control"
              style={{ width: 'auto', minWidth: '190px' }}
              value={chartProd}
              onChange={(e) => setChartProd(e.target.value)}
              aria-label={t('selectProduct')}
            >
              {uniqueProds.map((p) => (
                <option key={p.productId} value={p.productId}>
                  {lang === 'bn' ? p.productBn : p.productEn}
                </option>
              ))}
            </select>
            <select
              className="form-control"
              style={{ width: 'auto', minWidth: '170px' }}
              value={chartCat}
              onChange={(e) => setChartCat(e.target.value as PriceCategory)}
              aria-label={t('selectPriceCat')}
            >
              <option value="growers">{t('growersTitle')}</option>
              <option value="wholesale">{t('wholesaleTitle')}</option>
              <option value="retail">{t('retailTitle')}</option>
            </select>
          </div>
        </div>

        {chartRecord && (
          <>
            <div className="chart-summary-strip tabular-nums">
              <div>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                  {t('currentPrice')}
                </span>
                <div style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--primary)' }}>
                  <span className="num-display">{fc(chartRecord.price)}</span> /{' '}
                  <span className="num-display">
                    {fn(lang === 'bn' ? chartRecord.unitBn : chartRecord.unitEn)}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                  {t('prevPrice')}
                </span>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  <span className="num-display">{fc(chartRecord.prevPrice)}</span>
                </div>
              </div>
              <div>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                  {t('priceChange')}
                </span>
                <div
                  style={{
                    fontWeight: 700,
                    color: chartDiff >= 0 ? 'var(--success)' : 'var(--danger)',
                  }}
                >
                  <span className="num-display">{fc(chartDiff, { showSign: true })}</span> (
                  <span className="num-display">
                    {fp(chartPctNum, { showSign: true, decimals: 1 })}
                  </span>
                  )
                </div>
              </div>
              <div>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                  {t('marketLabel')}
                </span>
                <div style={{ fontWeight: 600 }}>
                  {lang === 'bn' ? chartRecord.marketBn : chartRecord.marketEn}
                </div>
              </div>
            </div>

            <PriceHistoryChart
              series={chartSeries}
              productName={lang === 'bn' ? chartRecord.productBn : chartRecord.productEn}
              unitLabel={lang === 'bn' ? chartRecord.unitBn : chartRecord.unitEn}
            />
          </>
        )}
      </section>

      {/* Search & Filters */}
      <section className="filter-bar">
        <input
          type="text"
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('searchProductPlaceholder')}
        />
        <select
          className="form-control"
          value={distFilter}
          onChange={(e) => setDistFilter(e.target.value)}
        >
          <option value="all">{t('allDistricts')}</option>
          {ALL_DISTRICTS.map((d) => (
            <option key={d.id} value={d.id}>
              {lang === 'bn' ? d.nameBn : d.nameEn}
            </option>
          ))}
        </select>
        <select
          className="form-control"
          value={priceCatFilter}
          onChange={(e) => setPriceCatFilter(e.target.value)}
        >
          <option value="all">{t('allCategories')}</option>
          <option value="growers">{t('growersTitle')}</option>
          <option value="wholesale">{t('wholesaleTitle')}</option>
          <option value="retail">{t('retailTitle')}</option>
        </select>
        <select
          className="form-control"
          value={prodCatFilter}
          onChange={(e) => setProdCatFilter(e.target.value)}
        >
          <option value="all">{t('allProductCats')}</option>
          <option value="grain">
            {lang === 'bn' ? 'ধান / গম / ভুট্টা' : 'Grains (Paddy, Wheat, Maize)'}
          </option>
          <option value="vegetable">
            {lang === 'bn' ? 'সবজি ও আলু' : 'Vegetables & Potato'}
          </option>
          <option value="spice">{lang === 'bn' ? 'মসলা ও পেঁয়াজ' : 'Spices & Onion'}</option>
          <option value="oilseed">{lang === 'bn' ? 'তেলবীজ' : 'Oilseeds'}</option>
          <option value="fiber">{lang === 'bn' ? 'আঁশ / পাট' : 'Fiber / Jute'}</option>
        </select>
      </section>

      {/* Prices Grid */}
      <section className="prices-grid">
        {filteredPrices.length === 0 ? (
          <div
            className="card"
            style={{ gridColumn: '1/-1', textAlign: 'center', padding: '36px' }}
          >
            {lang === 'bn' ? 'কোনো বাজারদর পাওয়া যায়নি।' : 'No matching market prices found.'}
          </div>
        ) : (
          filteredPrices.map((p) => {
            const cat = catMap[p.category] || catMap.growers;
            const diff = p.price - p.prevPrice;
            const pctNum = p.prevPrice ? (diff / p.prevPrice) * 100 : 0;
            const diffCls = diff >= 0 ? 'badge-up' : 'badge-down';
            const arrow = diff > 0 ? '▲' : diff < 0 ? '▼' : '•';

            return (
              <div key={p.id} className="price-item-card card-hover">
                <CropMedia
                  image={p.image}
                  illustration={p.illustration}
                  alt={lang === 'bn' ? p.productBn : p.productEn}
                  height={150}
                />
                <div className="price-item-body">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span className={`badge ${cat.cls}`}>
                      {lang === 'bn' ? cat.bn : cat.en}
                    </span>
                    <span className={`badge ${diffCls} tabular-nums`}>
                      {arrow}{' '}
                      <span className="num-display">{fc(diff, { showSign: true })}</span> (
                      <span className="num-display">
                        {fp(pctNum, { showSign: true, decimals: 1 })}
                      </span>
                      )
                    </span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                      {lang === 'bn' ? p.productBn : p.productEn}
                    </h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {lang === 'bn' ? p.productEn : p.productBn}
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '10px',
                      flexWrap: 'wrap',
                      padding: '8px 0',
                      borderTop: '1px solid var(--border)',
                      borderBottom: '1px solid var(--border)',
                    }}
                    className="tabular-nums"
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="num-display"
                        style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--primary)' }}
                      >
                        {fc(p.price)}
                      </div>
                      <div
                        className="num-display"
                        style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}
                      >
                        {fn(lang === 'bn' ? p.unitBn : p.unitEn)}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', minWidth: 0 }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {t('prevPrice')}
                      </div>
                      <div className="num-display" style={{ fontWeight: 600 }}>
                        {fc(p.prevPrice)}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    📍 {lang === 'bn' ? p.marketBn : p.marketEn} ({getDistrictLabel(p.districtId)})
                  </div>
                  <div
                    style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
                    className="tabular-nums"
                  >
                    🕒 {t('updatedLabel')}: <span className="num-display">{fd(p.date)}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>
    </>
  );
};
