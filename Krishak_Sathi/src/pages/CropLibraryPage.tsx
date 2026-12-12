import React, { useMemo, useState } from 'react';
import { CropMedia } from '../components/CropMedia';
import { useApp } from '../context/AppContext';
import type { CropInfo } from '../types';

const CROP_CATEGORIES: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'সকল ফসল (All)' },
  { id: 'rice', label: 'ধান (Rice)' },
  { id: 'vegetables', label: 'সবজি (Vegetables)' },
  { id: 'fruits', label: 'ফল (Fruits)' },
  { id: 'pulses', label: 'ডাল (Pulses)' },
  { id: 'oilseeds', label: 'তেলবীজ (Oilseeds)' },
  { id: 'cereals', label: 'দানাশস্য (Cereals)' },
  { id: 'other', label: 'অন্যান্য (Other)' },
];

export const CropLibraryPage: React.FC = () => {
  const { lang, t, fn, crops } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<CropInfo | null>(null);

  const filteredCrops = useMemo(() => {
    const q = search.trim().toLowerCase();
    return crops.filter((c) => {
      const matchCat = activeCategory === 'all' || c.category === activeCategory;
      const matchSearch =
        !q ||
        c.nameBn.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.shortBn.toLowerCase().includes(q) ||
        c.shortEn.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [crops, activeCategory, search]);

  const sections = selectedCrop
    ? [
        {
          label: t('cropSeason'),
          val: lang === 'bn' ? selectedCrop.seasonBn : selectedCrop.seasonEn,
        },
        {
          label: t('cropSoil'),
          val: lang === 'bn' ? selectedCrop.soilBn : selectedCrop.soilEn,
        },
        {
          label: t('cropLandPrep'),
          val: lang === 'bn' ? selectedCrop.landPrepBn : selectedCrop.landPrepEn,
        },
        {
          label: t('cropSeed'),
          val: lang === 'bn' ? selectedCrop.seedBn : selectedCrop.seedEn,
        },
        {
          label: t('cropCultivation'),
          val: lang === 'bn' ? selectedCrop.cultivationBn : selectedCrop.cultivationEn,
        },
        {
          label: t('cropFertilizer'),
          val: lang === 'bn' ? selectedCrop.fertilizerBn : selectedCrop.fertilizerEn,
        },
        {
          label: t('cropIrrigation'),
          val: lang === 'bn' ? selectedCrop.irrigationBn : selectedCrop.irrigationEn,
        },
        {
          label: t('cropPest'),
          val: lang === 'bn' ? selectedCrop.pestBn : selectedCrop.pestEn,
        },
        {
          label: t('cropHarvest'),
          val: lang === 'bn' ? selectedCrop.harvestBn : selectedCrop.harvestEn,
        },
      ]
    : [];

  return (
    <>
      <div className="page-banner">
        <h2 className="page-title">{t('cropPageTitle')}</h2>
        <input
          type="text"
          className="form-control"
          style={{ maxWidth: '300px' }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('searchCropPlaceholder')}
        />
      </div>

      <div className="category-pills">
        {CROP_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`cat-pill ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="cards-grid-3">
        {filteredCrops.length === 0 ? (
          <div
            className="card"
            style={{ gridColumn: '1/-1', textAlign: 'center', padding: '36px' }}
          >
            {lang === 'bn' ? 'কোনো ফসলের তথ্য পাওয়া যায়নি।' : 'No crops found.'}
          </div>
        ) : (
          filteredCrops.map((c) => (
            <div key={c.id} className="crop-card">
              <CropMedia
                image={c.image}
                illustration={c.illustration}
                alt={lang === 'bn' ? c.nameBn : c.nameEn}
                height={175}
              />
              <div className="crop-card-body">
                <div>
                  <span className="badge badge-green">
                    {lang === 'bn' ? c.categoryBn : c.categoryEn}
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700 }}>
                    {lang === 'bn' ? c.nameBn : c.nameEn}
                  </h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {lang === 'bn' ? c.nameEn : c.nameBn}
                  </div>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1 }}>
                  {fn(lang === 'bn' ? c.shortBn : c.shortEn)}
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedCrop(c)}
                >
                  {t('viewDetails')}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Crop Detail Modal */}
      {selectedCrop && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedCrop(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {lang === 'bn'
                  ? `${selectedCrop.nameBn} (${selectedCrop.nameEn})`
                  : `${selectedCrop.nameEn} (${selectedCrop.nameBn})`}
              </h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedCrop(null)}
                aria-label={t('close')}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <CropMedia
                image={selectedCrop.image}
                illustration={selectedCrop.illustration}
                alt={selectedCrop.nameEn}
                height={220}
                borderRadius="12px"
              />
              <p style={{ marginTop: '14px', marginBottom: '16px', fontSize: '1rem' }}>
                {fn(lang === 'bn' ? selectedCrop.shortBn : selectedCrop.shortEn)}
              </p>
              <div className="detail-section-list">
                {sections.map((s) => (
                  <div key={s.label} className="detail-block">
                    <h4>{s.label}</h4>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      {fn(s.val)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
