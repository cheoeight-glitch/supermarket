import {useId} from 'react';
import type {CardId} from '../data/discounts';

interface CardBadgeProps {
  cardId: CardId;
  size?: 'row' | 'preview';
}

/**
 * Clean vector replicas styled after the physical Singapore discount cards:
 * - Pioneer Generation: white card, red leaf-heart tree emblem, curved red bottom-right peel corner
 * - Merdeka Generation: white card, red heart-M wordmark, top-right red ribbon arc
 * - CHAS Blue: cyan-to-deep-blue intersecting arcs, bold white CHAS, "B" corner marker
 * - CHAS Orange: amber-to-orange intersecting arcs, bold white CHAS, "O" corner marker
 * - Seniors 60+: metallic silver card inspired by PAssion Silver with photo box
 */
export function CardBadge({cardId, size = 'row'}: CardBadgeProps) {
  const isPreview = size === 'preview';

  const frameClass = isPreview
    ? 'relative aspect-[1.586/1] w-[204px] shrink-0 overflow-hidden rounded-[12px] shadow-[0_10px_24px_-8px_rgba(15,28,22,0.22)] ring-1 ring-black/10 select-none sm:w-[216px]'
    : 'relative aspect-[1.586/1] w-[78px] shrink-0 overflow-hidden rounded-[7px] shadow-[0_3px_8px_-3px_rgba(15,28,22,0.20)] ring-1 ring-black/10 select-none sm:w-[88px]';

  switch (cardId) {
    case 'all':
      if (isPreview) {
        return (
          <div
            aria-hidden="true"
            className="relative h-[132px] w-[212px] shrink-0 select-none sm:h-[138px] sm:w-[224px]"
          >
            {/* Top-back left: CHAS Orange */}
            <div className="absolute left-0 top-0 aspect-[1.586/1] w-[118px] -rotate-[5deg] overflow-hidden rounded-[8px] shadow-md ring-1 ring-black/10">
              <ChasCardArt variant="orange" compact />
            </div>
            {/* Top-back right: CHAS Blue */}
            <div className="absolute right-0 top-0 aspect-[1.586/1] w-[118px] rotate-[5deg] overflow-hidden rounded-[8px] shadow-md ring-1 ring-black/10">
              <ChasCardArt variant="blue" compact />
            </div>
            {/* Bottom-front left: Merdeka Generation */}
            <div className="absolute bottom-0 left-2 aspect-[1.586/1] w-[118px] -rotate-[2deg] overflow-hidden rounded-[8px] bg-white shadow-lg ring-1 ring-black/15">
              <MerdekaCardArt compact />
            </div>
            {/* Bottom-front right: Pioneer Generation */}
            <div className="absolute bottom-0 right-2 aspect-[1.586/1] w-[118px] rotate-[2deg] overflow-hidden rounded-[8px] bg-white shadow-lg ring-1 ring-black/15">
              <PioneerCardArt compact />
            </div>
          </div>
        );
      }

      return (
        <span
          aria-hidden="true"
          className="relative grid h-[50px] w-[78px] shrink-0 grid-cols-2 gap-[2px] overflow-hidden rounded-[7px] bg-[#edf1ef] p-[2px] ring-1 ring-black/10 select-none sm:h-[56px] sm:w-[88px]"
        >
          <span className="overflow-hidden rounded-[3px]">
            <ChasCardArt variant="orange" mini />
          </span>
          <span className="overflow-hidden rounded-[3px]">
            <ChasCardArt variant="blue" mini />
          </span>
          <span className="overflow-hidden rounded-[3px] bg-white ring-1 ring-black/10">
            <MerdekaCardArt mini />
          </span>
          <span className="overflow-hidden rounded-[3px] bg-white ring-1 ring-black/10">
            <PioneerCardArt mini />
          </span>
        </span>
      );

    case 'pioneer':
      return (
        <span aria-hidden="true" className={`${frameClass} block bg-white`}>
          <PioneerCardArt compact={!isPreview} />
        </span>
      );

    case 'merdeka':
      return (
        <span aria-hidden="true" className={`${frameClass} block bg-white`}>
          <MerdekaCardArt compact={!isPreview} />
        </span>
      );

    case 'chas_blue':
      return (
        <span aria-hidden="true" className={`${frameClass} block`}>
          <ChasCardArt variant="blue" compact={!isPreview} />
        </span>
      );

    case 'chas_orange':
      return (
        <span aria-hidden="true" className={`${frameClass} block`}>
          <ChasCardArt variant="orange" compact={!isPreview} />
        </span>
      );

    case 'seniors':
      return (
        <span
          aria-hidden="true"
          className={`${frameClass} block bg-gradient-to-br from-[#F4F6F8] via-[#DDE3E8] to-[#BBC5CE]`}
        >
          <svg
            viewBox="0 0 320 202"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M178,-6 C225,58 258,118 330,148 L330,-6 Z"
              fill="#D93848"
              fillOpacity="0.22"
            />
            <path
              d="M214,-6 C248,48 278,92 330,116 L330,-6 Z"
              fill="#F59E0B"
              fillOpacity="0.30"
            />
            <path
              d="M248,-6 C274,34 298,66 330,86 L330,-6 Z"
              fill="#0D9488"
              fillOpacity="0.26"
            />
            <text
              x="22"
              y="48"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              fontSize="28"
              fill="#1E293B"
            >
              Senior 60+
            </text>
            <text
              x="22"
              y="68"
              fontFamily="DM Sans, sans-serif"
              fontWeight="600"
              fontSize="12"
              letterSpacing="1.6"
              fill="#475569"
            >
              SILVER CONCESSION
            </text>
            <rect
              x="246"
              y="22"
              width="52"
              height="26"
              rx="13"
              fill="#FFFFFF"
              fillOpacity="0.82"
            />
            <text
              x="272"
              y="40"
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontWeight="700"
              fontSize="14"
              fill="#334155"
            >
              60+
            </text>
            {/* Photo box silhouette */}
            <rect
              x="22"
              y="108"
              width="56"
              height="70"
              rx="6"
              fill="#94A3B8"
              fillOpacity="0.4"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <circle cx="50" cy="133" r="11" fill="#FFFFFF" fillOpacity="0.88" />
            <path
              d="M31,175 C34,158 41,150 50,150 C59,150 66,158 69,175 Z"
              fill="#FFFFFF"
              fillOpacity="0.88"
            />
            <text
              x="92"
              y="156"
              fontFamily="DM Sans, sans-serif"
              fontWeight="700"
              fontSize="15"
              fill="#1E293B"
            >
              SC / PR NRIC
            </text>
            <text
              x="92"
              y="174"
              fontFamily="DM Sans, sans-serif"
              fontWeight="500"
              fontSize="11.5"
              fill="#475569"
            >
              Flash at cashier
            </text>
            <text
              x="298"
              y="178"
              textAnchor="end"
              fontFamily="DM Sans, sans-serif"
              fontWeight="600"
              fontSize="10"
              letterSpacing="1"
              fill="#475569"
            >
              SAMPLE
            </text>
          </svg>
        </span>
      );

    case 'none':
      return (
        <span
          aria-hidden="true"
          className={`${frameClass} flex flex-col items-center justify-center border border-dashed border-[#B7C3BC] bg-[#F5F7F6] text-[#66736C] ring-0 shadow-none`}
        >
          <span
            className={`font-semibold uppercase tracking-[0.1em] ${
              isPreview ? 'text-[10.5px]' : 'text-[6px]'
            }`}
          >
            No Card
          </span>
          {isPreview && (
            <span className="mt-1 text-[8.5px] font-medium text-[#7C8982]">
              Use apps &amp; CDC vouchers
            </span>
          )}
        </span>
      );
  }
}

