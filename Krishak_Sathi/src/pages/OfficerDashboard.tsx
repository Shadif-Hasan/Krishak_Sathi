import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ALL_DISTRICTS } from '../data/locations';
import { getRelativeIsoDate } from '../utils/dateUtils';
import type { AdviceCategory, PriceCategory } from '../types';

type OfficerTab = 'market' | 'advice';

const ADVICE_CAT_MAP: Record<AdviceCategory, { bn: string; en: string; icon: string }> = {
  rice: { bn: 'ধান চাষ', en: 'Rice Cultivation', icon: '🌾' },
  vegetables: { bn: 'সবজি চাষ', en: 'Vegetable Cultivation', icon: '🥬' },
  fruits: { bn: 'ফল চাষ', en: 'Fruit Cultivation', icon: '🥭' },
  fertilizer: { bn: 'সার ব্যবস্থাপনা', en: 'Fertilizer Management', icon: '🧪' },
  irrigation: { bn: 'সেচ ব্যবস্থাপনা', en: 'Irrigation Management', icon: '💧' },
  pest: { bn: 'পোকামাকড় দমন', en: 'Pest Control', icon: '🐛' },
  disease: { bn: 'রোগ প্রতিরোধ', en: 'Disease Prevention', icon: '🛡️' },
  seasonal: { bn: 'মৌসুমি কৃষি পরামর্শ', en: 'Seasonal Advice', icon: '📅' },
  harvest: { bn: 'ফসল সংগ্রহ', en: 'Harvesting', icon: '🧺' },
};

