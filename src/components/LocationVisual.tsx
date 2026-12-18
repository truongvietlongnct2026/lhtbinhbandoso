import { useState } from 'react';
import type { IllustrationType, LocationCategory } from '../data/locations';

interface LocationVisualProps {
  imageUrl?: string;
  alt: string;
  illustrationType: IllustrationType;
  category: LocationCategory;
  shortCode: string;
  compact?: boolean;
}

/**
 * Hiển thị ảnh thật (nếu người dùng đã điền `imageUrl` hợp lệ)
 * hoặc tự động hiển thị hình minh họa đồ họa kiến trúc sạch đẹp theo đúng loại khu vực.
 */
export function LocationVisual({
  imageUrl,
  alt,
  illustrationType,
  category,
  shortCode,
  compact = false,
}: LocationVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${compact ? '' : 'rounded-xl'}`}
      />
    );
  }

  // Bảng màu nền đồng bộ với sơ đồ mặt bằng THPT Bình Sơn
  const paletteByCategory: Record<LocationCategory, { bg: string; primary: string; secondary: string; line: string }> = {
    'hoc-tap': {
      bg: 'from-[#e8f7ee] via-[#f2fbf5] to-[#dbeee2]',
      primary: '#16a34a',
      secondary: '#0284c7',
      line: '#86efac',
    },
    'the-thao': {
      bg: 'from-[#fff2e8] via-[#fff8f2] to-[#fde5d3]',
      primary: '#ea580c',
      secondary: '#16a34a',
      line: '#fdba74',
    },
    'hanh-chinh': {
      bg: 'from-[#e8f4fc] via-[#f2f9fe] to-[#d9ecfa]',
      primary: '#0284c7',
      secondary: '#0369a1',
      line: '#7dd3fc',
    },
    'tien-ich': {
      bg: 'from-[#eef2f6] via-[#f8fafc] to-[#e2e8f0]',
      primary: '#475569',
      secondary: '#0284c7',
      line: '#cbd5e1',
    },
  };

  const p = paletteByCategory[category];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${p.bg} flex items-center justify-center select-none`}
      role="img"
      aria-label={`Hình minh họa: ${alt}`}
    >
      <svg
        viewBox="0 0 400 220"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Lưới kiến trúc nhẹ */}
        <defs>
          <pattern id={`grid-${illustrationType}-${shortCode}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={p.line} strokeOpacity="0.45" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="220" fill={`url(#grid-${illustrationType}-${shortCode})`} />

        {/* Minh họa đặc thù theo loại khu vực */}
        {illustrationType === 'pool' && (
          <g>
            <rect x="44" y="42" width="312" height="136" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="58" y="56" width="284" height="108" rx="8" fill="#bae6fd" />
            <line x1="58" y1="83" x2="342" y2="83" stroke="#0284c7" strokeWidth="2" strokeDasharray="10 6" />
            <line x1="58" y1="110" x2="342" y2="110" stroke="#0284c7" strokeWidth="2" strokeDasharray="10 6" />
            <line x1="58" y1="137" x2="342" y2="137" stroke="#0284c7" strokeWidth="2" strokeDasharray="10 6" />
            <path d="M84 96 q14 -8 28 0 t28 0" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M242 124 q14 -8 28 0 t28 0" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {illustrationType === 'football' && (
          <g>
            <rect x="48" y="34" width="304" height="152" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
            <line x1="200" y1="34" x2="200" y2="186" stroke="#ffffff" strokeWidth="3" />
            <circle cx="200" cy="110" r="28" fill="none" stroke="#ffffff" strokeWidth="3" />
            <circle cx="200" cy="110" r="3.5" fill="#16a34a" />
            <rect x="48" y="72" width="44" height="76" fill="none" stroke="#ffffff" strokeWidth="3" />
            <rect x="308" y="72" width="44" height="76" fill="none" stroke="#ffffff" strokeWidth="3" />
            <rect x="48" y="92" width="16" height="36" fill="none" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="336" y="92" width="16" height="36" fill="none" stroke="#ffffff" strokeWidth="2.5" />
          </g>
        )}

        {illustrationType === 'gym' && (
          <g>
            <path d="M52 178 L52 94 L200 36 L348 94 L348 178 Z" fill="#ffffff" stroke="#16a34a" strokeWidth="2.5" />
            <path d="M72 178 L72 104 L200 54 L328 104 L328 178" fill="#f0fdf4" stroke="#86efac" strokeWidth="2" />
            <rect x="116" y="122" width="168" height="44" rx="4" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
            <line x1="200" y1="122" x2="200" y2="166" stroke="#ea580c" strokeWidth="2" />
            <circle cx="200" cy="144" r="10" fill="none" stroke="#ffffff" strokeWidth="2" />
          </g>
        )}

        {illustrationType === 'stage' && (
          <g>
            <rect x="56" y="118" width="288" height="58" rx="8" fill="#ea580c" />
            <rect x="72" y="54" width="256" height="64" rx="6" fill="#ffffff" stroke="#ea580c" strokeWidth="2.5" />
            <path d="M72 54 Q136 86 200 54 Q264 86 328 54" fill="#fed7aa" fillOpacity="0.65" />
            <polygon points="122,54 156,118 96,118" fill="#fb923c" fillOpacity="0.22" />
            <polygon points="278,54 304,118 244,118" fill="#fb923c" fillOpacity="0.22" />
            <rect x="150" y="176" width="100" height="10" rx="2" fill="#c2410c" />
            <line x1="168" y1="150" x2="232" y2="150" stroke="#fed7aa" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {illustrationType === 'classroom' && (
          <g>
            <rect x="54" y="48" width="292" height="128" rx="10" fill="#ffffff" stroke="#16a34a" strokeWidth="2.5" />
            <rect x="54" y="48" width="292" height="22" rx="6" fill="#16a34a" />
            <rect x="78" y="88" width="52" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <rect x="142" y="88" width="52" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <rect x="206" y="88" width="52" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <rect x="270" y="88" width="52" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <line x1="54" y1="136" x2="346" y2="136" stroke="#bbf7d0" strokeWidth="2" />
            <rect x="174" y="142" width="52" height="34" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <rect x="86" y="146" width="60" height="16" rx="3" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
            <rect x="254" y="146" width="60" height="16" rx="3" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
          </g>
        )}

        {illustrationType === 'interactive' && (
          <g>
            <rect x="64" y="40" width="272" height="122" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="82" y="56" width="166" height="88" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <circle cx="136" cy="100" r="20" fill="#0284c7" fillOpacity="0.18" />
            <path d="M126 100 L146 100 M136 90 L136 110" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="172" y1="86" x2="230" y2="86" stroke="#0369a1" strokeWidth="3" strokeLinecap="round" />
            <line x1="172" y1="100" x2="220" y2="100" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="172" y1="114" x2="210" y2="114" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="262" y="64" width="56" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <rect x="262" y="102" width="56" height="28" rx="6" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.5" />
            <rect x="96" y="170" width="208" height="14" rx="7" fill="#16a34a" fillOpacity="0.25" />
          </g>
        )}

        {illustrationType === 'lab' && (
          <g>
            <rect x="52" y="42" width="138" height="136" rx="10" fill="#ffffff" stroke="#16a34a" strokeWidth="2.5" />
            <path d="M108 70 L108 98 L82 144 Q78 152 88 152 L152 152 Q162 152 158 144 L132 98 L132 70 Z" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />
            <line x1="102" y1="70" x2="138" y2="70" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
            <circle cx="114" cy="128" r="5" fill="#0284c7" />
            <circle cx="132" cy="138" r="4" fill="#ea580c" />
            <rect x="210" y="42" width="138" height="136" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="230" y="66" width="22" height="86" rx="3" fill="#0284c7" fillOpacity="0.85" />
            <rect x="256" y="76" width="20" height="76" rx="3" fill="#16a34a" fillOpacity="0.85" />
            <rect x="280" y="60" width="24" height="92" rx="3" fill="#ea580c" fillOpacity="0.8" />
            <rect x="308" y="82" width="20" height="70" rx="3" fill="#38bdf8" fillOpacity="0.9" />
            <line x1="226" y1="154" x2="334" y2="154" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {illustrationType === 'computer' && (
          <g>
            {[74, 158, 242].map((x) => (
              <g key={x}>
                <rect x={x} y="66" width="84" height="58" rx="6" fill="#0f172a" />
                <rect x={x + 6} y="72" width="72" height="44" rx="3" fill="#e0f2fe" />
                <line x1={x + 14} y1="86" x2={x + 56} y2="86" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
                <line x1={x + 14} y1="98" x2={x + 44} y2="98" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
                <rect x={x + 34} y="124" width="16" height="14" fill="#64748b" />
                <rect x={x + 18} y="138" width="48" height="6" rx="3" fill="#94a3b8" />
              </g>
            ))}
            <rect x="52" y="150" width="296" height="22" rx="6" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
          </g>
        )}

        {illustrationType === 'admin' && (
          <g>
            <rect x="76" y="64" width="248" height="114" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <polygon points="64,66 200,28 336,66" fill="#0284c7" />
            <rect x="176" y="122" width="48" height="56" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <rect x="98" y="88" width="54" height="28" rx="4" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="248" y="88" width="54" height="28" rx="4" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="98" y="128" width="54" height="28" rx="4" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="248" y="128" width="54" height="28" rx="4" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5" />
            <line x1="200" y1="28" x2="200" y2="10" stroke="#ea580c" strokeWidth="2.5" />
            <rect x="200" y="10" width="20" height="12" fill="#ea580c" />
          </g>
        )}

        {illustrationType === 'media' && (
          <g>
            <rect x="64" y="46" width="272" height="128" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="152" cy="110" r="38" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <circle cx="152" cy="110" r="18" fill="#0284c7" />
            <circle cx="158" cy="104" r="5" fill="#ffffff" />
            <rect x="212" y="74" width="96" height="18" rx="4" fill="#ea580c" fillOpacity="0.85" />
            <rect x="212" y="102" width="84" height="12" rx="4" fill="#bae6fd" />
            <rect x="212" y="122" width="68" height="12" rx="4" fill="#dcfce7" />
            <rect x="212" y="142" width="92" height="8" rx="4" fill="#e2e8f0" />
          </g>
        )}

        {illustrationType === 'hall' && (
          <g>
            <rect x="64" y="48" width="272" height="124" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="116" y="88" width="168" height="44" rx="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            {[136, 168, 200, 232, 264].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="72" r="9" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
                <circle cx={cx} cy="148" r="9" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
              </g>
            ))}
          </g>
        )}

        {illustrationType === 'parking' && (
          <g>
            <rect x="52" y="54" width="296" height="114" rx="10" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
            <line x1="52" y1="84" x2="348" y2="84" stroke="#cbd5e1" strokeWidth="2" />
            {[86, 128, 170, 212, 254, 296].map((x) => (
              <g key={x}>
                <line x1={x} y1="92" x2={x} y2="160" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 5" />
                <circle cx={x + 18} cy="126" r="10" fill="none" stroke="#0284c7" strokeWidth="2.5" />
              </g>
            ))}
          </g>
        )}

        {illustrationType === 'wc' && (
          <g>
            <rect x="74" y="48" width="114" height="124" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="212" y="48" width="114" height="124" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="131" cy="92" r="16" fill="#0284c7" />
            <path d="M107 148 Q131 114 155 148 Z" fill="#0284c7" />
            <circle cx="269" cy="92" r="16" fill="#475569" />
            <path d="M245 148 Q269 114 293 148 Z" fill="#475569" />
          </g>
        )}

        {illustrationType === 'gate' && (
          <g>
            <rect x="44" y="156" width="312" height="18" rx="4" fill="#e2e8f0" />
            <rect x="72" y="64" width="36" height="92" rx="4" fill="#0284c7" />
            <rect x="292" y="64" width="36" height="92" rx="4" fill="#0284c7" />
            <path d="M108 82 Q200 42 292 82 L292 104 Q200 66 108 104 Z" fill="#ea580c" />
            <polygon points="154,152 154,126 142,126 164,104 186,126 174,126 174,152" fill="#16a34a" fillOpacity="0.85" />
            <polygon points="226,152 226,126 214,126 236,104 258,126 246,126 246,152" fill="#16a34a" fillOpacity="0.85" />
          </g>
        )}
      </svg>

      {!compact && (
        <span className="absolute bottom-3 left-3 text-xs font-mono font-semibold text-slate-700 bg-white/90 px-2.5 py-1 rounded-md border border-slate-200/80">
          {shortCode}
        </span>
      )}
    </div>
  );
}
