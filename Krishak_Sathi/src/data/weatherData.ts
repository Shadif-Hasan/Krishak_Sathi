import type { ForecastDay, WeatherCondition, WeatherData } from '../types';
import { getForecastDateLabel, getForecastWeekdayIndex } from '../utils/dateUtils';

export const WEATHER_CONDITIONS: WeatherCondition[] = [
  { id: 'sunny', icon: '☀️', bn: 'রোদ্রোজ্জ্বল', en: 'Sunny' },
  { id: 'partly_cloudy', icon: '⛅', bn: 'আংশিক মেঘলা', en: 'Partly Cloudy' },
  { id: 'light_rain', icon: '🌦️', bn: 'হালকা বৃষ্টির সম্ভাবনা', en: 'Light Rain Possible' },
  { id: 'cloudy', icon: '☁️', bn: 'মেঘলা আকাশ', en: 'Cloudy' },
  { id: 'rainy', icon: '🌧️', bn: 'মাঝারি বৃষ্টি', en: 'Moderate Rain' },
];

export const WEEKDAYS_BN = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
export const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

type BaseWeatherProfile = Omit<WeatherData, 'forecast'>;

export const DEFAULT_DISTRICT_WEATHER: Record<string, BaseWeatherProfile> = {
  bogura: {
    temp: 25,
    maxTemp: 28,
    minTemp: 16,
    rainProb: 10,
    rainfall: 0,
    wind: 9,
    conditionId: 'sunny',
    alertBn: 'আগামী ৩ দিন শুষ্ক আবহাওয়া থাকবে। আলু ও সরিষা ক্ষেতে পরিমিত সেচ দিন।',
    alertEn: 'Dry weather expected for the next 3 days. Apply moderate irrigation to potato and mustard fields.',
  },
  dhaka: {
    temp: 26,
    maxTemp: 29,
    minTemp: 18,
    rainProb: 15,
    rainfall: 1,
    wind: 11,
    conditionId: 'partly_cloudy',
    alertBn: 'আংশিক মেঘলা আকাশ ও হালকা বাতাস। সবজি ক্ষেত পর্যবেক্ষণ করুন।',
    alertEn: 'Partly cloudy sky with light breeze. Monitor vegetable fields regularly.',
  },
  rajshahi: {
    temp: 24,
    maxTemp: 28,
    minTemp: 15,
    rainProb: 5,
    rainfall: 0,
    wind: 8,
    conditionId: 'sunny',
    alertBn: 'রাতের তাপমাত্রা কিছুটা কমতে পারে। গম ও ডাল ফসলে আগাছা পরিষ্কার রাখুন।',
    alertEn: 'Night temperatures may drop slightly. Keep wheat and pulse fields weed-free.',
  },
  sylhet: {
    temp: 23,
    maxTemp: 26,
    minTemp: 17,
    rainProb: 45,
    rainfall: 6,
    wind: 12,
    conditionId: 'light_rain',
    alertBn: 'হালকা বৃষ্টির সম্ভাবনা রয়েছে। নিচু জমির পানি নিষ্কাশনের ব্যবস্থা রাখুন।',
    alertEn: 'Light rain possible. Keep drainage channels clear in low-lying fields.',
  },
  chattogram: {
    temp: 27,
    maxTemp: 30,
    minTemp: 20,
    rainProb: 35,
    rainfall: 4,
    wind: 15,
    conditionId: 'partly_cloudy',
    alertBn: 'উপকূলীয় এলাকায় দমকা বাতাস বইতে পারে। কলা ও সবজি গাছে খুঁটি দিন।',
    alertEn: 'Gusty winds possible in coastal areas. Support banana and vegetable plants with stakes.',
  },
  khulna: {
    temp: 26,
    maxTemp: 29,
    minTemp: 18,
    rainProb: 20,
    rainfall: 1,
    wind: 13,
    conditionId: 'partly_cloudy',
    alertBn: 'মাটির লবণাক্ততা পর্যবেক্ষণ করে সেচ ব্যবস্থাপনা করুন।',
    alertEn: 'Manage irrigation carefully while monitoring soil salinity.',
  },
  barishal: {
    temp: 26,
    maxTemp: 28,
    minTemp: 19,
    rainProb: 30,
    rainfall: 3,
    wind: 14,
    conditionId: 'cloudy',
    alertBn: 'মেঘলা আবহাওয়া থাকতে পারে। আমন ধান কাটার পর নিরাপদ স্থানে শুকিয়ে নিন।',
    alertEn: 'Cloudy weather expected. Dry harvested Aman paddy in a covered place.',
  },
  rangpur: {
    temp: 22,
    maxTemp: 26,
    minTemp: 14,
    rainProb: 10,
    rainfall: 0,
    wind: 10,
    conditionId: 'sunny',
    alertBn: 'শীতকালীন কুয়াশা ও ঠান্ডা বাড়ছে। আলু ক্ষেতে নাবি ধসা রোগের সতর্কতা নিন।',
    alertEn: 'Winter fog and cold increasing. Take precautions against late blight in potato.',
  },
  mymensingh: {
    temp: 24,
    maxTemp: 27,
    minTemp: 16,
    rainProb: 20,
    rainfall: 1,
    wind: 9,
    conditionId: 'partly_cloudy',
    alertBn: 'বোরো ধানের বীজতলা তৈরির উপযুক্ত সময়। কুয়াশা থেকে চারা রক্ষা করুন।',
    alertEn: 'Ideal time for Boro paddy seedbeds. Protect seedlings from morning fog.',
  },
};

