import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SEED_ADVICE } from '../data/adviceData';
import { SEED_CROPS } from '../data/cropData';
import { ALL_DISTRICTS, getDistrictObj } from '../data/locations';
import { SEED_MARKET_PRICES } from '../data/marketPrices';
import { SEED_NOTIFICATIONS } from '../data/notificationsData';
import {
  DICT,
  formatCurrency,
  formatDate,
  formatNumber,
  formatPercentage,
  formatTemperature,
  type FormatCurrencyOptions,
  type FormatNumberOptions,
  type FormatPercentageOptions,
  type TranslationKey,
} from '../data/translations';
import { getDeterministicDistrictWeather } from '../data/weatherData';
import type {
  AdviceItem,
  CropInfo,
  Language,
  MarketPrice,
  NotificationItem,
  PageRoute,
  PermissionAction,
  ToastItem,
  UserRole,
  WeatherData,
} from '../types';

const KEYS = {
  lang: 'ks_lang',
  district: 'ks_district',
  role: 'ks_auth_role',
  prices: 'ks_market_prices_v1',
  crops: 'ks_crops_v1',
  advice: 'ks_advice_v1',
  notifications: 'ks_notifications_v1',
  weatherOverrides: 'ks_weather_overrides',
} as const;

const ROLE_PERMISSIONS: Record<UserRole, PermissionAction[]> = {
  farmer: ['view_dashboard', 'view_weather', 'view_market_prices', 'view_crops', 'view_advice'],
  officer: [
    'view_dashboard',
    'view_weather',
    'view_market_prices',
    'manage_market_prices',
    'view_crops',
    'view_advice',
    'manage_advice',
  ],
  admin: [
    'view_dashboard',
    'view_weather',
    'manage_weather',
    'view_market_prices',
    'manage_market_prices',
    'delete_market_prices',
    'view_crops',
    'manage_crops',
    'view_advice',
    'manage_advice',
    'delete_advice',
    'manage_notifications',
    'manage_settings',
  ],
};

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/weather',
  '/market-prices',
  '/crops',
  '/advice',
  '/contact',
  '/admin-login',
  '/officer-login',
  '/admin-dashboard',
  '/officer-dashboard',
];

function isStaticFileContext(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname;
  if (window.location.protocol === 'file:' || path.endsWith('.html')) {
    return true;
  }
  const base = import.meta.env.BASE_URL || '/';
  if (base !== '/' && base !== './') {
    return true;
  }
  const cleaned = path.replace(/\/+$/, '') || '/';
  return !VALID_ROUTES.includes(cleaned as PageRoute);
}