function ChasCardArt({
  variant,
  compact = false,
  mini = false,
}: {
  variant: 'blue' | 'orange';
  compact?: boolean;
  mini?: boolean;
}) {
  const isBlue = variant === 'blue';
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 320 202"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          {isBlue ? (
            <>
              <stop offset="0%" stopColor="#28B6F0" />
              <stop offset="48%" stopColor="#0894DC" />
              <stop offset="100%" stopColor="#005BAA" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#FFA928" />
              <stop offset="46%" stopColor="#F5801B" />
              <stop offset="100%" stopColor="#E65210" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`${uid}-arc1`} x1="0%" y1="0%" x2="100%" y2="100%">
          {isBlue ? (
            <>
              <stop offset="0%" stopColor="#8DE2FF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0082C8" stopOpacity="0.1" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#FFD269" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#EA6A12" stopOpacity="0.1" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`${uid}-arc2`} x1="0%" y1="100%" x2="100%" y2="0%">
          {isBlue ? (
            <>
              <stop offset="0%" stopColor="#004C91" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0B8CD4" stopOpacity="0.2" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#DF4A0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FF9F2E" stopOpacity="0.15" />
            </>
          )}
        </linearGradient>
        <filter id={`${uid}-shadow`} x="-10%" y="-10%" width="125%" height="125%">
          <feDropShadow dx="1.5" dy="2.5" stdDeviation="2" floodColor="#000000" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* Base vibrant gradient */}
      <rect width="320" height="202" fill={`url(#${uid}-bg)`} />

      {/* Intersecting sweeping translucent arcs like real CHAS card */}
      <path d="M-20,90 C90,20 190,115 245,215 L-20,215 Z" fill={`url(#${uid}-arc1)`} />
      <path d="M110,215 C165,85 245,25 335,-10 L335,215 Z" fill={`url(#${uid}-arc2)`} />
      <path
        d="M-20,168 C95,125 225,112 340,146"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="2.2"
      />
      <path
        d="M65,-10 C130,65 185,120 290,215"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
        strokeWidth="2"
      />

      {/* Corner tier letter (B / O) */}
      {!mini && (
        <text
          x="294"
          y="28"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="16"
          fill="#111827"
          fillOpacity="0.82"
        >
          {isBlue ? 'B' : 'O'}
        </text>
      )}

      {/* Bold centered CHAS wordmark */}
      <text
        x="160"
        y={mini ? 124 : 96}
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize={mini ? '88' : '74'}
        letterSpacing="2"
        fill="#FFFFFF"
        filter={`url(#${uid}-shadow)`}
      >
        CHAS
      </text>

      {!mini && (
        <text
          x="160"
          y="116"
          textAnchor="middle"
          fontFamily="DM Sans, sans-serif"
          fontWeight="600"
          fontSize="13.5"
          fill="#0F172A"
          fillOpacity="0.85"
        >
          Community Health Assist Scheme
        </text>
      )}

      {/* Bottom sample details */}
      {!mini && !compact && (
        <>
          <text
            x="20"
            y="168"
            fontFamily="DM Sans, sans-serif"
            fontWeight="700"
            fontSize="11.5"
            fill="#0F172A"
            fillOpacity="0.88"
          >
            {isBlue ? 'BOBBY LIM' : 'JULIE GOH'}
          </text>
          <text
            x="20"
            y="184"
            fontFamily="DM Sans, sans-serif"
            fontWeight="600"
            fontSize="11"
            fill="#0F172A"
            fillOpacity="0.82"
          >
            {isBlue ? 'S••••567A' : 'S••••567B'}
          </text>

          <text
            x="168"
            y="168"
            fontFamily="DM Sans, sans-serif"
            fontWeight="600"
            fontSize="10.5"
            fill="#0F172A"
            fillOpacity="0.82"
          >
            Valid from
          </text>
          <text
            x="228"
            y="168"
            fontFamily="DM Sans, sans-serif"
            fontWeight="700"
            fontSize="10.5"
            fill="#0F172A"
            fillOpacity="0.86"
          >
            SAMPLE
          </text>
          <text
            x="168"
            y="184"
            fontFamily="DM Sans, sans-serif"
            fontWeight="600"
            fontSize="10.5"
            fill="#0F172A"
            fillOpacity="0.82"
          >
            Valid till
          </text>
          <text
            x="228"
            y="184"
            fontFamily="DM Sans, sans-serif"
            fontWeight="700"
            fontSize="10.5"
            fill="#0F172A"
            fillOpacity="0.86"
          >
            SAMPLE
          </text>
        </>
      )}
    </svg>
  );
}