export function buildForecast(baseObj: BaseWeatherProfile, idStr: string): ForecastDay[] {
  let h = 0;
  for (let i = 0; i < idStr.length; i++) h += idStr.charCodeAt(i);
  const list: ForecastDay[] = [];
  for (let d = 0; d < 15; d++) {
    const offset = ((h + d * 7) % 5) - 2;
    const cIdx = (h + d * 3) % WEATHER_CONDITIONS.length;
    const cond = WEATHER_CONDITIONS[cIdx];
    const dMax = baseObj.maxTemp + offset;
    const dMin = baseObj.minTemp + Math.floor(offset / 2);
    const dRainProb =
      cond.id === 'sunny'
        ? 5
        : cond.id === 'partly_cloudy'
        ? 15
        : cond.id === 'cloudy'
        ? 30
        : cond.id === 'light_rain'
        ? 50
        : 75;
    const dRainfall =
      cond.id === 'sunny'
        ? 0
        : cond.id === 'partly_cloudy'
        ? 0
        : cond.id === 'cloudy'
        ? 2
        : cond.id === 'light_rain'
        ? 7
        : 16;
    const dWind = baseObj.wind + ((d + h) % 4) - 1;
    const weekdayIdx = getForecastWeekdayIndex(d);
    list.push({
      dayIndex: d + 1,
      dateBn: getForecastDateLabel(d, 'bn'),
      dateEn: getForecastDateLabel(d, 'en'),
      weekdayBn: WEEKDAYS_BN[weekdayIdx],
      weekdayEn: WEEKDAYS_EN[weekdayIdx],
      conditionId: cond.id,
      icon: cond.icon,
      conditionBn: cond.bn,
      conditionEn: cond.en,
      maxTemp: dMax,
      minTemp: dMin,
      rainProb: dRainProb,
      rainfall: dRainfall,
      wind: Math.max(5, dWind),
    });
  }
  return list;
}

export function getDeterministicDistrictWeather(
  districtId: string,
  overrides: Record<string, WeatherData> = {}
): WeatherData {
  if (overrides[districtId]) {
    const ov = overrides[districtId];
    return {
      ...ov,
      forecast: buildForecast(ov, districtId),
    };
  }

  if (DEFAULT_DISTRICT_WEATHER[districtId]) {
    const base = DEFAULT_DISTRICT_WEATHER[districtId];
    return { ...base, forecast: buildForecast(base, districtId) };
  }

  let hash = 0;
  for (let i = 0; i < districtId.length; i++) {
    hash = (hash * 31 + districtId.charCodeAt(i)) % 1000;
  }
  const condIndex = hash % WEATHER_CONDITIONS.length;
  const temp = 22 + (hash % 7);
  const maxTemp = temp + 3;
  const minTemp = temp - 8;
  const rainProb = [10, 15, 35, 25, 55][condIndex];
  const rainfall = [0, 1, 5, 2, 10][condIndex];
  const wind = 8 + (hash % 9);

  const base: BaseWeatherProfile = {
    temp,
    maxTemp,
    minTemp,
    rainProb,
    rainfall,
    wind,
    conditionId: WEATHER_CONDITIONS[condIndex].id,
    alertBn:
      rainProb >= 35
        ? 'আগামী ২৪ ঘন্টায় হালকা থেকে মাঝারি বৃষ্টির সম্ভাবনা আছে। ফসল সংরক্ষণে সতর্ক থাকুন।'
        : 'আবহাওয়া অনুকূলে রয়েছে। নিয়মিত সেচ ও আগাছা দমন চালিয়ে যান।',
    alertEn:
      rainProb >= 35
        ? 'Light to moderate rain possible in the next 24 hours. Protect harvested crops.'
        : 'Weather is favorable. Continue regular irrigation and weed management.',
  };

  return {
    ...base,
    forecast: buildForecast(base, districtId),
  };
}
