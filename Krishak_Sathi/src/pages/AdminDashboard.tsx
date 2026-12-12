import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ALL_DISTRICTS } from '../data/locations';
import { getRelativeIsoDate } from '../utils/dateUtils';
import type {
  AdviceCategory,
  CropCategory,
  NotificationCategory,
  PriceCategory,
} from '../types';

type AdminTab = 'market' | 'weather' | 'crops' | 'advice' | 'notifications' | 'settings';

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

const CROP_CAT_LABELS: Record<CropCategory, { bn: string; en: string }> = {
  rice: { bn: 'ধান', en: 'Rice' },
  vegetables: { bn: 'সবজি', en: 'Vegetables' },
  fruits: { bn: 'ফল', en: 'Fruits' },
  pulses: { bn: 'ডাল', en: 'Pulses' },
  oilseeds: { bn: 'তেলবীজ', en: 'Oilseeds' },
  cereals: { bn: 'দানাশস্য', en: 'Cereals' },
  other: { bn: 'অন্যান্য ফসল', en: 'Other Crops' },
};

export const AdminDashboard: React.FC = () => {
  const {
    role,
    navigate,
    lang,
    t,
    fn,
    fc,
    fd,
    enforce,
    districtId,
    getDistrictLabel,
    prices,
    savePrices,
    crops,
    saveCrops,
    advice,
    saveAdvice,
    notifications,
    saveNotifications,
    getDistrictWeather,
    saveWeatherOverride,
    resetPlatformData,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>('market');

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

  // Weather form state
  const [weatherDistrict, setWeatherDistrict] = useState(districtId);
  const initialW = getDistrictWeather(districtId);
  const [wTemp, setWTemp] = useState(String(initialW.temp));
  const [wMax, setWMax] = useState(String(initialW.maxTemp));
  const [wMin, setWMin] = useState(String(initialW.minTemp));
  const [wRainProb, setWRainProb] = useState(String(initialW.rainProb));
  const [wWind, setWWind] = useState(String(initialW.wind));
  const [wAlertBn, setWAlertBn] = useState(initialW.alertBn);
  const [wAlertEn, setWAlertEn] = useState(initialW.alertEn);

  // Crop form state
  const [cropId, setCropId] = useState('');
  const [cropNameBn, setCropNameBn] = useState('');
  const [cropNameEn, setCropNameEn] = useState('');
  const [cropCat, setCropCat] = useState<CropCategory>('rice');
  const [cropSeason, setCropSeason] = useState('');
  const [cropShort, setCropShort] = useState('');

  // Advice form state
  const [adviceId, setAdviceId] = useState('');
  const [adviceTitleBn, setAdviceTitleBn] = useState('');
  const [adviceTitleEn, setAdviceTitleEn] = useState('');
  const [adviceCat, setAdviceCat] = useState<AdviceCategory>('rice');
  const [adviceStatus, setAdviceStatus] = useState<'published' | 'draft'>('published');
  const [adviceShort, setAdviceShort] = useState('');

  // Notification form state
  const [notifTitleBn, setNotifTitleBn] = useState('');
  const [notifDistrict, setNotifDistrict] = useState('all');
  const [notifCat, setNotifCat] = useState<NotificationCategory>('weather');
  const [notifDescBn, setNotifDescBn] = useState('');

  useEffect(() => {
    if (role !== 'admin') {
      navigate('/admin-login');
    }
  }, [role, navigate]);

  const loadWeatherDistrict = (dId: string) => {
    setWeatherDistrict(dId);
    const w = getDistrictWeather(dId);
    setWTemp(String(w.temp));
    setWMax(String(w.maxTemp));
    setWMin(String(w.minTemp));
    setWRainProb(String(w.rainProb));
    setWWind(String(w.wind));
    setWAlertBn(w.alertBn);
    setWAlertEn(w.alertEn);
  };

  if (role !== 'admin') return null;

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
      const next = prices.map((x) =>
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
      );
      savePrices(next);
    } else {
      const newEntry = {
        id: 'mp_' + Date.now(),
        productId: prodEn.toLowerCase().replace(/\s+/g, '_'),
        productBn: prodBn,
        productEn: prodEn,
        productCategory: 'grain' as const,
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
      };
      savePrices([newEntry, ...prices]);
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

  const handleDeletePrice = (id: string) => {
    if (!enforce('delete_market_prices')) return;
    savePrices(prices.filter((x) => x.id !== id));
    showToast(t('actionDeleted'));
  };

  const handleSaveWeather = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enforce('manage_weather')) return;
    const existing = getDistrictWeather(weatherDistrict);
    saveWeatherOverride(weatherDistrict, {
      ...existing,
      temp: Number(wTemp),
      maxTemp: Number(wMax),
      minTemp: Number(wMin),
      rainProb: Number(wRainProb),
      wind: Number(wWind),
      alertBn: wAlertBn.trim(),
      alertEn: wAlertEn.trim(),
    });
    showToast(t('actionSuccess'));
  };

  const handleSaveCrop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enforce('manage_crops')) return;
    const nBn = cropNameBn.trim();
    const nEn = cropNameEn.trim();
    const sBn = cropShort.trim();
    if (!nBn || !nEn || !sBn) {
      showToast(t('contactError'), true);
      return;
    }
    const catInfo = CROP_CAT_LABELS[cropCat];
    if (cropId) {
      saveCrops(
        crops.map((x) =>
          x.id === cropId
            ? {
                ...x,
                nameBn: nBn,
                nameEn: nEn,
                category: cropCat,
                categoryBn: catInfo.bn,
                categoryEn: catInfo.en,
                seasonBn: cropSeason.trim(),
                seasonEn: cropSeason.trim(),
                shortBn: sBn,
                shortEn: sBn,
              }
            : x
        )
      );
    } else {
      saveCrops([
        {
          id: 'crop_' + Date.now(),
          category: cropCat,
          categoryBn: catInfo.bn,
          categoryEn: catInfo.en,
          nameBn: nBn,
          nameEn: nEn,
          image: '/assets/images/crop_rice_1796580924177.jpg',
          shortBn: sBn,
          shortEn: sBn,
          seasonBn: cropSeason.trim() || 'সারা বছর',
          seasonEn: cropSeason.trim() || 'Year-round',
          soilBn: 'দোআঁশ ও উর্বর মাটি।',
          soilEn: 'Fertile loamy soil.',
          landPrepBn: '৩-৪টি চাষ ও মই দিন।',
          landPrepEn: 'Plough 3-4 times and level.',
          seedBn: 'সুস্থ ও শোধিত বীজ ব্যবহার করুন।',
          seedEn: 'Use healthy treated seeds.',
          cultivationBn: 'সঠিক দূরত্বে রোপণ বা বপন করুন।',
          cultivationEn: 'Plant at recommended spacing.',
          fertilizerBn: 'সুষম মাত্রায় জৈব ও রাসায়নিক সার প্রয়োগ করুন।',
          fertilizerEn: 'Apply balanced organic and NPK fertilizers.',
          irrigationBn: 'প্রয়োজন অনুযায়ী পরিমিত সেচ দিন।',
          irrigationEn: 'Irrigate moderately as needed.',
          pestBn: 'সমন্বিত বালাই ব্যবস্থাপনা অনুসরণ করুন।',
          pestEn: 'Follow IPM practices.',
          harvestBn: 'পরিপক্ব হলে সংগ্রহ করে সংরক্ষণ করুন।',
          harvestEn: 'Harvest at maturity and store safely.',
        },
        ...crops,
      ]);
    }
    setCropId('');
    setCropNameBn('');
    setCropNameEn('');
    setCropSeason('');
    setCropShort('');
    showToast(t('actionSuccess'));
  };

  const handleEditCrop = (id: string) => {
    const item = crops.find((x) => x.id === id);
    if (!item) return;
    setCropId(item.id);
    setCropNameBn(item.nameBn);
    setCropNameEn(item.nameEn);
    setCropCat(item.category);
    setCropSeason(item.seasonBn);
    setCropShort(item.shortBn);
  };

  const handleDeleteCrop = (id: string) => {
    if (!enforce('manage_crops')) return;
    saveCrops(crops.filter((x) => x.id !== id));
    showToast(t('actionDeleted'));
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
                status: adviceStatus,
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
          status: adviceStatus,
          sourceBn: 'অ্যাডমিন প্যানেল',
          sourceEn: 'Admin Panel',
          explanationBn: sBn,
          explanationEn: sBn,
          stepsBn: [sBn],
          stepsEn: [sBn],
          precautionsBn: 'প্রয়োজনে নিকটস্থ কৃষি কর্মকর্তার পরামর্শ নিন।',
          precautionsEn: 'Consult your local Agriculture Officer if needed.',
        },
        ...advice,
      ]);
    }
    setAdviceId('');
    setAdviceTitleBn('');
    setAdviceTitleEn('');
    setAdviceShort('');
    setAdviceStatus('published');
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
    setAdviceStatus(item.status || 'published');
  };

  const handleToggleAdviceStatus = (id: string) => {
    if (!enforce('manage_advice')) return;
    saveAdvice(
      advice.map((x) =>
        x.id === id ? { ...x, status: x.status === 'draft' ? 'published' : 'draft' } : x
      )
    );
    showToast(t('actionSuccess'));
  };

  const handleDeleteAdvice = (id: string) => {
    if (!enforce('delete_advice')) return;
    saveAdvice(advice.filter((x) => x.id !== id));
    showToast(t('actionDeleted'));
  };

  const handleSaveNotif = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enforce('manage_notifications')) return;
    const tBn = notifTitleBn.trim();
    const dBn = notifDescBn.trim();
    if (!tBn || !dBn) {
      showToast(t('contactError'), true);
      return;
    }
    const icons: Record<NotificationCategory, string> = {
      weather: '🌦️',
      market: '📈',
      advice: '🌱',
      update: '📢',
    };
    saveNotifications([
      {
        id: 'notif_' + Date.now(),
        category: notifCat,
        icon: icons[notifCat] || '🔔',
        districtId: notifDistrict,
        titleBn: tBn,
        titleEn: tBn,
        descBn: dBn,
        descEn: dBn,
        date: getRelativeIsoDate(0),
        read: false,
      },
      ...notifications,
    ]);
    setNotifTitleBn('');
    setNotifDescBn('');
    showToast(t('actionSuccess'));
  };

  const handleDeleteNotif = (id: string) => {
    if (!enforce('manage_notifications')) return;
    saveNotifications(notifications.filter((x) => x.id !== id));
    showToast(t('actionDeleted'));
  };

  return (
    <>
      <div className="page-banner">
        <h2 className="page-title">{t('adminDashTitle')}</h2>
        <span className="badge badge-yellow">
          🛡️ {lang === 'bn' ? 'পূর্ণ অ্যাডমিন অনুমতি' : 'Admin Full Access'}
        </span>
      </div>

      {/* Admin Stats */}
      <div className="admin-stats-grid tabular-nums">
        <div className="admin-stat-card">
          <div className="admin-stat-icon">🌱</div>
          <div className="admin-stat-info">
            <span>{t('navCrops')}</span>
            <strong className="num-display">{fn(crops.length)}</strong>
          </div>
        </div>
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
        <div className="admin-stat-card">
          <div className="admin-stat-icon">🔔</div>
          <div className="admin-stat-info">
            <span>{t('tabNotifications')}</span>
            <strong className="num-display">{fn(notifications.length)}</strong>
          </div>
        </div>
      </div>

      {/* 6 Tabs */}
      <div className="admin-tabs">
        {(
          [
            ['market', t('tabMarket')],
            ['weather', t('tabWeather')],
            ['crops', t('tabCrops')],
            ['advice', t('tabAdvice')],
            ['notifications', t('tabNotifications')],
            ['settings', t('tabSettings')],
          ] as Array<[AdminTab, string]>
        ).map(([tabKey, label]) => (
          <button
            key={tabKey}
            type="button"
            className={`admin-tab-btn ${activeTab === tabKey ? 'active' : ''}`}
            onClick={() => setActiveTab(tabKey)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Panel 1: Market Price Management */}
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
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeletePrice(p.id)}
                      >
                        {t('deleteBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Panel 2: Weather Data Management */}
      {activeTab === 'weather' && (
        <section>
          <div className="card">
            <h3 style={{ marginBottom: '14px', fontWeight: 700 }}>{t('tabWeather')}</h3>
            <form onSubmit={handleSaveWeather}>
              <div className="admin-form-grid">
                <div className="form-group">
                  <label className="form-label">জেলা নির্বাচন করুন</label>
                  <select
                    className="form-control"
                    value={weatherDistrict}
                    onChange={(e) => loadWeatherDistrict(e.target.value)}
                  >
                    {ALL_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {lang === 'bn' ? d.nameBn : d.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">তাপমাত্রা (°C)</label>
                  <input
                    type="number"
                    step="any"
                    className="form-control"
                    value={wTemp}
                    onChange={(e) => setWTemp(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">সর্বোচ্চ (°C)</label>
                  <input
                    type="number"
                    step="any"
                    className="form-control"
                    value={wMax}
                    onChange={(e) => setWMax(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">সর্বনিম্ন (°C)</label>
                  <input
                    type="number"
                    step="any"
                    className="form-control"
                    value={wMin}
                    onChange={(e) => setWMin(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">বৃষ্টির সম্ভাবনা (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="form-control"
                    value={wRainProb}
                    onChange={(e) => setWRainProb(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">বাতাসের গতি (km/h)</label>
                  <input
                    type="number"
                    min="0"
                    className="form-control"
                    value={wWind}
                    onChange={(e) => setWWind(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">আবহাওয়া সতর্কতা (বাংলা)</label>
                  <textarea
                    className="form-control"
                    value={wAlertBn}
                    onChange={(e) => setWAlertBn(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Weather Alert (English)</label>
                  <textarea
                    className="form-control"
                    value={wAlertEn}
                    onChange={(e) => setWAlertEn(e.target.value)}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary">
                {t('saveBtn')}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Panel 3: Crop Information Management */}
      {activeTab === 'crops' && (
        <section>
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '14px', fontWeight: 700 }}>{t('tabCrops')}</h3>
            <form onSubmit={handleSaveCrop}>
              <div className="admin-form-grid">
                <div className="form-group">
                  <label className="form-label">ফসলের নাম (বাংলা)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={cropNameBn}
                    onChange={(e) => setCropNameBn(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Crop Name (English)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={cropNameEn}
                    onChange={(e) => setCropNameEn(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">ক্যাটাগরি</label>
                  <select
                    className="form-control"
                    value={cropCat}
                    onChange={(e) => setCropCat(e.target.value as CropCategory)}
                  >
                    <option value="rice">ধান (Rice)</option>
                    <option value="vegetables">সবজি (Vegetables)</option>
                    <option value="fruits">ফল (Fruits)</option>
                    <option value="pulses">ডাল (Pulses)</option>
                    <option value="oilseeds">তেলবীজ (Oilseeds)</option>
                    <option value="cereals">দানাশস্য (Cereals)</option>
                    <option value="other">অন্যান্য (Other)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">মৌসুম (Season)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="রবি মৌসুম"
                    value={cropSeason}
                    onChange={(e) => setCropSeason(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">সংক্ষিপ্ত বিবরণ (Description)</label>
                <textarea
                  className="form-control"
                  value={cropShort}
                  onChange={(e) => setCropShort(e.target.value)}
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
                  <th>{lang === 'bn' ? 'ফসল' : 'Crop'}</th>
                  <th>{lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}</th>
                  <th>{lang === 'bn' ? 'মৌসুম' : 'Season'}</th>
                  <th>{lang === 'bn' ? 'অ্যাকশন' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {crops.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{lang === 'bn' ? c.nameBn : c.nameEn}</strong>
                    </td>
                    <td>
                      <span className="badge badge-green">
                        {lang === 'bn' ? c.categoryBn : c.categoryEn}
                      </span>
                    </td>
                    <td>{fn(lang === 'bn' ? c.seasonBn : c.seasonEn)}</td>
                    <td className="table-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleEditCrop(c.id)}
                      >
                        {t('editBtn')}
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteCrop(c.id)}
                      >
                        {t('deleteBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Panel 4: Foshol Poramorsho Management */}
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
                <div className="form-group">
                  <label className="form-label">অবস্থা (Status)</label>
                  <select
                    className="form-control"
                    value={adviceStatus}
                    onChange={(e) => setAdviceStatus(e.target.value as 'published' | 'draft')}
                  >
                    <option value="published">Published (প্রকাশিত)</option>
                    <option value="draft">Draft (খসড়া)</option>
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
                        onClick={() => handleToggleAdviceStatus(a.id)}
                      >
                        {a.status === 'draft'
                          ? lang === 'bn'
                            ? 'প্রকাশ করুন'
                            : 'Publish'
                          : lang === 'bn'
                          ? 'খসড়ায় নিন'
                          : 'Unpublish'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleEditAdvice(a.id)}
                      >
                        {t('editBtn')}
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteAdvice(a.id)}
                      >
                        {t('deleteBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Panel 5: Notification Management */}
      {activeTab === 'notifications' && (
        <section>
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '14px', fontWeight: 700 }}>{t('tabNotifications')}</h3>
            <form onSubmit={handleSaveNotif}>
              <div className="admin-form-grid">
                <div className="form-group">
                  <label className="form-label">শিরোনাম (বাংলা)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={notifTitleBn}
                    onChange={(e) => setNotifTitleBn(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">জেলা</label>
                  <select
                    className="form-control"
                    value={notifDistrict}
                    onChange={(e) => setNotifDistrict(e.target.value)}
                  >
                    <option value="all">{lang === 'bn' ? 'সকল জেলা' : 'All Districts'}</option>
                    {ALL_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {lang === 'bn' ? d.nameBn : d.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">ক্যাটাগরি</label>
                  <select
                    className="form-control"
                    value={notifCat}
                    onChange={(e) => setNotifCat(e.target.value as NotificationCategory)}
                  >
                    <option value="weather">Weather Alert</option>
                    <option value="market">Market Change</option>
                    <option value="advice">Farming Advice</option>
                    <option value="update">Agricultural Update</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">বিবরণ</label>
                <textarea
                  className="form-control"
                  value={notifDescBn}
                  onChange={(e) => setNotifDescBn(e.target.value)}
                  required
                />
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
                  <th>{lang === 'bn' ? 'শিরোনাম' : 'Title'}</th>
                  <th>{lang === 'bn' ? 'জেলা' : 'District'}</th>
                  <th>{lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}</th>
                  <th>{lang === 'bn' ? 'তারিখ' : 'Date'}</th>
                  <th>{lang === 'bn' ? 'অ্যাকশন' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {notifications.map((n) => (
                  <tr key={n.id}>
                    <td>
                      {n.icon || '🔔'}{' '}
                      <strong>{fn(lang === 'bn' ? n.titleBn : n.titleEn)}</strong>
                    </td>
                    <td>
                      {n.districtId === 'all'
                        ? lang === 'bn'
                          ? 'সকল জেলা'
                          : 'All'
                        : getDistrictLabel(n.districtId)}
                    </td>
                    <td>
                      <span className="badge badge-neutral">
                        {n.category === 'weather'
                          ? lang === 'bn'
                            ? 'আবহাওয়া'
                            : 'Weather'
                          : n.category === 'market'
                          ? lang === 'bn'
                            ? 'বাজারদর'
                            : 'Market'
                          : n.category === 'advice'
                          ? lang === 'bn'
                            ? 'পরামর্শ'
                            : 'Advice'
                          : lang === 'bn'
                          ? 'আপডেট'
                          : 'Update'}
                      </span>
                    </td>
                    <td>
                      <span className="num-display">{fd(n.date)}</span>
                    </td>
                    <td className="table-actions">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteNotif(n.id)}
                      >
                        {t('deleteBtn')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Panel 6: Settings */}
      {activeTab === 'settings' && (
        <section>
          <div className="card">
            <h3 style={{ marginBottom: '10px', fontWeight: 700 }}>{t('tabSettings')}</h3>
            <p className="text-muted" style={{ marginBottom: '18px' }}>
              সকল সম্পাদিত তথ্য (বাজারদর, আবহাওয়া, ফসল, পরামর্শ ও বিজ্ঞপ্তি) ব্রাউজারের localStorage-এ সংরক্ষিত থাকে।
            </p>
            <button type="button" className="btn btn-danger" onClick={resetPlatformData}>
              🔄 তথ্য রিসেট করুন (Reset Data)
            </button>
          </div>
        </section>
      )}
    </>
  );
};
