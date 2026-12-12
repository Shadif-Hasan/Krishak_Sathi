import type { Division, FlatDistrict } from '../types';

export const KRISHOK_DIVISIONS: Division[] = [
  {
    id: 'dhaka',
    nameBn: 'ঢাকা',
    nameEn: 'Dhaka',
    districts: [
      { id: 'dhaka', nameBn: 'ঢাকা', nameEn: 'Dhaka' },
      { id: 'faridpur', nameBn: 'ফরিদপুর', nameEn: 'Faridpur' },
      { id: 'gazipur', nameBn: 'গাজীপুর', nameEn: 'Gazipur' },
      { id: 'gopalganj', nameBn: 'গোপালগঞ্জ', nameEn: 'Gopalganj' },
      { id: 'kishoreganj', nameBn: 'কিশোরগঞ্জ', nameEn: 'Kishoreganj' },
      { id: 'madaripur', nameBn: 'মাদারীপুর', nameEn: 'Madaripur' },
      { id: 'manikganj', nameBn: 'মানিকগঞ্জ', nameEn: 'Manikganj' },
      { id: 'munshiganj', nameBn: 'মুন্সিগঞ্জ', nameEn: 'Munshiganj' },
      { id: 'narayanganj', nameBn: 'নারায়ণগঞ্জ', nameEn: 'Narayanganj' },
      { id: 'narsingdi', nameBn: 'নরসিংদী', nameEn: 'Narsingdi' },
      { id: 'rajbari', nameBn: 'রাজবাড়ী', nameEn: 'Rajbari' },
      { id: 'shariatpur', nameBn: 'শরীয়তপুর', nameEn: 'Shariatpur' },
      { id: 'tangail', nameBn: 'টাঙ্গাইল', nameEn: 'Tangail' },
    ],
  },
  {
    id: 'chattogram',
    nameBn: 'চট্টগ্রাম',
    nameEn: 'Chattogram',
    districts: [
      { id: 'bandarban', nameBn: 'বান্দরবান', nameEn: 'Bandarban' },
      { id: 'brahmanbaria', nameBn: 'ব্রাহ্মণবাড়িয়া', nameEn: 'Brahmanbaria' },
      { id: 'chandpur', nameBn: 'চাঁদপুর', nameEn: 'Chandpur' },
      { id: 'chattogram', nameBn: 'চট্টগ্রাম', nameEn: 'Chattogram' },
      { id: 'cumilla', nameBn: 'কুমিল্লা', nameEn: 'Cumilla' },
      { id: 'coxsbazar', nameBn: 'কক্সবাজার', nameEn: "Cox's Bazar" },
      { id: 'feni', nameBn: 'ফেনী', nameEn: 'Feni' },
      { id: 'khagrachari', nameBn: 'খাগড়াছড়ি', nameEn: 'Khagrachari' },
      { id: 'lakshmipur', nameBn: 'লক্ষ্মীপুর', nameEn: 'Lakshmipur' },
      { id: 'noakhali', nameBn: 'নোয়াখালী', nameEn: 'Noakhali' },
      { id: 'rangamati', nameBn: 'রাঙ্গামাটি', nameEn: 'Rangamati' },
    ],
  },
  {
    id: 'rajshahi',
    nameBn: 'রাজশাহী',
    nameEn: 'Rajshahi',
    districts: [
      { id: 'bogura', nameBn: 'বগুড়া', nameEn: 'Bogura' },
      { id: 'chapainawabganj', nameBn: 'চাঁপাইনবাবগঞ্জ', nameEn: 'Chapainawabganj' },
      { id: 'joypurhat', nameBn: 'জয়পুরহাট', nameEn: 'Joypurhat' },
      { id: 'naogaon', nameBn: 'নওগাঁ', nameEn: 'Naogaon' },
      { id: 'natore', nameBn: 'নাটোর', nameEn: 'Natore' },
      { id: 'pabna', nameBn: 'পাবনা', nameEn: 'Pabna' },
      { id: 'rajshahi', nameBn: 'রাজশাহী', nameEn: 'Rajshahi' },
      { id: 'sirajganj', nameBn: 'সিরাজগঞ্জ', nameEn: 'Sirajganj' },
    ],
  },
  {
    id: 'khulna',
    nameBn: 'খুলনা',
    nameEn: 'Khulna',
    districts: [
      { id: 'bagerhat', nameBn: 'বাগেরহাট', nameEn: 'Bagerhat' },
      { id: 'chuadanga', nameBn: 'চুয়াডাঙ্গা', nameEn: 'Chuadanga' },
      { id: 'jashore', nameBn: 'যশোর', nameEn: 'Jashore' },
      { id: 'jhenaidah', nameBn: 'ঝিনাইদহ', nameEn: 'Jhenaidah' },
      { id: 'khulna', nameBn: 'খুলনা', nameEn: 'Khulna' },
      { id: 'kushtia', nameBn: 'কুষ্টিয়া', nameEn: 'Kushtia' },
      { id: 'magura', nameBn: 'মাগুরা', nameEn: 'Magura' },
      { id: 'meherpur', nameBn: 'মেহেরপুর', nameEn: 'Meherpur' },
      { id: 'narail', nameBn: 'নড়াইল', nameEn: 'Narail' },
      { id: 'satkhira', nameBn: 'সাতক্ষীরা', nameEn: 'Satkhira' },
    ],
  },
  {
    id: 'barishal',
    nameBn: 'বরিশাল',
    nameEn: 'Barishal',
    districts: [
      { id: 'barguna', nameBn: 'বরগুনা', nameEn: 'Barguna' },
      { id: 'barishal', nameBn: 'বরিশাল', nameEn: 'Barishal' },
      { id: 'bhola', nameBn: 'ভোলা', nameEn: 'Bhola' },
      { id: 'jhalokathi', nameBn: 'ঝালকাঠি', nameEn: 'Jhalokathi' },
      { id: 'patuakhali', nameBn: 'পটুয়াখালী', nameEn: 'Patuakhali' },
      { id: 'pirojpur', nameBn: 'পিরোজপুর', nameEn: 'Pirojpur' },
    ],
  },
  {
    id: 'sylhet',
    nameBn: 'সিলেট',
    nameEn: 'Sylhet',
    districts: [
      { id: 'habiganj', nameBn: 'হবিগঞ্জ', nameEn: 'Habiganj' },
      { id: 'moulvibazar', nameBn: 'মৌলভীবাজার', nameEn: 'Moulvibazar' },
      { id: 'sunamganj', nameBn: 'সুনামগঞ্জ', nameEn: 'Sunamganj' },
      { id: 'sylhet', nameBn: 'সিলেট', nameEn: 'Sylhet' },
    ],
  },
  {
    id: 'rangpur',
    nameBn: 'রংপুর',
    nameEn: 'Rangpur',
    districts: [
      { id: 'dinajpur', nameBn: 'দিনাজপুর', nameEn: 'Dinajpur' },
      { id: 'gaibandha', nameBn: 'গাইবান্ধা', nameEn: 'Gaibandha' },
      { id: 'kurigram', nameBn: 'কুড়িগ্রাম', nameEn: 'Kurigram' },
      { id: 'lalmonirhat', nameBn: 'লালমনিরহাট', nameEn: 'Lalmonirhat' },
      { id: 'nilphamari', nameBn: 'নীলফামারী', nameEn: 'Nilphamari' },
      { id: 'panchagarh', nameBn: 'পঞ্চগড়', nameEn: 'Panchagarh' },
      { id: 'rangpur', nameBn: 'রংপুর', nameEn: 'Rangpur' },
      { id: 'thakurgaon', nameBn: 'ঠাকুরগাঁও', nameEn: 'Thakurgaon' },
    ],
  },
  {
    id: 'mymensingh',
    nameBn: 'ময়মনসিংহ',
    nameEn: 'Mymensingh',
    districts: [
      { id: 'jamalpur', nameBn: 'জামালপুর', nameEn: 'Jamalpur' },
      { id: 'mymensingh', nameBn: 'ময়মনসিংহ', nameEn: 'Mymensingh' },
      { id: 'netrokona', nameBn: 'নেত্রকোণা', nameEn: 'Netrokona' },
      { id: 'sherpur', nameBn: 'শেরপুর', nameEn: 'Sherpur' },
    ],
  },
];

export const ALL_DISTRICTS: FlatDistrict[] = KRISHOK_DIVISIONS.flatMap((div) =>
  div.districts.map((dist) => ({
    ...dist,
    divisionId: div.id,
    divisionBn: div.nameBn,
    divisionEn: div.nameEn,
  }))
);

export function getDistrictObj(id: string): FlatDistrict {
  return ALL_DISTRICTS.find((d) => d.id === id) || ALL_DISTRICTS[0];
}
