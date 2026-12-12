import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getShortChartDateLabel } from '../utils/dateUtils';

interface PriceHistoryChartProps {
  series: number[];
  productName: string;
  unitLabel: string;
}

export const PriceHistoryChart: React.FC<PriceHistoryChartProps> = ({
  series,
  productName,
  unitLabel,
}) => {
  const { lang, fn, fc } = useApp();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const labels = Array.from({ length: 7 }, (_, i) => getShortChartDateLabel(i - 6, lang));

  const safeSeries = series.length === 7 ? series : [0, 0, 0, 0, 0, 0, 0];
  const rawMin = Math.min(...safeSeries);
  const rawMax = Math.max(...safeSeries);
  const pad = Math.max(2, Math.ceil((rawMax - rawMin) * 0.25) || Math.ceil(rawMax * 0.05) || 5);
  const minY = Math.max(0, rawMin - pad);
  const maxY = rawMax + pad;
  const rangeY = maxY - minY || 1;

  const width = 760;
  const height = 280;
  const margin = { top: 28, right: 32, bottom: 42, left: 86 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;

  const getX = (idx: number) => margin.left + (idx / 6) * plotW;
  const getY = (val: number) => margin.top + plotH - ((val - minY) / rangeY) * plotH;

  const points = safeSeries.map((val, idx) => ({
    x: getX(idx),
    y: getY(val),
    val,
    label: labels[idx],
  }));

  // Smooth cubic bezier path
  const linePath = points.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx1 = prev.x + (pt.x - prev.x) * 0.4;
    const cx2 = prev.x + (pt.x - prev.x) * 0.6;
    return `${acc} C ${cx1} ${prev.y}, ${cx2} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${margin.top + plotH} L ${points[0].x} ${margin.top + plotH} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const val = Math.round(minY + ratio * rangeY);
    return { val, y: getY(val) };
  });

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;
  const activeTooltipValue = activePoint
    ? `${fc(activePoint.val)} / ${fn(unitLabel)}`
    : '';
  const tooltipW = Math.max(188, activeTooltipValue.length * 9 + 36);
  const tooltipHalfW = Math.ceil(tooltipW / 2);

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '8px',
          fontSize: '0.88rem',
          fontWeight: 600,
          color: 'var(--text-secondary)',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: '28px',
            height: '4px',
            backgroundColor: '#1B6B3A',
            borderRadius: '2px',
          }}
        />
        <span>
          {productName} (৳ / {fn(unitLabel)})
        </span>
      </div>

      <div style={{ width: '100%', overflowX: 'auto', paddingBottom: '4px' }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{
            width: '100%',
            minWidth: '600px',
            height: '275px',
            display: 'block',
            overflow: 'visible',
            fontFamily:
              "'Plus Jakarta Sans', 'Noto Sans Bengali', 'Hind Siliguri', sans-serif",
          }}
          role="img"
          aria-label={`${productName} 7-day price chart`}
        >
          <defs>
            <linearGradient id="ksChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B6B3A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1B6B3A" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Labels */}
          {yTicks.map((tick, idx) => (
            <g key={idx}>
              <line
                x1={margin.left}
                y1={tick.y}
                x2={width - margin.right}
                y2={tick.y}
                stroke="#D2E4D7"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <text
                x={margin.left - 10}
                y={tick.y + 4}
                textAnchor="end"
                fontSize="12"
                fill="#5A7564"
                className="tabular-nums"
              >
                {fc(tick.val)}
              </text>
            </g>
          ))}

          {/* Vertical Grid Lines & X-Axis Labels */}
          {points.map((pt, idx) => (
            <g key={idx}>
              <line
                x1={pt.x}
                y1={margin.top}
                x2={pt.x}
                y2={margin.top + plotH}
                stroke={hoveredIdx === idx ? '#1B6B3A' : '#E7F0EA'}
                strokeWidth={hoveredIdx === idx ? 1.5 : 1}
              />
              <text
                x={pt.x}
                y={height - 12}
                textAnchor="middle"
                fontSize="12"
                fontWeight={hoveredIdx === idx ? 700 : 500}
                fill={hoveredIdx === idx ? '#132A1B' : '#5A7564'}
              >
                {fn(pt.label)}
              </text>
            </g>
          ))}

          {/* Area & Line */}
          <path d={areaPath} fill="url(#ksChartFill)" />
          <path d={linePath} fill="none" stroke="#1B6B3A" strokeWidth="3.2" strokeLinecap="round" />

          {/* Data Points & Interactive Hit Targets */}
          {points.map((pt, idx) => (
            <g
              key={idx}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx(hoveredIdx === idx ? null : idx)}
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={hoveredIdx === idx ? 7.5 : 5.5}
                fill="#F5B700"
                stroke="#1B6B3A"
                strokeWidth="2.5"
              />
              <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />
            </g>
          ))}

          {/* Tooltip */}
          {activePoint && (
            <g
              transform={`translate(${Math.min(
                Math.max(activePoint.x, margin.left + tooltipHalfW + 4),
                width - margin.right - tooltipHalfW - 4
              )}, ${Math.max(activePoint.y - 48, 8)})`}
            >
              <rect
                x={-tooltipHalfW}
                y="0"
                width={tooltipW}
                height="40"
                rx="8"
                fill="#0F3823"
                stroke="#F5B700"
                strokeWidth="1.5"
              />
              <text
                x="0"
                y="16"
                textAnchor="middle"
                fontSize="11"
                fill="#D2F0DC"
                fontWeight="600"
              >
                {fn(activePoint.label)}
              </text>
              <text
                x="0"
                y="32"
                textAnchor="middle"
                fontSize="12.5"
                fill="#F5B700"
                fontWeight="700"
                className="tabular-nums"
              >
                {activeTooltipValue}
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
