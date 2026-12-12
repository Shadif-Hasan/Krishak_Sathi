import type { Language } from '../types';

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MONTHS_BN_FULL = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

const MONTHS_BN_SHORT = [
  'জানু',
  'ফেব্রু',
  'মার্চ',
  'এপ্রি',
  'মে',
  'জুন',
  'জুলা',
  'আগ',
  'সেপ্টে',
  'অক্টো',
  'নভে',
  'ডিসে',
];

export function getLocalDateWithOffset(offsetDays = 0): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays);
}

export function getRelativeIsoDate(offsetDays = 0): string {
  const d = getLocalDateWithOffset(offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getForecastDateLabel(offsetDays: number, lang: Language): string {
  const d = getLocalDateWithOffset(offsetDays);
  const dayNum = d.getDate();
  const monthIdx = d.getMonth();
  if (lang === 'bn') {
    return `${dayNum} ${MONTHS_BN_FULL[monthIdx]}`;
  }
  return `${String(dayNum).padStart(2, '0')} ${MONTHS_EN[monthIdx]}`;
}

export function getForecastWeekdayIndex(offsetDays = 0): number {
  return getLocalDateWithOffset(offsetDays).getDay();
}

export function getShortChartDateLabel(offsetDays: number, lang: Language): string {
  const d = getLocalDateWithOffset(offsetDays);
  const dayNum = d.getDate();
  const monthIdx = d.getMonth();
  if (lang === 'bn') {
    return `${dayNum} ${MONTHS_BN_SHORT[monthIdx]}`;
  }
  return `${dayNum} ${MONTHS_EN[monthIdx]}`;
}