export const OfficerDashboard: React.FC = () => {
  const {
    role,
    navigate,
    lang,
    t,
    fn,
    fc,
    fd,
    enforce,
    getDistrictLabel,
    prices,
    savePrices,
    advice,
    saveAdvice,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<OfficerTab>('market');

  // Market Price form state
  const priceFormRef = useRef<HTMLFormElement>(null);
  const [priceId, setPriceId] = useState('');
  const [priceProdBn, setPriceProdBn] = useState('');
  const [priceProdEn, setPriceProdEn] = useState('');
  const [priceDistrict, setPriceDistrict] = useState(ALL_DISTRICTS[0].id);
  const [priceMarket, setPriceMarket] = useState('');
  const [priceCategory, setPriceCategory] = useState<PriceCategory>('growers');
  const [priceValue, setPriceValue] = useState('');
  const [priceUnit, setPriceUnit] = useState('কেজি');
  const [priceDate, setPriceDate] = useState(() => getRelativeIsoDate(0));

  // Advice form state
  const [adviceId, setAdviceId] = useState('');
  const [adviceTitleBn, setAdviceTitleBn] = useState('');
  const [adviceTitleEn, setAdviceTitleEn] = useState('');
  const [adviceCat, setAdviceCat] = useState<AdviceCategory>('rice');
  const [adviceShort, setAdviceShort] = useState('');

  useEffect(() => {
    if (role !== 'officer') {
      navigate('/officer-login');
    }
  }, [role, navigate]);

  if (role !== 'officer') return null;

  const handleSavePrice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enforce('manage_market_prices')) return;

    const prodBn = priceProdBn.trim();
    const prodEn = priceProdEn.trim();
    const mktBn = priceMarket.trim();
    const val = Number(priceValue);
    if (priceValue.trim() !== '' && Number.isFinite(val) && val < 0) {
      showToast(
        lang === 'bn' ? 'দাম ঋণাত্মক (নেগেটিভ) হতে পারবে না।' : 'Price cannot be negative.',
        true
      );
      return;
    }
    if (!prodBn || !prodEn || !mktBn || !priceValue.trim() || !Number.isFinite(val) || val <= 0 || !priceDate) {
      showToast(t('contactError'), true);
      return;
    }

    if (priceId) {
      savePrices(
        prices.map((x) =>
          x.id === priceId
            ? {
                ...x,
                productBn: prodBn,
                productEn: prodEn,
                districtId: priceDistrict,
                marketBn: mktBn,
                marketEn: mktBn,
                category: priceCategory,
                prevPrice: x.price,
                price: val,
                unitBn: priceUnit,
                unitEn:
                  priceUnit === 'কেজি'
                    ? 'kg'
                    : priceUnit === 'লিটার'
                    ? 'liter'
                    : 'Maund (40 kg)',
                date: priceDate,
              }
            : x
        )
      );
    } else {
      savePrices([
        {
          id: 'mp_' + Date.now(),
          productId: prodEn.toLowerCase().replace(/\s+/g, '_'),
          productBn: prodBn,
          productEn: prodEn,
          productCategory: 'grain',
          category: priceCategory,
          price: val,
          prevPrice: val,
          unitBn: priceUnit,
          unitEn:
            priceUnit === 'কেজি' ? 'kg' : priceUnit === 'লিটার' ? 'liter' : 'Maund (40 kg)',
          districtId: priceDistrict,
          marketBn: mktBn,
          marketEn: mktBn,
          date: priceDate,
          image: '/assets/images/crop_rice_1796580924177.jpg',
          history7Days: [val, val, val, val, val, val, val],
        },
        ...prices,
      ]);
    }

    setPriceId('');
    setPriceProdBn('');
    setPriceProdEn('');
    setPriceMarket('');
    setPriceValue('');
    setPriceDate(getRelativeIsoDate(0));
    showToast(t('actionSuccess'));
  };

  const handleEditPrice = (id: string) => {
    const item = prices.find((x) => x.id === id);
    if (!item) return;
    setPriceId(item.id);
    setPriceProdBn(item.productBn);
    setPriceProdEn(item.productEn);
    setPriceDistrict(item.districtId);
    setPriceMarket(item.marketBn);
    setPriceCategory(item.category);
    setPriceValue(String(item.price));
    setPriceUnit(item.unitBn);
    setPriceDate(item.date);
    priceFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveAdvice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enforce('manage_advice')) return;

    const tBn = adviceTitleBn.trim();
    const tEn = adviceTitleEn.trim();
    const sBn = adviceShort.trim();
    if (!tBn || !sBn) {
      showToast(t('contactError'), true);
      return;
    }

    const cInfo = ADVICE_CAT_MAP[adviceCat] || ADVICE_CAT_MAP.seasonal;
    if (adviceId) {
      saveAdvice(
        advice.map((x) =>
          x.id === adviceId
            ? {
                ...x,
                titleBn: tBn,
                titleEn: tEn || tBn,
                category: adviceCat,
                categoryBn: cInfo.bn,
                categoryEn: cInfo.en,
                icon: cInfo.icon,
                shortBn: sBn,
                shortEn: sBn,
                explanationBn: sBn,
                explanationEn: sBn,
                status: 'published',
              }
            : x
        )
      );
    } else {
      saveAdvice([
        {
          id: 'adv_' + Date.now(),
          category: adviceCat,
          categoryBn: cInfo.bn,
          categoryEn: cInfo.en,
          icon: cInfo.icon,
          titleBn: tBn,
          titleEn: tEn || tBn,
          shortBn: sBn,
          shortEn: sBn,
          cropBn: 'সমন্বিত ফসল',
          cropEn: 'General Crops',
          seasonBn: 'চলমান মৌসুম',
          seasonEn: 'Current Season',
          date: getRelativeIsoDate(0),
          status: 'published',
          sourceBn: 'কৃষি কর্মকর্তা',
          sourceEn: 'Agriculture Officer',
          explanationBn: sBn,
          explanationEn: sBn,
          stepsBn: [sBn],
          stepsEn: [sBn],
          precautionsBn: 'প্রয়োজনে নিকটস্থ কৃষি অফিসে যোগাযোগ করুন।',
          precautionsEn: 'Contact local agriculture office if needed.',
        },
        ...advice,
      ]);
    }

    setAdviceId('');
    setAdviceTitleBn('');
    setAdviceTitleEn('');
    setAdviceShort('');
    showToast(t('actionSuccess'));
  };

  const handleEditAdvice = (id: string) => {
    const item = advice.find((x) => x.id === id);
    if (!item) return;
    setAdviceId(item.id);
    setAdviceTitleBn(item.titleBn);
    setAdviceTitleEn(item.titleEn);
    setAdviceCat(item.category);
    setAdviceShort(item.shortBn);
  };

  const handlePublishAdvice = (id: string) => {
    if (!enforce('manage_advice')) return;
    saveAdvice(advice.map((x) => (x.id === id ? { ...x, status: 'published' } : x)));
    showToast(t('actionSuccess'));
  };

  return (
    <>
      <div className="page-banner">
        <h2 className="page-title">{t('officerDashTitle')}</h2>
        <span className="badge badge-green">
          📋 {lang === 'bn' ? 'সীমিত কর্মকর্তা অনুমতি' : 'Limited Officer Access'}
        </span>
      </div>

      <div className="role-notice-banner">
        <span>ℹ️</span>
        <span>{t('officerPermissionNote')}</span>
      </div>

      <div
        className="admin-stats-grid tabular-nums"
        style={{ maxWidth: '560px' }}
      >
        <div className="admin-stat-card">
          <div className="admin-stat-icon">📊</div>
          <div className="admin-stat-info">
            <span>{t('navMarket')}</span>
            <strong className="num-display">{fn(prices.length)}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">📖</div>
          <div className="admin-stat-info">
            <span>{t('navAdvice')}</span>
            <strong className="num-display">{fn(advice.length)}</strong>
          </div>
        </div>
      </div>

      {/* ONLY 2 Tabs Permitted for Agriculture Officer */}
      <div className="admin-tabs">
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'market' ? 'active' : ''}`}
          onClick={() => setActiveTab('market')}
        >
          {t('tabMarket')}
        </button>
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'advice' ? 'active' : ''}`}
          onClick={() => setActiveTab('advice')}
        >
          {t('tabAdvice')}
        </button>
      </div>

      {/* Panel 1: Market Price Management (Add/Edit only, no delete) */}
      {activeTab === 'market' && (
        <section>
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '14px', fontWeight: 700 }}>{t('tabMarket')}</h3>
            <form ref={priceFormRef} onSubmit={handleSavePrice}>
              <div className="admin-form-grid">
                <div className="form-group">
                  <label className="form-label">পণ্যের নাম (বাংলা)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="যেমন: আমন ধান"
                    value={priceProdBn}
                    onChange={(e) => setPriceProdBn(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Product Name (English)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Aman Paddy"
                    value={priceProdEn}
                    onChange={(e) => setPriceProdEn(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">জেলা (District)</label>
                  <select
                    className="form-control"
                    value={priceDistrict}
                    onChange={(e) => setPriceDistrict(e.target.value)}
                  >
                    {ALL_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {lang === 'bn' ? d.nameBn : d.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">বাজারের নাম (Market)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="মহাস্থান হাট"
                    value={priceMarket}
                    onChange={(e) => setPriceMarket(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">দামের ধরন (Category)</label>
                  <select
                    className="form-control"
                    value={priceCategory}
                    onChange={(e) => setPriceCategory(e.target.value as PriceCategory)}
                  >
                    <option value="growers">Growers Price (কৃষক পর্যায়)</option>
                    <option value="wholesale">Wholesale Price (পাইকারি)</option>
                    <option value="retail">Retail Price (খুচরা)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">দাম (৳ BDT)</label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    className="form-control"
                    value={priceValue}
                    onKeyDown={(e) => {
                      if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                        e.preventDefault();
                      }
                    }}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      if (nextVal.startsWith('-') || Number(nextVal) < 0) return;
                      setPriceValue(nextVal);
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">একক (Unit)</label>
                  <select
                    className="form-control"
                    value={priceUnit}
                    onChange={(e) => setPriceUnit(e.target.value)}
                  >
                    <option value="কেজি">কেজি (kg)</option>
                    <option value="মণ (৪০ কেজি)">মণ (৪০ কেজি / Maund)</option>
                    <option value="লিটার">লিটার (liter)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">তারিখ (Date)</label>
                  <input
                    type="date"
                    className="form-control"
                    value={priceDate}
                    onChange={(e) => setPriceDate(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary">
                {t('saveBtn')}
              </button>
            </form>
          </div>

          <div className="table-responsive">
            <table className="data-table tabular-nums">
              <thead>
                <tr>
                  <th>{lang === 'bn' ? 'পণ্য' : 'Product'}</th>
                  <th>{lang === 'bn' ? 'জেলা ও বাজার' : 'District & Market'}</th>
                  <th>{lang === 'bn' ? 'পর্যায়' : 'Category'}</th>
                  <th>{lang === 'bn' ? 'দাম' : 'Price'}</th>
                  <th>{lang === 'bn' ? 'তারিখ' : 'Date'}</th>
                  <th>{lang === 'bn' ? 'অ্যাকশন' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {prices.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>{lang === 'bn' ? p.productBn : p.productEn}</strong>
                    </td>
                    <td>
                      {getDistrictLabel(p.districtId)}
                      <br />
                      <small className="text-muted">
                        {lang === 'bn' ? p.marketBn : p.marketEn}
                      </small>
                    </td>
                    <td>
                      <span className="badge badge-green">
                        {p.category === 'growers'
                          ? lang === 'bn'
                            ? 'কৃষক পর্যায়'
                            : 'Growers'
                          : p.category === 'wholesale'
                          ? lang === 'bn'
                            ? 'পাইকারি'
                            : 'Wholesale'
                          : lang === 'bn'
                          ? 'খুচরা'
                          : 'Retail'}
                      </span>
                    </td>
                    <td>
                      <strong className="num-display">{fc(p.price)}</strong> /{' '}
                      <span className="num-display">
                        {fn(lang === 'bn' ? p.unitBn : p.unitEn)}
                      </span>
                    </td>
                    <td>
                      <span className="num-display">{fd(p.date)}</span>
                    </td>
                    <td className="table-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleEditPrice(p.id)}
                      >
                        {t('editBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Panel 2: Foshol Poramorsho Management (Add/Edit/Publish only, no delete/unpublish) */}
      {activeTab === 'advice' && (
        <section>
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '14px', fontWeight: 700 }}>{t('tabAdvice')}</h3>
            <form onSubmit={handleSaveAdvice}>
              <div className="admin-form-grid">
                <div className="form-group">
                  <label className="form-label">শিরোনাম (বাংলা)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={adviceTitleBn}
                    onChange={(e) => setAdviceTitleBn(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Title (English)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={adviceTitleEn}
                    onChange={(e) => setAdviceTitleEn(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">ক্যাটাগরি</label>
                  <select
                    className="form-control"
                    value={adviceCat}
                    onChange={(e) => setAdviceCat(e.target.value as AdviceCategory)}
                  >
                    <option value="rice">ধান চাষ</option>
                    <option value="vegetables">সবজি চাষ</option>
                    <option value="fruits">ফল চাষ</option>
                    <option value="fertilizer">সার ব্যবস্থাপনা</option>
                    <option value="irrigation">সেচ ব্যবস্থাপনা</option>
                    <option value="pest">পোকামাকড় দমন</option>
                    <option value="disease">রোগ প্রতিরোধ</option>
                    <option value="seasonal">মৌসুমি কৃষি পরামর্শ</option>
                    <option value="harvest">ফসল সংগ্রহ</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">পরামর্শের বিবরণ</label>
                <textarea
                  className="form-control"
                  value={adviceShort}
                  onChange={(e) => setAdviceShort(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                {t('saveBtn')}
              </button>
            </form>
          </div>

          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{lang === 'bn' ? 'শিরোনাম' : 'Title'}</th>
                  <th>{lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}</th>
                  <th>{lang === 'bn' ? 'অবস্থা' : 'Status'}</th>
                  <th>{lang === 'bn' ? 'অ্যাকশন' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {advice.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <strong>{fn(lang === 'bn' ? a.titleBn : a.titleEn)}</strong>
                    </td>
                    <td>
                      <span className="badge badge-green">
                        {lang === 'bn' ? a.categoryBn : a.categoryEn}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          a.status === 'draft' ? 'badge-yellow' : 'badge-up'
                        }`}
                      >
                        {a.status === 'draft'
                          ? lang === 'bn'
                            ? 'খসড়া'
                            : 'Draft'
                          : lang === 'bn'
                          ? 'প্রকাশিত'
                          : 'Published'}
                      </span>
                    </td>
                    <td className="table-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handlePublishAdvice(a.id)}
                      >
                        {a.status === 'draft'
                          ? lang === 'bn'
                            ? 'প্রকাশ করুন'
                            : 'Publish'
                          : lang === 'bn'
                          ? 'প্রকাশিত'
                          : 'Published'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleEditAdvice(a.id)}
                      >
                        {t('editBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
};