function MerdekaCardArt({
  compact = false,
  mini = false,
}: {
  compact?: boolean;
  mini?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 202"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
    >
      <rect width="320" height="202" fill="#FFFFFF" />

      {/* Crimson ribbon arc curving across top-right corner */}
      <path
        d="M150,-4 C220,4 282,38 326,102 L326,72 C280,22 224,0 170,-4 Z"
        fill="#CD2B3D"
      />
      <path
        d="M138,-4 C210,5 276,39 326,108 L326,101 C281,38 218,3 150,-4 Z"
        fill="#E56B79"
        fillOpacity="0.45"
      />

      {/* Stylized heart-shaped "M" mark */}
      <g transform={mini ? 'translate(34, 46) scale(0.95)' : 'translate(62, 52) scale(0.96)'}>
        {/* Left & right swooping heart M stroke */}
        <path
          d="M18,92 C-6,58 -4,14 14,14 C27,14 33,38 36,46 C42,26 56,5 68,8 C81,12 72,48 44,74"
          fill="none"
          stroke="#B82534"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18,92 C28,105 48,116 62,118"
          fill="none"
          stroke="#CD3A48"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* "erdeka" + "Generation" wordmark */}
      <text
        x={mini ? 105 : 132}
        y={mini ? 116 : 114}
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize={mini ? '44' : '40'}
        letterSpacing="-0.5"
        fill="#AE2634"
      >
        erdeka
      </text>
      <text
        x={mini ? 107 : 134}
        y={mini ? 146 : 140}
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
        fontSize={mini ? '28' : '25'}
        letterSpacing="-0.2"
        fill="#C4313F"
      >
        Generation
      </text>

      {/* Bottom-right sample holder details */}
      {!mini && !compact && (
        <>
          <text
            x="298"
            y="168"
            textAnchor="end"
            fontFamily="DM Sans, sans-serif"
            fontWeight="700"
            fontSize="11.5"
            fill="#1F2937"
          >
            MARY TAN
          </text>
          <text
            x="298"
            y="184"
            textAnchor="end"
            fontFamily="DM Sans, sans-serif"
            fontWeight="500"
            fontSize="11"
            fill="#4B5563"
          >
            S••••567I
          </text>
        </>
      )}
    </svg>
  );
}

