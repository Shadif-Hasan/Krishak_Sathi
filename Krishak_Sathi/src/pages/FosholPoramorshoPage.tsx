import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { AdviceItem } from '../types';

const ADVICE_CATEGORIES: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'সকল পরামর্শ (All)' },
  { id: 'rice', label: 'ধান চাষ' },
  { id: 'vegetables', label: 'সবজি চাষ' },
  { id: 'fruits', label: 'ফল চাষ' },
  { id: 'fertilizer', label: 'সার ব্যবস্থাপনা' },
  { id: 'irrigation', label: 'সেচ ব্যবস্থাপনা' },
  { id: 'pest', label: 'পোকামাকড় দমন' },
  { id: 'disease', label: 'রোগ প্রতিরোধ' },
  { id: 'seasonal', label: 'মৌসুমি কৃষি পরামর্শ' },
  { id: 'harvest', label: 'ফসল সংগ্রহ' },
];

export const FosholPoramorshoPage: React.FC = () => {
  const { lang, t, fn, fd, advice } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedAdvice, setSelectedAdvice] = useState<AdviceItem | null>(null);

  const filteredAdvice = useMemo(() => {
    const q = search.trim().toLowerCase();
    return advice.filter((a) => {
      if (a.status === 'draft') return false;
      const matchCat = activeCategory === 'all' || a.category === activeCategory;
      const matchSearch =
        !q ||
        a.titleBn.toLowerCase().includes(q) ||
        a.titleEn.toLowerCase().includes(q) ||
        a.shortBn.toLowerCase().includes(q) ||
        a.shortEn.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [advice, activeCategory, search]);

  const steps = selectedAdvice
    ? lang === 'bn'
      ? selectedAdvice.stepsBn
      : selectedAdvice.stepsEn
    : [];

  return (
    <>
      <div className="page-banner">
        <h2 className="page-title">{t('advicePageTitle')}</h2>
        <input
          type="text"
          className="form-control"
          style={{ maxWidth: '300px' }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('searchAdvicePlaceholder')}
        />
      </div>

      <div className="category-pills">
        {ADVICE_CATEGORIES.map((cat) => (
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
        {filteredAdvice.length === 0 ? (
          <div
            className="card"
            style={{ gridColumn: '1/-1', textAlign: 'center', padding: '36px' }}
          >
            {lang === 'bn' ? 'কোনো পরামর্শ পাওয়া যায়নি।' : 'No farming advice found.'}
          </div>
        ) : (
          filteredAdvice.map((a) => (
            <div
              key={a.id}
              className="card card-hover"
              style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <span className="badge badge-green">
                  {a.icon || '🌱'} {lang === 'bn' ? a.categoryBn : a.categoryEn}
                </span>
                <span
                  style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
                  className="tabular-nums"
                >
                  📅 <span className="num-display">{fd(a.date)}</span>
                </span>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                {fn(lang === 'bn' ? a.titleBn : a.titleEn)}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1 }}>
                {fn(lang === 'bn' ? a.shortBn : a.shortEn)}
              </p>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                🌾 {lang === 'bn' ? a.cropBn : a.cropEn} •{' '}
                {fn(lang === 'bn' ? a.seasonBn : a.seasonEn)}
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setSelectedAdvice(a)}
              >
                {t('viewDetails')}
              </button>
            </div>
          ))
        )}
      </div>

      {/* Advice Detail Modal */}
      {selectedAdvice && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedAdvice(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {fn(lang === 'bn' ? selectedAdvice.titleBn : selectedAdvice.titleEn)}
              </h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedAdvice(null)}
                aria-label={t('close')}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  flexWrap: 'wrap',
                  marginBottom: '14px',
                }}
              >
                <span className="badge badge-green">
                  {selectedAdvice.icon || '🌱'}{' '}
                  {lang === 'bn' ? selectedAdvice.categoryBn : selectedAdvice.categoryEn}
                </span>
                <span className="badge badge-yellow">
                  🌾 {lang === 'bn' ? selectedAdvice.cropBn : selectedAdvice.cropEn}
                </span>
                <span className="badge badge-neutral tabular-nums">
                  📅 <span className="num-display">{fd(selectedAdvice.date)}</span>
                </span>
              </div>

              <p style={{ fontSize: '1rem', marginBottom: '16px' }}>
                {fn(lang === 'bn' ? selectedAdvice.explanationBn : selectedAdvice.explanationEn)}
              </p>

              <div className="detail-section-list">
                <div className="detail-block">
                  <h4>{t('adviceSteps')}</h4>
                  <ol
                    style={{
                      paddingLeft: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      marginTop: '6px',
                      listStyleType: 'decimal',
                    }}
                  >
                    {(steps || []).map((st, idx) => (
                      <li key={idx}>{fn(st)}</li>
                    ))}
                  </ol>
                </div>

                <div
                  className="detail-block"
                  style={{
                    background: 'var(--warning-light)',
                    borderColor: '#F5CE7A',
                  }}
                >
                  <h4>⚠️ {t('advicePrecautions')}</h4>
                  <p>
                    {fn(
                      lang === 'bn' ? selectedAdvice.precautionsBn : selectedAdvice.precautionsEn
                    )}
                  </p>
                </div>

                <div className="detail-block">
                  <h4>
                    {t('adviceSeason')} &amp; {t('adviceSource')}
                  </h4>
                  <p>
                    {fn(lang === 'bn' ? selectedAdvice.seasonBn : selectedAdvice.seasonEn)} —{' '}
                    {lang === 'bn' ? selectedAdvice.sourceBn : selectedAdvice.sourceEn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
