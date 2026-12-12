export type Language = 'bn' | 'en';

export type UserRole = 'farmer' | 'admin' | 'officer';

export type PageRoute =
  | '/'
  | '/weather'
  | '/market-prices'
  | '/crops'
  | '/advice'
  | '/contact'
  | '/admin-login'
  | '/officer-login'
  | '/admin-dashboard'
  | '/officer-dashboard';

export interface District {
  id: string;
  nameBn: string;
  nameEn: string;
}

export interface Division {
  id: string;
  nameBn: string;
  nameEn: string;
  districts: District[];
}

export interface FlatDistrict extends District {
  divisionId: string;
  divisionBn: string;
  divisionEn: string;
}

export interface WeatherCondition {
  id: string;
  icon: string;
  bn: string;
  en: string;
}

export interface ForecastDay {
  dayIndex: number;
  dateBn: string;
  dateEn: string;
  weekdayBn: string;
  weekdayEn: string;
  conditionId: string;
  icon: string;
  conditionBn: string;
  conditionEn: string;
  maxTemp: number;
  minTemp: number;
  rainProb: number;
  rainfall: number;
  wind: number;
}

export interface WeatherData {
  temp: number;
  maxTemp: number;
  minTemp: number;
  rainProb: number;
  rainfall: number;
  wind: number;
  conditionId: string;
  alertBn: string;
  alertEn: string;
  forecast: ForecastDay[];
}

export type PriceCategory = 'growers' | 'wholesale' | 'retail';
export type ProductCategory = 'grain' | 'vegetable' | 'spice' | 'oilseed' | 'fiber';

export interface MarketPrice {
  id: string;
  productId: string;
  productBn: string;
  productEn: string;
  productCategory: ProductCategory;
  category: PriceCategory;
  price: number;
  prevPrice: number;
  unitBn: string;
  unitEn: string;
  districtId: string;
  marketBn: string;
  marketEn: string;
  date: string;
  image?: string;
  illustration?: 'maize' | 'jute' | 'mustard' | 'wheat' | 'lentil' | 'rice' | 'potato' | 'onion' | 'vegetables' | 'mango';
  history7Days: number[];
}

export type CropCategory = 'rice' | 'vegetables' | 'fruits' | 'pulses' | 'oilseeds' | 'cereals' | 'other';

export interface CropInfo {
  id: string;
  category: CropCategory;
  categoryBn: string;
  categoryEn: string;
  nameBn: string;
  nameEn: string;
  image?: string;
  illustration?: 'maize' | 'jute' | 'mustard' | 'wheat' | 'lentil' | 'rice' | 'potato' | 'onion' | 'vegetables' | 'mango';
  shortBn: string;
  shortEn: string;
  seasonBn: string;
  seasonEn: string;
  soilBn: string;
  soilEn: string;
  landPrepBn: string;
  landPrepEn: string;
  seedBn: string;
  seedEn: string;
  cultivationBn: string;
  cultivationEn: string;
  fertilizerBn: string;
  fertilizerEn: string;
  irrigationBn: string;
  irrigationEn: string;
  pestBn: string;
  pestEn: string;
  harvestBn: string;
  harvestEn: string;
}

export type AdviceCategory =
  | 'rice'
  | 'vegetables'
  | 'fruits'
  | 'fertilizer'
  | 'irrigation'
  | 'pest'
  | 'disease'
  | 'seasonal'
  | 'harvest';

export interface AdviceItem {
  id: string;
  category: AdviceCategory;
  categoryBn: string;
  categoryEn: string;
  icon: string;
  titleBn: string;
  titleEn: string;
  shortBn: string;
  shortEn: string;
  cropBn: string;
  cropEn: string;
  seasonBn: string;
  seasonEn: string;
  date: string;
  status: 'published' | 'draft';
  sourceBn: string;
  sourceEn: string;
  explanationBn: string;
  explanationEn: string;
  stepsBn: string[];
  stepsEn: string[];
  precautionsBn: string;
  precautionsEn: string;
}

export type NotificationCategory = 'weather' | 'market' | 'advice' | 'update';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  icon: string;
  districtId: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  date: string;
  read: boolean;
}

export type PermissionAction =
  | 'view_dashboard'
  | 'view_weather'
  | 'manage_weather'
  | 'view_market_prices'
  | 'manage_market_prices'
  | 'delete_market_prices'
  | 'view_crops'
  | 'manage_crops'
  | 'view_advice'
  | 'manage_advice'
  | 'delete_advice'
  | 'manage_notifications'
  | 'manage_settings';

export interface ToastItem {
  id: string;
  message: string;
  isError?: boolean;
}