function normalizeRoute(pathname: string, hash = ''): PageRoute {
  if (hash && hash.startsWith('#/')) {
    const hashCleaned = hash.slice(1).split('?')[0].replace(/\/+$/, '') || '/';
    if (hashCleaned === '/index.html') return '/';
    if (VALID_ROUTES.includes(hashCleaned as PageRoute)) {
      return hashCleaned as PageRoute;
    }
  }
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/index.html' || cleaned.endsWith('/index.html')) return '/';
  if (VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  for (const route of VALID_ROUTES) {
    if (route !== '/' && cleaned.endsWith(route)) {
      return route;
    }
  }
  return '/';
}

const CLEAN_IMAGE_BY_TOKEN: Array<[string, string]> = [
  ['crop_rice_1796580924177', '/assets/images/crop_rice_1796580924177.jpg'],
  ['crop_potato_1796580924443', '/assets/images/crop_potato_1796580924443.jpg'],
  ['crop_mango_1796580924503', '/assets/images/crop_mango_1796580924503.jpg'],
  ['crop_onion_1796580924743', '/assets/images/crop_onion_1796580924743.jpg'],
  ['crop_vegetables_1796580924674', '/assets/images/crop_vegetables_1796580924674.jpg'],
  ['hero_bangladesh_farm_1796580924090', '/assets/images/hero_bangladesh_farm_1796580924090.jpg'],
];

function migrateLegacyImage<T extends { image?: string }>(items: T[]): T[] {
  return items.map((item) => {
    if (!item.image) return item;
    for (const [token, cleanUrl] of CLEAN_IMAGE_BY_TOKEN) {
      if (item.image.includes(token) && item.image !== cleanUrl) {
        return { ...item, image: cleanUrl };
      }
    }
    return item;
  });
}

function sanitizePriceValue(val: number): number {
  if (!Number.isFinite(val) || val < 0) return 0;
  return val;
}

function sanitizePrices(items: MarketPrice[]): MarketPrice[] {
  return items.map((item) => {
    const safePrice = sanitizePriceValue(Number(item.price));
    return {
      ...item,
      price: safePrice,
      prevPrice: sanitizePriceValue(Number(item.prevPrice)),
      history7Days: Array.isArray(item.history7Days)
        ? item.history7Days.map((v) => sanitizePriceValue(Number(v)))
        : [safePrice, safePrice, safePrice, safePrice, safePrice, safePrice, safePrice],
    };
  });
}

const STALE_SEED_DATES = new Set([
  '2026-11-26',
  '2026-11-28',
  '2026-11-29',
  '2026-12-01',
  '2026-12-02',
  '2026-12-03',
  '2026-12-04',
  '2026-12-05',
  '2026-12-06',
]);

function refreshSeedDates<T extends { id: string; date: string }>(
  items: T[],
  seedItems: T[]
): T[] {
  const seedDateMap = new Map(seedItems.map((s) => [s.id, s.date]));
  return items.map((item) => {
    const freshDate = seedDateMap.get(item.id);
    if (freshDate && STALE_SEED_DATES.has(item.date)) {
      return { ...item, date: freshDate };
    }
    return item;
  });
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as T;
      if (Array.isArray(fallback) && !Array.isArray(parsed)) {
        return fallback;
      }
      if (Array.isArray(parsed) && parsed.length === 0 && Array.isArray(fallback) && fallback.length > 0) {
        return fallback;
      }
      return parsed;
    }
  } catch {
    // ignore storage parse failure
  }
  try {
    localStorage.setItem(key, JSON.stringify(fallback));
  } catch {
    // ignore storage write failure
  }
  return fallback;
}

