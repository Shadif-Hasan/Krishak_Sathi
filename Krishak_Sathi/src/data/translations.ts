import type { Language } from '../types';

export const DICT = {
  bn: {
    brandName: 'কৃষকসাথী',
    brandTagline: 'বাংলাদেশ কৃষি তথ্য প্ল্যাটফর্ম',
    navMainLabel: 'কৃষক মেনু',
    navManageLabel: 'ব্যবস্থাপনা',
    navDashboard: 'ড্যাশবোর্ড',
    navWeather: 'আবহাওয়া',
    navMarket: 'বাজারদর',
    navCrops: 'ফসল পরিচিতি',
    navAdvice: 'ফসল পরামর্শ',
    navContact: 'যোগাযোগ',
    navAdminDash: 'অ্যাডমিন ড্যাশবোর্ড',
    navOfficerDash: 'কৃষি কর্মকর্তা ড্যাশবোর্ড',

    locationPrefix: 'এলাকা:',
    selectLocationTitle: 'আপনার বিভাগ ও জেলা নির্বাচন করুন',
    divisionLabel: 'বিভাগ',
    allDivisions: 'সকল বিভাগ',
    searchDistrictPlaceholder: 'জেলার নাম লিখুন (বাংলা বা English)...',
    close: 'বন্ধ করুন',

    notificationsTitle: 'বিজ্ঞপ্তি কেন্দ্র',
    markAllRead: 'সবগুলো পঠিত করুন',
    noNotifications: 'এই জেলার জন্য কোনো নতুন বিজ্ঞপ্তি নেই।',

    roleFarmer: 'কৃষক (Farmer)',
    roleAdmin: 'অ্যাডমিন (Admin)',
    roleOfficer: 'কৃষি কর্মকর্তা',
    menuFarmer: 'কৃষক ড্যাশবোর্ড',
    menuAdminLogin: 'অ্যাডমিন লগইন',
    menuOfficerLogin: 'কৃষি কর্মকর্তা লগইন',
    menuGoAdmin: 'অ্যাডমিন ড্যাশবোর্ডে যান',
    menuGoOfficer: 'অফিসার ড্যাশবোর্ডে যান',
    menuLogout: 'লগআউট',

    heroGreeting: 'স্বাগতম, কৃষক ভাই!',
    heroSubtitle: 'আপনার এলাকার আবহাওয়া, বাজারদর ও কৃষি পরামর্শ এখন এক জায়গায়।',
    todaysUpdatesTitle: 'আজকের কৃষি আপডেট',
    weatherOverviewTitle: 'আজকের আবহাওয়া',
    viewForecastBtn: '১৫ দিনের পূর্বাভাস দেখুন',
    todaysMarketTitle: 'আজকের বাজারদর',
    viewAllPricesBtn: 'সব বাজারদর দেখুন',
    todaysAdviceTitle: 'আজকের ফসল পরামর্শ',
    viewMoreAdviceBtn: 'আরও পরামর্শ দেখুন',

    cardWeatherTitle: 'আবহাওয়া',
    cardWeatherDesc: 'আপনার জেলার বর্তমান আবহাওয়া ও ১৫ দিনের পূর্বাভাস জানুন।',
    cardMarketTitle: 'বাজারদর',
    cardMarketDesc: 'কৃষক পর্যায়, পাইকারি ও খুচরা বাজারদর এবং ৭ দিনের গ্রাফ দেখুন।',
    cardCropsTitle: 'ফসল পরিচিতি',
    cardCropsDesc: 'ধান, সবজি, ফল ও অন্যান্য ফসলের চাষাবাদ পদ্ধতি জানুন।',
    cardAdviceTitle: 'ফসল পরামর্শ',
    cardAdviceDesc: 'সেচ, সার, পোকামাকড় ও রোগ প্রতিরোধের কার্যকর পরামর্শ।',
    exploreLink: 'বিস্তারিত দেখুন →',

    tempLabel: 'তাপমাত্রা',
    maxMinTemp: 'সর্বোচ্চ / সর্বনিম্ন',
    rainProb: 'বৃষ্টির সম্ভাবনা',
    expectedRain: 'সম্ভাব্য বৃষ্টিপাত',
    windSpeed: 'বাতাসের গতি',
    weatherPageTitle: 'আবহাওয়া ও ১৫ দিনের পূর্বাভাস',
    weatherForecastHeading: '১৫ দিনের আবহাওয়ার পূর্বাভাস',

    marketPageTitle: 'কৃষি পণ্যের বাজারদর',
    growersTitle: 'কৃষক পর্যায়ের দাম',
    growersDesc: 'কৃষক সরাসরি হাট-বাজারে বা পাইকারের কাছে যে দামে ফসল বিক্রি করেন।',
    wholesaleTitle: 'পাইকারি দাম',
    wholesaleDesc: 'আড়ত বা বড় পাইকারি বাজারে বস্তা/মণ হিসেবে কেনাবেচার দাম।',
    retailTitle: 'খুচরা দাম',
    retailDesc: 'স্থানীয় বাজারে সাধারণ ক্রেতারা যে দামে পণ্য ক্রয় করেন।',
    searchProductPlaceholder: 'পণ্য খুঁজুন (যেমন: ধান, আলু, পেঁয়াজ)...',
    allDistricts: 'সকল জেলা',
    allCategories: 'সকল দাম পর্যায়',
    allProductCats: 'সকল পণ্যের ধরন',
    chartTitle: '৭ দিনের বাজারদর ইতিহাস',
    selectProduct: 'পণ্য নির্বাচন',
    selectPriceCat: 'দামের ধরন',
    currentPrice: 'আজকের দাম',
    prevPrice: 'গতকালের দাম',
    priceChange: 'পরিবর্তন',
    percentChange: 'শতাংশ পরিবর্তন',
    marketLabel: 'বাজার',
    updatedLabel: 'হালনাগাদ',

    cropPageTitle: 'ফসল পরিচিতি লাইব্রেরি',
    searchCropPlaceholder: 'ফসল খুঁজুন...',
    viewDetails: 'বিস্তারিত দেখুন',
    cropSeason: 'উপযুক্ত মৌসুম',
    cropSoil: 'মাটির ধরন',
    cropLandPrep: 'জমি তৈরি',
    cropSeed: 'বীজ তথ্য',
    cropCultivation: 'চাষাবাদ পদ্ধতি',
    cropFertilizer: 'সার ব্যবস্থাপনা',
    cropIrrigation: 'সেচ ব্যবস্থাপনা',
    cropPest: 'পোকামাকড় ও রোগবালাই',
    cropHarvest: 'ফসল সংগ্রহ',

    advicePageTitle: 'ফসল পরামর্শ',
    searchAdvicePlaceholder: 'পরামর্শ খুঁজুন...',
    adviceSteps: 'ধাপে ধাপে করণীয়',
    advicePrecautions: 'সতর্কতা',
    adviceSeason: 'মৌসুম',
    adviceSource: 'তথ্যসূত্র',

    contactPageTitle: 'যোগাযোগ ও সহায়তা',
    contactIntroTitle: 'কৃষকসাথী প্ল্যাটফর্ম সম্পর্কে',
    contactIntroText: 'কৃষকসাথী বাংলাদেশের কৃষকদের জন্য তৈরি একটি সহজবোধ্য কৃষি তথ্য প্ল্যাটফর্ম। আপনার যেকোনো মতামত বা পরামর্শ আমাদের জানান।',
    contactName: 'আপনার নাম',
    contactPhoneEmail: 'মোবাইল নম্বর বা ইমেইল',
    contactSubject: 'বিষয়',
    contactMessage: 'আপনার বার্তা',
    contactSubmit: 'বার্তা পাঠান',
    contactSuccess: 'ধন্যবাদ! আপনার বার্তাটি সফলভাবে গ্রহণ করা হয়েছে।',
    contactError: 'অনুগ্রহ করে সকল ঘর সঠিকভাবে পূরণ করুন।',

    adminLoginTitle: 'অ্যাডমিন লগইন',
    officerLoginTitle: 'কৃষি কর্মকর্তা লগইন',
    usernameLabel: 'ইউজারনেম',
    passwordLabel: 'পাসওয়ার্ড',
    loginBtn: 'লগইন করুন',
    backToFarmer: '← কৃষক ড্যাশবোর্ডে ফিরে যান',
    invalidCreds: 'ভুল ইউজারনেম বা পাসওয়ার্ড! আবার চেষ্টা করুন।',
    emptyCreds: 'অনুগ্রহ করে ইউজারনেম এবং পাসওয়ার্ড দিন।',

    adminDashTitle: 'অ্যাডমিন ব্যবস্থাপনা ড্যাশবোর্ড',
    officerDashTitle: 'কৃষি কর্মকর্তা ব্যবস্থাপনা ড্যাশবোর্ড',
    officerPermissionNote: 'সীমিত অনুমতি: কৃষি কর্মকর্তা শুধুমাত্র বাজারদর এবং ফসল পরামর্শ যোগ ও সম্পাদনা করতে পারবেন।',
    tabMarket: 'বাজারদর ব্যবস্থাপনা',
    tabAdvice: 'ফসল পরামর্শ ব্যবস্থাপনা',
    tabWeather: 'আবহাওয়া ডেটা',
    tabCrops: 'ফসল পরিচিতি',
    tabNotifications: 'বিজ্ঞপ্তি ব্যবস্থাপনা',
    tabSettings: 'সেটিংস',
    addNewBtn: '+ নতুন যোগ করুন',
    saveBtn: 'সংরক্ষণ করুন',
    editBtn: 'সম্পাদনা',
    deleteBtn: 'মুছুন',
    actionSuccess: 'সফলভাবে সংরক্ষিত হয়েছে!',
    actionDeleted: 'সফলভাবে মুছে ফেলা হয়েছে!',
    unauthorizedAction: 'অনুমতি নেই! আপনার এই কাজটি করার অধিকার নেই।',
  },
  en: {
    brandName: 'Krishok Sathi',
    brandTagline: 'Bangladesh Agricultural Platform',
    navMainLabel: 'Farmer Menu',
    navManageLabel: 'Management',
    navDashboard: 'Dashboard',
    navWeather: 'Weather',
    navMarket: 'Market Prices',
    navCrops: 'Crop Information',
    navAdvice: 'Foshol Poramorsho',
    navContact: 'Contact',
    navAdminDash: 'Admin Dashboard',
    navOfficerDash: 'Officer Dashboard',

    locationPrefix: 'District:',
    selectLocationTitle: 'Select Your Division & District',
    divisionLabel: 'Division',
    allDivisions: 'All Divisions',
    searchDistrictPlaceholder: 'Search district (English or Bangla)...',
    close: 'Close',

    notificationsTitle: 'Notification Center',
    markAllRead: 'Mark all as read',
    noNotifications: 'No new notifications for this district.',

    roleFarmer: 'Farmer',
    roleAdmin: 'Admin',
    roleOfficer: 'Agriculture Officer',
    menuFarmer: 'Farmer Dashboard',
    menuAdminLogin: 'Admin Login',
    menuOfficerLogin: 'Agriculture Officer Login',
    menuGoAdmin: 'Open Admin Dashboard',
    menuGoOfficer: 'Open Officer Dashboard',
    menuLogout: 'Logout',

    heroGreeting: 'Welcome, Farmer!',
    heroSubtitle: 'Local weather, market prices, and practical farming advice in one place.',
    todaysUpdatesTitle: "Today's Farmer Updates",
    weatherOverviewTitle: 'Weather Overview',
    viewForecastBtn: 'View 15-Day Forecast',
    todaysMarketTitle: "Today's Market Prices",
    viewAllPricesBtn: 'View All Prices',
    todaysAdviceTitle: "Today's Foshol Poramorsho",
    viewMoreAdviceBtn: 'View More Advice',

    cardWeatherTitle: 'Weather',
    cardWeatherDesc: 'Check current conditions and 15-day forecast for your district.',
    cardMarketTitle: 'Market Prices',
    cardMarketDesc: 'Explore Growers, Wholesale & Retail prices with 7-day trend charts.',
    cardCropsTitle: 'Crop Information',
    cardCropsDesc: 'Cultivation guides for rice, vegetables, fruits, pulses & oilseeds.',
    cardAdviceTitle: 'Foshol Poramorsho',
    cardAdviceDesc: 'Practical advice on irrigation, fertilizer, pest & disease control.',
    exploreLink: 'Explore →',

    tempLabel: 'Temperature',
    maxMinTemp: 'Max / Min',
    rainProb: 'Rain Probability',
    expectedRain: 'Expected Rainfall',
    windSpeed: 'Wind Speed',
    weatherPageTitle: 'Weather & 15-Day Forecast',
    weatherForecastHeading: '15-Day Weather Forecast',

    marketPageTitle: 'Agricultural Market Prices',
    growersTitle: 'Growers Price',
    growersDesc: 'Price farmers receive when selling directly at local haats or to collectors.',
    wholesaleTitle: 'Wholesale Price',
    wholesaleDesc: 'Bulk trading price at major wholesale markets and depots.',
    retailTitle: 'Retail Price',
    retailDesc: 'Consumer price at local retail bazaars.',
    searchProductPlaceholder: 'Search product (e.g. Paddy, Potato, Onion)...',
    allDistricts: 'All Districts',
    allCategories: 'All Price Categories',
    allProductCats: 'All Product Types',
    chartTitle: '7-Day Market Price History',
    selectProduct: 'Select Product',
    selectPriceCat: 'Price Category',
    currentPrice: 'Current Price',
    prevPrice: 'Previous Day',
    priceChange: 'Change',
    percentChange: '% Change',
    marketLabel: 'Market',
    updatedLabel: 'Updated',

    cropPageTitle: 'Crop Information Library',
    searchCropPlaceholder: 'Search crops...',
    viewDetails: 'View Details',
    cropSeason: 'Suitable Season',
    cropSoil: 'Soil Requirements',
    cropLandPrep: 'Land Preparation',
    cropSeed: 'Seed Information',
    cropCultivation: 'Cultivation Process',
    cropFertilizer: 'Fertilizer Guidance',
    cropIrrigation: 'Irrigation',
    cropPest: 'Pest & Disease Precautions',
    cropHarvest: 'Harvesting Information',

    advicePageTitle: 'Foshol Poramorsho (Farming Advice)',
    searchAdvicePlaceholder: 'Search advice...',
    adviceSteps: 'Step-by-Step Instructions',
    advicePrecautions: 'Precautions',
    adviceSeason: 'Relevant Season',
    adviceSource: 'Source / Reference',

    contactPageTitle: 'Contact & Support',
    contactIntroTitle: 'About Krishok Sathi',
    contactIntroText:
      'Krishok Sathi is a user-friendly agricultural information platform for Bangladeshi farmers. Share your feedback or questions below.',
    contactName: 'Your Name',
    contactPhoneEmail: 'Phone or Email',
    contactSubject: 'Subject',
    contactMessage: 'Message',
    contactSubmit: 'Send Message',
    contactSuccess: 'Thank you! Your message has been received.',
    contactError: 'Please fill in all fields properly.',

    adminLoginTitle: 'Admin Login',
    officerLoginTitle: 'Agriculture Officer Login',
    usernameLabel: 'Username',
    passwordLabel: 'Password',
    loginBtn: 'Login',
    backToFarmer: '← Back to Farmer Dashboard',
    invalidCreds: 'Invalid username or password. Please try again.',
    emptyCreds: 'Please enter both username and password.',

    adminDashTitle: 'Admin Management Dashboard',
    officerDashTitle: 'Agriculture Officer Dashboard',
    officerPermissionNote: 'Limited Access: Agriculture Officers can ONLY manage Market Prices and Foshol Poramorsho.',
    tabMarket: 'Market Prices',
    tabAdvice: 'Foshol Poramorsho',
    tabWeather: 'Weather Data',
    tabCrops: 'Crop Information',
    tabNotifications: 'Notifications',
    tabSettings: 'Settings',
    addNewBtn: '+ Add New',
    saveBtn: 'Save Changes',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    actionSuccess: 'Saved successfully!',
    actionDeleted: 'Deleted successfully!',
    unauthorizedAction: 'Unauthorized! You do not have permission for this action.',
  },
} as const;

