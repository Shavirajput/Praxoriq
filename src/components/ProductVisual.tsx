import React, { useState } from 'react';
import { Product } from '../data/products';

interface ProductVisualProps {
  product: Product;
  className?: string;
  surface?: 'light' | 'dark';
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = 'h-full w-full',
  surface = 'light',
}) => {
  const [imgError, setImgError] = useState(false);

  if (product.visualType === 'photo' && product.image && !imgError) {
    return (
      <div
        className={`relative overflow-hidden ${
          surface === 'light' ? 'bg-[#F5F7FA]' : 'bg-[#121827]'
        } ${className}`}
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  const bg = surface === 'light' ? '#F5F7FA' : '#121827';
  const floorShadow = surface === 'light' ? 'rgba(11,15,26,0.16)' : 'rgba(0,0,0,0.55)';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        role="img"
        aria-label={product.name}
      >
        <defs>
          <radialGradient id={`studio-${product.id}`} cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor={surface === 'light' ? '#FFFFFF' : '#1E2842'} />
            <stop offset="100%" stopColor={bg} />
          </radialGradient>
          <linearGradient id={`chassis-dark-${product.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A3347" />
            <stop offset="50%" stopColor="#141B2D" />
            <stop offset="100%" stopColor="#0B0F1A" />
          </linearGradient>
          <linearGradient id={`titanium-${product.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8E98A8" />
            <stop offset="45%" stopColor="#D3DAE4" />
            <stop offset="100%" stopColor="#7C8698" />
          </linearGradient>
          <linearGradient id={`accent-${product.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00A9FF" />
            <stop offset="100%" stopColor="#6B5BFF" />
          </linearGradient>
          <filter id={`soft-shadow-${product.id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="12" />
            <feOffset dx="0" dy="16" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.28" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="400" height="400" fill={`url(#studio-${product.id})`} />
        <ellipse cx="200" cy="316" rx="120" ry="18" fill={floorShadow} />

        {product.visualType === 'speaker' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="86" y="138" width="228" height="142" rx="28" fill={`url(#chassis-dark-${product.id})`} stroke="#455068" strokeWidth="2" />
            <rect x="98" y="150" width="204" height="118" rx="20" fill="#0F1524" stroke="#2C374F" strokeWidth="1.5" />
            {Array.from({ length: 7 }).map((_, row) =>
              Array.from({ length: 14 }).map((__, col) => (
                <circle key={`${row}-${col}`} cx={116 + col * 13} cy={168 + row * 13} r="2.1" fill="#2C374E" />
              )),
            )}
            <rect x="155" y="134" width="90" height="5" rx="2.5" fill={`url(#accent-${product.id})`} />
            <circle cx="152" cy="144" r="2.5" fill="#B3BAC6" />
            <circle cx="200" cy="144" r="3" fill="#00A9FF" />
            <circle cx="248" cy="144" r="2.5" fill="#B3BAC6" />
          </g>
        )}

        {product.visualType === 'charging-station' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <ellipse cx="200" cy="286" rx="108" ry="26" fill={`url(#chassis-dark-${product.id})`} stroke="#4A556E" strokeWidth="2" />
            <ellipse cx="200" cy="280" rx="92" ry="18" fill="#182135" />
            <path d="M188 278 L194 166 L212 166 L216 278 Z" fill={`url(#titanium-${product.id})`} />
            <ellipse cx="202" cy="156" rx="64" ry="60" fill={`url(#chassis-dark-${product.id})`} stroke="#505C75" strokeWidth="2.5" />
            <circle cx="202" cy="156" r="34" fill="none" stroke={`url(#accent-${product.id})`} strokeWidth="4" strokeDasharray="165 30" />
            <circle cx="202" cy="156" r="14" fill="#1F293F" />
            <rect x="242" y="216" width="54" height="12" rx="6" fill={`url(#titanium-${product.id})`} />
            <circle cx="294" cy="222" r="22" fill="#141B2D" stroke="#4D5972" strokeWidth="2" />
            <circle cx="294" cy="222" r="11" fill="none" stroke="#00A9FF" strokeWidth="2" />
          </g>
        )}

        {(product.visualType === 'adapter-100w' || product.visualType === 'adapter-65w') && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="96" y="176" width="38" height="11" rx="3" fill={`url(#titanium-${product.id})`} />
            <rect x="96" y="206" width="38" height="11" rx="3" fill={`url(#titanium-${product.id})`} />
            <rect
              x="128"
              y={product.visualType === 'adapter-100w' ? 124 : 142}
              width={product.visualType === 'adapter-100w' ? 168 : 142}
              height={product.visualType === 'adapter-100w' ? 152 : 124}
              rx="22"
              fill={`url(#chassis-dark-${product.id})`}
              stroke="#46526A"
              strokeWidth="2"
            />
            <rect
              x={product.visualType === 'adapter-100w' ? 236 : 218}
              y={product.visualType === 'adapter-100w' ? 136 : 154}
              width="46"
              height={product.visualType === 'adapter-100w' ? 128 : 100}
              rx="12"
              fill="#0D1322"
              stroke="#334059"
              strokeWidth="1.5"
            />
            <rect x={product.visualType === 'adapter-100w' ? 248 : 230} y="166" width="22" height="8" rx="4" fill="#00A9FF" />
            <rect x={product.visualType === 'adapter-100w' ? 248 : 230} y="192" width="22" height="8" rx="4" fill="#00A9FF" />
            {product.visualType === 'adapter-100w' && (
              <rect x="245" y="220" width="28" height="11" rx="3" fill="#6B5BFF" />
            )}
            <text x="154" y="212" fill="#B3BAC6" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="24">
              {product.visualType === 'adapter-100w' ? '100W' : '65W'}
            </text>
            <text x="154" y="232" fill="#00A9FF" fontFamily="JetBrains Mono, monospace" fontSize="11">
              GaN V
            </text>
          </g>
        )}

        {product.visualType === 'cable' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <ellipse cx="195" cy="212" rx="102" ry="74" fill="none" stroke="#1E273B" strokeWidth="22" />
            <ellipse cx="195" cy="212" rx="102" ry="74" fill="none" stroke="#4D5A74" strokeWidth="14" strokeDasharray="8 6" />
            <ellipse cx="195" cy="212" rx="84" ry="56" fill="none" stroke="#161D2E" strokeWidth="18" />
            <ellipse cx="195" cy="212" rx="84" ry="56" fill="none" stroke="#3F4B63" strokeWidth="10" strokeDasharray="7 5" />
            <g transform="translate(232, 232) rotate(-25)">
              <rect x="0" y="0" width="52" height="22" rx="6" fill={`url(#titanium-${product.id})`} />
              <rect x="52" y="4" width="22" height="14" rx="4" fill="#D9E0EA" stroke="#7A8496" strokeWidth="1.5" />
              <rect x="8" y="8" width="16" height="6" rx="3" fill="#00A9FF" />
            </g>
            <g transform="translate(106, 128) rotate(18)">
              <rect x="0" y="0" width="52" height="22" rx="6" fill={`url(#titanium-${product.id})`} />
              <rect x="-20" y="4" width="22" height="14" rx="4" fill="#D9E0EA" stroke="#7A8496" strokeWidth="1.5" />
              <rect x="24" y="8" width="16" height="6" rx="3" fill="#6B5BFF" />
            </g>
          </g>
        )}

        {product.visualType === 'power-bank' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="112" y="96" width="176" height="212" rx="24" fill={`url(#chassis-dark-${product.id})`} stroke="#4C5870" strokeWidth="2.5" />
            <circle cx="200" cy="176" r="46" fill="none" stroke={`url(#accent-${product.id})`} strokeWidth="4" strokeDasharray="240 42" />
            <rect x="196" y="232" width="8" height="22" rx="4" fill="#00A9FF" />
            <rect x="142" y="264" width="116" height="28" rx="8" fill="#080C15" stroke="#2D3952" strokeWidth="1.5" />
            <text x="156" y="283" fill="#00A9FF" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">
              100W · 98%
            </text>
          </g>
        )}

        {product.visualType === 'travel-kit' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="74" y="118" width="252" height="168" rx="30" fill={`url(#chassis-dark-${product.id})`} stroke="#48536B" strokeWidth="2.5" />
            <line x1="112" y1="138" x2="112" y2="266" stroke="#242E45" strokeWidth="5" strokeLinecap="round" />
            <line x1="146" y1="138" x2="146" y2="266" stroke="#242E45" strokeWidth="5" strokeLinecap="round" />
            <line x1="254" y1="138" x2="254" y2="266" stroke="#242E45" strokeWidth="5" strokeLinecap="round" />
            <line x1="288" y1="138" x2="288" y2="266" stroke="#242E45" strokeWidth="5" strokeLinecap="round" />
            <rect x="166" y="180" width="68" height="44" rx="10" fill="#0C111E" stroke={`url(#accent-${product.id})`} strokeWidth="2" />
            <text x="177" y="207" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">
              100W
            </text>
            <rect x="74" y="198" width="252" height="8" fill="none" stroke="#36425A" strokeDasharray="6 4" strokeWidth="2" />
          </g>
        )}

        {product.visualType === 'usbc-hub' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="66" y="156" width="268" height="96" rx="18" fill={`url(#titanium-${product.id})`} stroke="#6B7587" strokeWidth="2" />
            <rect x="78" y="168" width="244" height="72" rx="12" fill="#101626" />
            <rect x="96" y="194" width="22" height="10" rx="5" fill="#00A9FF" />
            <rect x="128" y="194" width="22" height="10" rx="5" fill="#00A9FF" />
            <rect x="160" y="191" width="32" height="15" rx="3" fill="#3B4760" stroke="#7E8BA3" strokeWidth="1.5" />
            <rect x="202" y="191" width="32" height="15" rx="3" fill="#3B4760" stroke="#7E8BA3" strokeWidth="1.5" />
            <rect x="246" y="188" width="34" height="22" rx="3" fill="#273147" stroke="#6B5BFF" strokeWidth="1.5" />
            <circle cx="298" cy="199" r="7" fill="#1B2438" stroke="#B3BAC6" strokeWidth="2" />
            <text x="96" y="228" fill="#B3BAC6" fontFamily="JetBrains Mono, monospace" fontSize="10">
              TB4 · 96W · 2.5GbE · DUAL 4K
            </text>
          </g>
        )}

        {product.visualType === 'travel-adapter' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="118" y="114" width="164" height="176" rx="22" fill={`url(#chassis-dark-${product.id})`} stroke="#4C5870" strokeWidth="2.5" />
            <rect x="148" y="140" width="104" height="84" rx="14" fill="#0B0F1A" stroke="#2D3952" strokeWidth="1.5" />
            <rect x="172" y="160" width="10" height="28" rx="3" fill="#B3BAC6" />
            <rect x="218" y="160" width="10" height="28" rx="3" fill="#B3BAC6" />
            <circle cx="200" cy="204" r="6" fill="#00A9FF" />
            <rect x="282" y="142" width="14" height="32" rx="5" fill="#00A9FF" />
            <rect x="282" y="184" width="14" height="32" rx="5" fill="#6B5BFF" />
            <text x="158" y="264" fill="#B3BAC6" fontFamily="JetBrains Mono, monospace" fontSize="12">
              GLOBAL · 65W GaN
            </text>
          </g>
        )}

        {product.visualType === 'keyboard' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="44" y="138" width="312" height="134" rx="16" fill={`url(#titanium-${product.id})`} stroke="#6B7587" strokeWidth="2" />
            <rect x="54" y="148" width="292" height="114" rx="10" fill="#121827" />
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 12 }).map((__, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={64 + col * 22}
                  y={158 + row * 20}
                  width="18"
                  height="16"
                  rx="3"
                  fill={row === 0 && col === 0 ? '#00A9FF' : '#242E44'}
                  stroke="#36425E"
                  strokeWidth="0.8"
                />
              )),
            )}
            <rect x="64" y="238" width="44" height="15" rx="3" fill="#242E44" />
            <rect x="114" y="238" width="132" height="15" rx="3" fill="#2E3B56" />
            <rect x="252" y="238" width="76" height="15" rx="3" fill="#242E44" />
            <circle cx="332" cy="166" r="10" fill={`url(#titanium-${product.id})`} stroke="#00A9FF" strokeWidth="2" />
          </g>
        )}

        {product.visualType === 'mouse' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <path
              d="M148 112 C148 90 252 90 252 112 L262 238 C262 288 138 288 138 238 Z"
              fill={`url(#chassis-dark-${product.id})`}
              stroke="#4A5670"
              strokeWidth="2.5"
            />
            <line x1="200" y1="98" x2="200" y2="178" stroke="#2D3852" strokeWidth="2" />
            <rect x="191" y="122" width="18" height="44" rx="9" fill={`url(#titanium-${product.id})`} stroke="#00A9FF" strokeWidth="2" />
            <rect x="132" y="172" width="10" height="32" rx="4" fill={`url(#titanium-${product.id})`} />
            <circle cx="200" cy="186" r="3.5" fill="#00A9FF" />
          </g>
        )}

        {product.visualType === 'portable-monitor' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="52" y="102" width="296" height="188" rx="14" fill={`url(#titanium-${product.id})`} stroke="#6E788A" strokeWidth="2" />
            <rect x="62" y="112" width="276" height="162" rx="8" fill="#0A0E19" />
            <path d="M62 246 Q160 170 338 214 L338 274 L62 274 Z" fill={`url(#accent-${product.id})`} opacity="0.28" />
            <path d="M62 256 Q210 198 338 164" fill="none" stroke="#00A9FF" strokeWidth="2.5" />
            <text x="82" y="148" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontSize="16" fontWeight="600">
              4K OLED · 100% DCI-P3
            </text>
            <path d="M110 290 L290 290 L306 306 L94 306 Z" fill="#182034" />
          </g>
        )}

        {product.visualType === 'webcam' && (
          <g filter={`url(#soft-shadow-${product.id})`}>
            <rect x="186" y="226" width="28" height="58" rx="6" fill={`url(#titanium-${product.id})`} />
            <rect x="132" y="276" width="136" height="14" rx="7" fill="#182034" />
            <rect x="86" y="130" width="228" height="96" rx="48" fill={`url(#chassis-dark-${product.id})`} stroke="#4C5870" strokeWidth="2.5" />
            <circle cx="200" cy="178" r="36" fill="#0B0F1A" stroke={`url(#titanium-${product.id})`} strokeWidth="4" />
            <circle cx="200" cy="178" r="24" fill="#111C33" stroke="#00A9FF" strokeWidth="2" />
            <circle cx="200" cy="178" r="11" fill="#070B14" />
            <circle cx="192" cy="170" r="4" fill="#6B5BFF" opacity="0.85" />
            <circle cx="132" cy="178" r="3" fill="#B3BAC6" />
            <circle cx="268" cy="178" r="3" fill="#B3BAC6" />
          </g>
        )}
      </svg>
    </div>
  );
};
