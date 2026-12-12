import React, { useEffect, useState } from 'react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface CropMediaProps {
  image?: string;
  illustration?: string;
  alt: string;
  height?: number;
  className?: string;
  borderRadius?: string;
}

const ILLUSTRATION_PALETTES: Record<
  string,
  { bg: string; accent: string; labelBn: string; svg: React.ReactNode }
> = {
  maize: {
    bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 55%, #D97706 100%)',
    accent: '#92400E',
    labelBn: 'ভুট্টা',
    svg: (
      <svg viewBox="0 0 120 90" className="w-20 h-16 drop-shadow-sm" fill="none">
        <path d="M55 78 C45 56 46 32 60 14 C74 32 75 56 65 78 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
        <path d="M52 28 H68 M50 40 H70 M50 52 H70 M52 64 H68" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        <path d="M56 20 V72 M64 20 V72" stroke="#B45309" strokeWidth="1.5" strokeDasharray="3 4" />
        <path d="M55 78 C36 72 28 54 34 38 C42 46 48 62 55 78 Z" fill="#15803D" stroke="#0F3823" strokeWidth="2" />
        <path d="M65 78 C84 72 92 54 86 38 C78 46 72 62 65 78 Z" fill="#16A34A" stroke="#0F3823" strokeWidth="2" />
      </svg>
    ),
  },
  jute: {
    bg: 'linear-gradient(135deg, #ECFDF5 0%, #A7F3D0 55%, #059669 100%)',
    accent: '#064E3B',
    labelBn: 'সোনালী আঁশ পাট',
    svg: (
      <svg viewBox="0 0 120 90" className="w-20 h-16 drop-shadow-sm" fill="none">
        <path d="M60 80 V14" stroke="#065F46" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M44 80 V24" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
        <path d="M76 80 V24" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
        <path d="M60 28 C46 22 40 30 50 38 Z" fill="#10B981" stroke="#064E3B" strokeWidth="1.8" />
        <path d="M60 44 C74 38 80 46 70 54 Z" fill="#34D399" stroke="#064E3B" strokeWidth="1.8" />
        <path d="M44 42 C30 36 26 44 36 52 Z" fill="#10B981" stroke="#064E3B" strokeWidth="1.8" />
        <path d="M76 34 C90 28 94 36 84 44 Z" fill="#10B981" stroke="#064E3B" strokeWidth="1.8" />
      </svg>
    ),
  },
  mustard: {
    bg: 'linear-gradient(135deg, #FEFCE8 0%, #FEF08A 55%, #CA8A04 100%)',
    accent: '#713F12',
    labelBn: 'সরিষা',
    svg: (
      <svg viewBox="0 0 120 90" className="w-20 h-16 drop-shadow-sm" fill="none">
        <path d="M60 80 V26 M60 54 L42 36 M60 48 L78 32" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="24" r="7" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
        <circle cx="42" cy="34" r="6" fill="#FDE047" stroke="#854D0E" strokeWidth="2" />
        <circle cx="78" cy="30" r="6" fill="#FDE047" stroke="#854D0E" strokeWidth="2" />
        <circle cx="52" cy="18" r="5" fill="#FEF08A" stroke="#854D0E" strokeWidth="1.8" />
        <circle cx="69" cy="18" r="5" fill="#FEF08A" stroke="#854D0E" strokeWidth="1.8" />
      </svg>
    ),
  },
  wheat: {
    bg: 'linear-gradient(135deg, #FFFBEB 0%, #FDE68A 60%, #B45309 100%)',
    accent: '#78350F',
    labelBn: 'গম',
    svg: (
      <svg viewBox="0 0 120 90" className="w-20 h-16 drop-shadow-sm" fill="none">
        <path d="M60 80 V20" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        {[24, 34, 44, 54].map((y) => (
          <g key={y}>
            <ellipse cx="52" cy={y} rx="6" ry="4" transform={`rotate(-30 52 ${y})`} fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
            <ellipse cx="68" cy={y} rx="6" ry="4" transform={`rotate(30 68 ${y})`} fill="#FBBF24" stroke="#78350F" strokeWidth="1.8" />
          </g>
        ))}
        <ellipse cx="60" cy="16" rx="4" ry="7" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
      </svg>
    ),
  },
  lentil: {
    bg: 'linear-gradient(135deg, #FFF7ED 0%, #FED7AA 55%, #C2410C 100%)',
    accent: '#7C2D12',
    labelBn: 'মসুর ডাল',
    svg: (
      <svg viewBox="0 0 120 90" className="w-20 h-16 drop-shadow-sm" fill="none">
        <circle cx="46" cy="48" r="14" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
        <circle cx="72" cy="44" r="14" fill="#F97316" stroke="#7C2D12" strokeWidth="2.5" />
        <circle cx="58" cy="60" r="13" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.5" />
        <path d="M40 46 Q46 40 52 46" stroke="#FFEDD5" strokeWidth="2" strokeLinecap="round" />
        <path d="M66 42 Q72 36 78 42" stroke="#FFEDD5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
};

export const CropMedia: React.FC<CropMediaProps> = ({
  image,
  illustration,
  alt,
  height = 150,
  className = '',
  borderRadius,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedSrc = resolveAssetUrl(image);

  useEffect(() => {
    setImgFailed(false);
  }, [resolvedSrc]);

  if (resolvedSrc && !imgFailed) {
    return (
      <img
        src={resolvedSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={className}
        style={{
          width: '100%',
          height: `${height}px`,
          objectFit: 'cover',
          borderRadius,
        }}
      />
    );
  }

  const key = illustration && ILLUSTRATION_PALETTES[illustration] ? illustration : 'wheat';
  const palette = ILLUSTRATION_PALETTES[key];

  return (
    <div
      role="img"
      aria-label={alt}
      className={className}
      style={{
        width: '100%',
        height: `${height}px`,
        background: palette.bg,
        borderRadius,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {palette.svg}
    </div>
  );
};