export type TranslationKey = keyof typeof DICT.bn;

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;
const BN_TO_EN: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

export function toAsciiDigits(val: string | number): string {
  return String(val).replace(/[০-৯]/g, (d) => BN_TO_EN[d] ?? d);
}

export function localizeDigits(val: string | number, lang: Language): string {
  const ascii = toAsciiDigits(val);
  if (lang !== 'bn') return ascii;
  return ascii.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function addThousandsCommas(numStr: string, lang: Language): string {
  const [intPart, decPart] = numStr.split('.');
  let formattedInt = intPart;
  if (lang === 'bn' && intPart.length > 3) {
    const lastThree = intPart.slice(-3);
    const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    formattedInt = `${rest},${lastThree}`;
  } else {
    formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  return decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt;
}

export interface FormatNumberOptions {
  useGrouping?: boolean;
  decimals?: number;
}

export function formatNumber(
  val: string | number,
  lang: Language,
  options?: FormatNumberOptions
): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number' && !Number.isFinite(val)) return '';

  if (options && (options.useGrouping || typeof options.decimals === 'number')) {
    const ascii = toAsciiDigits(val).replace(/,/g, '').trim();
    const parsed = Number(ascii);
    if (!Number.isNaN(parsed) && ascii !== '') {
      const sign = parsed < 0 ? '-' : '';
      const absVal = Math.abs(parsed);
      let numStr =
        typeof options.decimals === 'number' ? absVal.toFixed(options.decimals) : String(absVal);
      if (options.useGrouping) {
        numStr = addThousandsCommas(numStr, lang);
      }
      return localizeDigits(`${sign}${numStr}`, lang);
    }
  }

  return localizeDigits(val, lang);
}

export interface FormatCurrencyOptions {
  showSign?: boolean;
  useGrouping?: boolean;
  decimals?: number;
}

export function formatCurrency(
  val: number | string,
  lang: Language,
  options?: FormatCurrencyOptions
): string {
  if (val === null || val === undefined) return '';
  const ascii = toAsciiDigits(val).replace(/[৳,\s]/g, '').trim();
  if (!ascii) return '';
  const parsed = Number(ascii);
  if (Number.isNaN(parsed) || !Number.isFinite(parsed)) {
    return localizeDigits(String(val), lang);
  }

  const sign = parsed < 0 ? '-' : options?.showSign && parsed > 0 ? '+' : '';
  const absVal = Math.abs(parsed);
  let numStr =
    typeof options?.decimals === 'number' ? absVal.toFixed(options.decimals) : String(absVal);
  if (options?.useGrouping) {
    numStr = addThousandsCommas(numStr, lang);
  }
  return `${sign}৳${localizeDigits(numStr, lang)}`;
}

export function formatTemperature(val: number | string, lang: Language): string {
  if (val === null || val === undefined) return '';
  let str = toAsciiDigits(val).trim();
  if (!str) return '';
  str = str.replace(/[°℃]+\s*[cC]?$/u, '').trim();
  if (!str) return '';
  return `${localizeDigits(str, lang)}°C`;
}

export interface FormatPercentageOptions {
  showSign?: boolean;
  decimals?: number;
}

export function formatPercentage(
  val: number | string,
  lang: Language,
  options?: FormatPercentageOptions
): string {
  if (val === null || val === undefined) return '';
  const ascii = toAsciiDigits(val).replace(/[%,\s]/g, '').trim();
  if (!ascii) return '';
  const parsed = Number(ascii);
  if (Number.isNaN(parsed) || !Number.isFinite(parsed)) {
    return `${localizeDigits(ascii, lang)}%`;
  }

  const sign = parsed < 0 ? '-' : options?.showSign && parsed > 0 ? '+' : '';
  const absVal = Math.abs(parsed);
  const numStr =
    typeof options?.decimals === 'number' ? absVal.toFixed(options.decimals) : String(absVal);
  return `${sign}${localizeDigits(numStr, lang)}%`;
}

export function formatDate(val: string, lang: Language): string {
  if (!val) return '';
  return localizeDigits(val.trim(), lang);
}