function PioneerCardArt({
  compact = false,
  mini = false,
}: {
  compact?: boolean;
  mini?: boolean;
}) {
  const curlId = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 320 202"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
    >
      <defs>
        <linearGradient id={`${curlId}-curl`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="65%" stopColor="#D1D5DB" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#6B7280" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <rect width="320" height="202" fill="#FFFFFF" />

      {/* Soft silver curl shadow next to red bottom-right wedge */}
      <path
        d="M294,-4 C288,88 232,162 150,204 L210,204 C280,158 310,92 316,-4 Z"
        fill={`url(#${curlId}-curl)`}
      />
      {/* Solid red bottom-right corner */}
      <path
        d="M322,-4 L322,204 L162,204 C248,158 294,88 302,-4 Z"
        fill="#D11F26"
      />

      {/* Iconic red leaf-heart tree */}
      <g transform={mini ? 'translate(86, 12) scale(0.95)' : 'translate(74, 18) scale(0.92)'}>
        {/* Black tapered tree trunk */}
        <path
          d="M84,116 C88,136 86,158 76,178 L108,178 C98,158 96,136 102,116 L92,126 Z"
          fill="#111827"
        />
        {/* Prominent top center red heart */}
        <path
          d="M88,78 C64,58 58,28 74,24 C83,22 88,30 92,38 C98,28 108,24 116,32 C126,42 114,66 88,78 Z"
          fill="#D3222A"
        />
        {/* Cluster of red leaves radiating around canopy */}
        <ellipse cx="48" cy="40" rx="14" ry="8" transform="rotate(52 48 40)" fill="#C92229" />
        <ellipse cx="26" cy="64" rx="14" ry="8" transform="rotate(28 26 64)" fill="#D3222A" />
        <ellipse cx="20" cy="96" rx="14" ry="7.5" transform="rotate(10 20 96)" fill="#B91C22" />
        <ellipse cx="38" cy="116" rx="13" ry="7" transform="rotate(-12 38 116)" fill="#D3222A" />
        <ellipse cx="144" cy="44" rx="13" ry="7.5" transform="rotate(-40 144 44)" fill="#C92229" />
        <ellipse cx="162" cy="70" rx="14" ry="8" transform="rotate(-22 162 70)" fill="#D3222A" />
        <ellipse cx="148" cy="100" rx="12" ry="6.5" transform="rotate(-6 148 100)" fill="#B91C22" />
        <ellipse cx="128" cy="118" rx="12" ry="6.5" transform="rotate(12 128 118)" fill="#D3222A" />
        <ellipse cx="62" cy="68" rx="9" ry="5.5" transform="rotate(42 62 68)" fill="#B91C22" />
        <ellipse cx="122" cy="68" rx="9" ry="5.5" transform="rotate(-38 122 68)" fill="#C92229" />

        {/* Wordmark positioned across mid-canopy */}
        {!mini && (
          <>
            <rect x="64" y="79" width="128" height="30" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
            <text
              x="128"
              y="101"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="400"
              fontSize="30"
              letterSpacing="-0.8"
              fill="#111827"
            >
              pioneer
            </text>
            <text
              x="130"
              y="114"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="400"
              fontSize="13.5"
              fill="#1F2937"
            >
              generation
            </text>
          </>
        )}
      </g>

      {/* Bottom-left sample holder details */}
      {!mini && !compact && (
        <>
          <text
            x="20"
            y="166"
            fontFamily="DM Sans, sans-serif"
            fontWeight="700"
            fontSize="11.5"
            fill="#1F2937"
          >
            NAME
          </text>
          <text
            x="20"
            y="182"
            fontFamily="DM Sans, sans-serif"
            fontWeight="500"
            fontSize="11"
            fill="#374151"
          >
            S•••••••A
          </text>
        </>
      )}
    </svg>
  );
}
