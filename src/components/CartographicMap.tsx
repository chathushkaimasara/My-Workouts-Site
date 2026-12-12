import React from 'react';
import type { MapColorTheme, MapProviderItem } from '../data/appData';

interface CartographicMapProps {
  providerId: MapProviderItem['id'];
  colorTheme: MapColorTheme;
  isDark: boolean;
  cameraCentered?: boolean;
  compact?: boolean;
}

/**
 * Rich multi-layer cartographic vector preview reflecting each map provider's
 * visual style (OSM Standard, OSM Humanitarian, OpenTopoMap terrain, Carto blocks).
 */
export const CartographicMap: React.FC<CartographicMapProps> = ({
  providerId,
  colorTheme,
  isDark,
  cameraCentered = false,
  compact = false,
}) => {
  const bg = isDark ? colorTheme.bgDark : colorTheme.bgLight;
  const road = isDark ? colorTheme.roadDark : colorTheme.roadLight;
  const accent = isDark ? colorTheme.accentDark : colorTheme.accentLight;

  const parkFill = isDark ? 'rgba(34, 197, 94, 0.08)' : 'rgba(22, 163, 74, 0.14)';
  const waterFill = isDark ? 'rgba(59, 130, 246, 0.14)' : 'rgba(59, 130, 246, 0.18)';
  const blockFill = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(9, 9, 11, 0.05)';
  const minorRoad = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(9,9,11,0.11)';

  return (
    <svg
      viewBox="0 0 480 320"
      className="w-full h-full transition-transform duration-500 ease-out"
      style={{
        backgroundColor: bg,
        transform: cameraCentered ? 'scale(1.10) translate3d(-10px, 6px, 0)' : 'scale(1)',
      }}
      aria-hidden="true"
    >
      {/* River & Greenspace Landmarks */}
      <path
        d="M-10 268 C85 258, 138 228, 194 238 C264 250, 326 206, 398 188 C436 178, 462 184, 490 174 L490 330 L-10 330 Z"
        fill={waterFill}
      />
      <path
        d="M16 28 C72 18, 134 42, 152 94 C166 134, 118 164, 58 158 C18 154, 4 102, 16 28 Z"
        fill={parkFill}
      />
      <path
        d="M272 18 C346 10, 444 26, 464 88 C474 122, 434 148, 376 138 C312 126, 256 76, 272 18 Z"
        fill={parkFill}
      />

      {/* City Building Footprints (Carto & OSM Standard) */}
      {providerId !== 'opentopomap' && (
        <g fill={blockFill}>
          <rect x="176" y="42" width="38" height="22" rx="4" />
          <rect x="224" y="42" width="30" height="22" rx="4" />
          <rect x="176" y="84" width="46" height="28" rx="4" />
          <rect x="234" y="88" width="28" height="24" rx="4" />
          <rect x="108" y="172" width="44" height="26" rx="4" />
          <rect x="284" y="152" width="52" height="24" rx="4" />
          <rect x="352" y="148" width="42" height="28" rx="4" />
        </g>
      )}

      {/* Elevation Contours (OpenTopoMap) */}
      {providerId === 'opentopomap' ? (
        <g fill="none" stroke={road} strokeWidth="1.4" opacity="0.9">
          <path d="M12 108 C72 46, 174 34, 212 94 C244 144, 176 202, 102 186 C42 174, -8 148, 12 108 Z" />
          <path d="M44 104 C84 68, 152 62, 174 98 C194 130, 146 164, 96 154 C56 146, 24 124, 44 104 Z" />
          <path d="M254 114 C308 32, 432 24, 472 106 C496 158, 442 222, 356 204 C284 190, 224 162, 254 114 Z" />
          <path d="M294 114 C332 64, 412 62, 434 110 C450 144, 412 182, 354 172 C308 164, 272 144, 294 114 Z" />
          <path d="M42 214 Q188 166 320 218 T472 176" strokeDasharray="5 4" />
          <path d="M74 146 L236 124 L378 72" strokeDasharray="3 4" strokeWidth="1.8" />
        </g>
      ) : (
        /* Realistic Street Network + Arterial Roundabout */
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Secondary Streets */}
          <g stroke={minorRoad} strokeWidth="2.2">
            <path d="M0 36 H480 M0 118 H480 M0 198 H480" />
            <path d="M52 0 V270 M162 0 V320 M264 0 V320 M416 0 V320" />
            <path d="M98 158 L196 196 L278 138" />
          </g>
          {/* Primary Arterials */}
          <g stroke={road} strokeWidth={providerId === 'osm_hot' ? '5.5' : '4.5'}>
            <path d="M0 74 Q142 66 238 80 T480 62" />
            <path d="M0 154 L162 152 L248 134 L480 144" />
            <path d="M104 0 Q116 112 96 244" />
            <path d="M332 0 Q342 108 318 232" />
          </g>
          {/* Roundabout Junction */}
          <circle cx="248" cy="134" r="11" fill={bg} stroke={road} strokeWidth="4.2" />
          {providerId === 'osm_hot' && (
            <path d="M38 140 C88 102, 146 118, 212 72" stroke={road} strokeWidth="2.2" strokeDasharray="4 5" />
          )}
        </g>
      )}

      {/* Recorded GPS Route Casing & Polyline */}
      <path
        d="M66 218 C82 184, 102 188, 128 154 C156 118, 206 146, 248 134 C284 124, 304 82, 336 74 C364 66, 388 76, 408 58"
        fill="none"
        stroke="rgba(0,0,0,0.45)"
        strokeWidth={compact ? '8' : '9'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M66 218 C82 184, 102 188, 128 154 C156 118, 206 146, 248 134 C284 124, 304 82, 336 74 C364 66, 388 76, 408 58"
        fill="none"
        stroke={accent}
        strokeWidth={compact ? '4.5' : '5.5'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Start Marker & Live GPS Beacon */}
      <circle cx="66" cy="218" r="6.5" fill="#22C55E" stroke="#09090B" strokeWidth="2" />
      <circle cx="408" cy="58" r="17" fill={accent} fillOpacity="0.22" />
      <circle cx="408" cy="58" r="7" fill={accent} stroke="#09090B" strokeWidth="2" />

      {/* Map Scale Indicator */}
      {!compact && (
        <g opacity="0.72">
          <path d="M24 226 V232 H74 V226" fill="none" stroke={isDark ? '#FFFFFF' : '#09090B'} strokeWidth="1.5" />
          <text
            x="49"
            y="222"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill={isDark ? '#FFFFFF' : '#09090B'}
          >
            200 m
          </text>
        </g>
      )}
    </svg>
  );
};