interface AppContextValue {
  route: PageRoute;
  navigate: (to: PageRoute) => void;
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: TranslationKey) => string;
  fn: (val: string | number, options?: FormatNumberOptions) => string;
  fc: (val: number | string, options?: FormatCurrencyOptions) => string;
  ft: (val: number | string) => string;
  fp: (val: number | string, options?: FormatPercentageOptions) => string;
  fd: (val: string) => string;
  districtId: string;
  setDistrictId: (id: string) => void;
  getDistrictLabel: (id?: string) => string;
  role: UserRole;
  loginAdmin: (username: string, password: string) => boolean;
  loginOfficer: (username: string, password: string) => boolean;
  logout: () => void;
  can: (action: PermissionAction) => boolean;
  enforce: (action: PermissionAction) => boolean;
  prices: MarketPrice[];
  savePrices: (list: MarketPrice[]) => void;
  crops: CropInfo[];
  saveCrops: (list: CropInfo[]) => void;
  advice: AdviceItem[];
  saveAdvice: (list: AdviceItem[]) => void;
  notifications: NotificationItem[];
  districtNotifications: NotificationItem[];
  saveNotifications: (list: NotificationItem[]) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  weatherOverrides: Record<string, WeatherData>;
  saveWeatherOverride: (distId: string, data: WeatherData) => void;
  getDistrictWeather: (distId?: string) => WeatherData;
  resetPlatformData: () => void;
  toasts: ToastItem[];
  showToast: (message: string, isError?: boolean) => void;
  locationModalOpen: boolean;
  setLocationModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname, window.location.hash)
  );

  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(KEYS.lang);
    return saved === 'en' ? 'en' : 'bn';
  });

  const [districtId, setDistrictIdState] = useState<string>(() => {
    const saved = localStorage.getItem(KEYS.district);
    if (saved && ALL_DISTRICTS.some((d) => d.id === saved)) return saved;
    return 'bogura';
  });

  const [role, setRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem(KEYS.role);
    if (saved === 'admin' || saved === 'officer') return saved;
    return 'farmer';
  });

  const [prices, setPrices] = useState<MarketPrice[]>(() =>
    sanitizePrices(
      refreshSeedDates(migrateLegacyImage(readJson(KEYS.prices, SEED_MARKET_PRICES)), SEED_MARKET_PRICES)
    )
  );
  const [crops, setCrops] = useState<CropInfo[]>(() =>
    migrateLegacyImage(readJson(KEYS.crops, SEED_CROPS))
  );
  const [advice, setAdvice] = useState<AdviceItem[]>(() =>
    refreshSeedDates(readJson(KEYS.advice, SEED_ADVICE), SEED_ADVICE)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    refreshSeedDates(readJson(KEYS.notifications, SEED_NOTIFICATIONS), SEED_NOTIFICATIONS)
  );
  const [weatherOverrides, setWeatherOverrides] = useState<Record<string, WeatherData>>(() => {
    try {
      const raw = localStorage.getItem(KEYS.weatherOverrides);
      return raw ? (JSON.parse(raw) as Record<string, WeatherData>) : {};
    } catch {
      return {};
    }
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!isStaticFileContext()) {
      const path = window.location.pathname;
      if (path.length > 1 && path.endsWith('/')) {
        const stripped = path.replace(/\/+$/, '') || '/';
        if (VALID_ROUTES.includes(stripped as PageRoute)) {
          window.history.replaceState(
            {},
            '',
            stripped + window.location.search + window.location.hash
          );
        }
      }
    }
    const onRouteChange = () => {
      setRoute(normalizeRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  const navigate = useCallback((to: PageRoute) => {
    if (isStaticFileContext()) {
      const targetHash = `#${to}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    } else if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
    }
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    localStorage.setItem(KEYS.lang, nextLang);
    setLangState(nextLang);
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => {
      return DICT[lang]?.[key] || DICT.en[key] || key;
    },
    [lang]
  );

  const fn = useCallback(
    (val: string | number, options?: FormatNumberOptions) => formatNumber(val, lang, options),
    [lang]
  );
  const fc = useCallback(
    (val: number | string, options?: FormatCurrencyOptions) => formatCurrency(val, lang, options),
    [lang]
  );
  const ft = useCallback((val: number | string) => formatTemperature(val, lang), [lang]);
  const fp = useCallback(
    (val: number | string, options?: FormatPercentageOptions) =>
      formatPercentage(val, lang, options),
    [lang]
  );
  const fd = useCallback((val: string) => formatDate(val, lang), [lang]);

  const setDistrictId = useCallback((id: string) => {
    localStorage.setItem(KEYS.district, id);
    setDistrictIdState(id);
  }, []);

  const getDistrictLabel = useCallback(
    (id?: string) => {
      const d = getDistrictObj(id || districtId);
      return lang === 'bn' ? d.nameBn : d.nameEn;
    },
    [districtId, lang]
  );

  const showToast = useCallback((message: string, isError = false) => {
    const id = 'toast_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    setToasts((prev) => [...prev, { id, message, isError }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  const loginAdmin = useCallback((username: string, password: string) => {
    if (username.trim() === 'admin' && password === 'Admin@123') {
      localStorage.setItem(KEYS.role, 'admin');
      setRoleState('admin');
      return true;
    }
    return false;
  }, []);

  const loginOfficer = useCallback((username: string, password: string) => {
    if (username.trim() === 'officer' && password === 'Admin@123') {
      localStorage.setItem(KEYS.role, 'officer');
      setRoleState('officer');
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    localStorage.setItem(KEYS.role, 'farmer');
    setRoleState('farmer');
    navigate('/');
  }, [navigate]);

  const can = useCallback(
    (action: PermissionAction) => {
      const allowed = ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.farmer;
      return allowed.includes(action);
    },
    [role]
  );

  const enforce = useCallback(
    (action: PermissionAction) => {
      if (!can(action)) {
        showToast(t('unauthorizedAction'), true);
        return false;
      }
      return true;
    },
    [can, showToast, t]
  );

  const savePrices = useCallback((list: MarketPrice[]) => {
    const clean = sanitizePrices(list);
    localStorage.setItem(KEYS.prices, JSON.stringify(clean));
    setPrices(clean);
  }, []);

  const saveCrops = useCallback((list: CropInfo[]) => {
    localStorage.setItem(KEYS.crops, JSON.stringify(list));
    setCrops(list);
  }, []);

  const saveAdvice = useCallback((list: AdviceItem[]) => {
    localStorage.setItem(KEYS.advice, JSON.stringify(list));
    setAdvice(list);
  }, []);

  const saveNotifications = useCallback((list: NotificationItem[]) => {
    localStorage.setItem(KEYS.notifications, JSON.stringify(list));
    setNotifications(list);
  }, []);

  const districtNotifications = useMemo(
    () => notifications.filter((n) => n.districtId === 'all' || n.districtId === districtId),
    [notifications, districtId]
  );

  const markNotificationRead = useCallback(
    (id: string) => {
      const next = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
      saveNotifications(next);
    },
    [notifications, saveNotifications]
  );

  const markAllNotificationsRead = useCallback(() => {
    const next = notifications.map((n) =>
      n.districtId === 'all' || n.districtId === districtId ? { ...n, read: true } : n
    );
    saveNotifications(next);
  }, [districtId, notifications, saveNotifications]);

  const saveWeatherOverride = useCallback(
    (distId: string, data: WeatherData) => {
      const next = { ...weatherOverrides, [distId]: data };
      localStorage.setItem(KEYS.weatherOverrides, JSON.stringify(next));
      setWeatherOverrides(next);
    },
    [weatherOverrides]
  );

  const getDistrictWeather = useCallback(
    (distId?: string) => getDeterministicDistrictWeather(distId || districtId, weatherOverrides),
    [districtId, weatherOverrides]
  );

  const resetPlatformData = useCallback(() => {
    if (!enforce('manage_settings')) return;
    localStorage.removeItem(KEYS.prices);
    localStorage.removeItem(KEYS.crops);
    localStorage.removeItem(KEYS.advice);
    localStorage.removeItem(KEYS.notifications);
    localStorage.removeItem(KEYS.weatherOverrides);
    setPrices(SEED_MARKET_PRICES);
    setCrops(SEED_CROPS);
    setAdvice(SEED_ADVICE);
    setNotifications(SEED_NOTIFICATIONS);
    setWeatherOverrides({});
    localStorage.setItem(KEYS.prices, JSON.stringify(SEED_MARKET_PRICES));
    localStorage.setItem(KEYS.crops, JSON.stringify(SEED_CROPS));
    localStorage.setItem(KEYS.advice, JSON.stringify(SEED_ADVICE));
    localStorage.setItem(KEYS.notifications, JSON.stringify(SEED_NOTIFICATIONS));
    showToast(t('actionSuccess'));
  }, [enforce, showToast, t]);

  const value: AppContextValue = {
    route,
    navigate,
    lang,
    setLang,
    t,
    fn,
    fc,
    ft,
    fp,
    fd,
    districtId,
    setDistrictId,
    getDistrictLabel,
    role,
    loginAdmin,
    loginOfficer,
    logout,
    can,
    enforce,
    prices,
    savePrices,
    crops,
    saveCrops,
    advice,
    saveAdvice,
    notifications,
    districtNotifications,
    saveNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    weatherOverrides,
    saveWeatherOverride,
    getDistrictWeather,
    resetPlatformData,
    toasts,
    showToast,
    locationModalOpen,
    setLocationModalOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
