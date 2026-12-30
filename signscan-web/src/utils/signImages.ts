// Crisp inline SVG data URIs representing authentic Indian road traffic signs.
// Using data URIs guarantees zero broken images and sharp rendering at any DPI.

function svgUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export const SIGN_IMAGES = {
  stop: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#F8FAFC"/>
      <polygon points="96,24 144,24 176,56 176,104 144,136 96,136 64,104 64,56" fill="#D32F2F" stroke="#FFFFFF" stroke-width="5"/>
      <polygon points="98,28 142,28 172,58 172,102 142,132 98,132 68,102 68,58" fill="none" stroke="#FFFFFF" stroke-width="2"/>
      <text x="120" y="90" font-family="Roboto, Arial, sans-serif" font-size="30" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="1.5">STOP</text>
    </svg>
  `),
  pedestrian: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#FFFBEB"/>
      <polygon points="120,20 184,132 56,132" fill="#FFFFFF" stroke="#D32F2F" stroke-width="10" stroke-linejoin="round"/>
      <circle cx="120" cy="68" r="6" fill="#111827"/>
      <path d="M120 75 L114 96 L104 114 M114 96 L128 103 L133 114 M118 82 L106 90 M118 82 L131 89" stroke="#111827" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <rect x="86" y="118" width="12" height="5" fill="#111827"/>
      <rect x="106" y="118" width="12" height="5" fill="#111827"/>
      <rect x="126" y="118" width="12" height="5" fill="#111827"/>
      <rect x="146" y="118" width="10" height="5" fill="#111827"/>
    </svg>
  `),
  noEntry: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#FEF2F2"/>
      <circle cx="120" cy="80" r="56" fill="#FFFFFF" stroke="#D32F2F" stroke-width="12"/>
      <rect x="78" y="68" width="84" height="24" rx="4" fill="#111827"/>
      <line x1="80" y1="40" x2="160" y2="120" stroke="#D32F2F" stroke-width="10" stroke-linecap="round"/>
    </svg>
  `),
  speedLimit: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#F8FAFC"/>
      <circle cx="120" cy="80" r="56" fill="#FFFFFF" stroke="#D32F2F" stroke-width="12"/>
      <text x="120" y="96" font-family="Roboto, Arial, sans-serif" font-size="48" font-weight="900" fill="#111827" text-anchor="middle">50</text>
    </svg>
  `),
  hospital: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#EFF6FF"/>
      <rect x="64" y="24" width="112" height="112" rx="10" fill="#1976D2"/>
      <rect x="74" y="34" width="92" height="92" rx="6" fill="#FFFFFF"/>
      <rect x="111" y="46" width="18" height="44" fill="#D32F2F"/>
      <rect x="98" y="59" width="44" height="18" fill="#D32F2F"/>
      <text x="120" y="114" font-family="Roboto, Arial, sans-serif" font-size="14" font-weight="700" fill="#1976D2" text-anchor="middle">HOSPITAL</text>
    </svg>
  `),
  restaurant: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#EFF6FF"/>
      <rect x="64" y="24" width="112" height="112" rx="10" fill="#1976D2"/>
      <rect x="74" y="34" width="92" height="92" rx="6" fill="#FFFFFF"/>
      <path d="M100 50 L100 76 M94 50 L94 68 M106 50 L106 68 M94 68 Q100 76 106 68 M100 76 L100 112" stroke="#111827" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M138 50 L138 112 M138 50 Q149 62 138 80" stroke="#111827" stroke-width="4" stroke-linecap="round" fill="#111827"/>
    </svg>
  `),
  turnLeft: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#FFFBEB"/>
      <polygon points="120,20 184,132 56,132" fill="#FFFFFF" stroke="#D32F2F" stroke-width="10" stroke-linejoin="round"/>
      <path d="M132 118 L132 82 L106 82" stroke="#111827" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <polygon points="94,82 112,68 112,96" fill="#111827"/>
    </svg>
  `),
  giveWay: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#FEF2F2"/>
      <polygon points="56,28 184,28 120,136" fill="#FFFFFF" stroke="#D32F2F" stroke-width="12" stroke-linejoin="round"/>
      <text x="120" y="62" font-family="Roboto, Arial, sans-serif" font-size="14" font-weight="900" fill="#111827" text-anchor="middle">GIVE</text>
      <text x="120" y="80" font-family="Roboto, Arial, sans-serif" font-size="14" font-weight="900" fill="#111827" text-anchor="middle">WAY</text>
    </svg>
  `),
  noParking: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#F8FAFC"/>
      <circle cx="120" cy="80" r="56" fill="#1976D2" stroke="#D32F2F" stroke-width="12"/>
      <text x="120" y="99" font-family="Roboto, Arial, sans-serif" font-size="56" font-weight="900" fill="#FFFFFF" text-anchor="middle">P</text>
      <line x1="80" y1="40" x2="160" y2="120" stroke="#D32F2F" stroke-width="11" stroke-linecap="round"/>
    </svg>
  `),
  schoolAhead: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#FFFBEB"/>
      <polygon points="120,20 184,132 56,132" fill="#FFFFFF" stroke="#D32F2F" stroke-width="10" stroke-linejoin="round"/>
      <circle cx="110" cy="74" r="6" fill="#111827"/>
      <path d="M110 81 L107 104 L99 118 M107 104 L117 118 M109 88 L98 96 M109 88 L121 96" stroke="#111827" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <circle cx="132" cy="82" r="5" fill="#111827"/>
      <path d="M132 88 L131 106 L126 118 M131 106 L139 118 M131 93 L123 98" stroke="#111827" stroke-width="4" stroke-linecap="round" fill="none"/>
    </svg>
  `),
  petrolPump: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#EFF6FF"/>
      <rect x="64" y="24" width="112" height="112" rx="10" fill="#1976D2"/>
      <rect x="74" y="34" width="92" height="92" rx="6" fill="#FFFFFF"/>
      <rect x="96" y="48" width="36" height="60" rx="4" fill="#111827"/>
      <rect x="103" y="55" width="22" height="18" rx="2" fill="#FFFFFF"/>
      <path d="M132 62 L144 62 L144 96 Q144 104 137 104" stroke="#111827" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>
  `),
  uTurnProhibited: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#FEF2F2"/>
      <circle cx="120" cy="80" r="56" fill="#FFFFFF" stroke="#D32F2F" stroke-width="12"/>
      <path d="M136 108 L136 68 Q136 48 118 48 Q100 48 100 68 L100 94" stroke="#111827" stroke-width="9" stroke-linecap="round" fill="none"/>
      <polygon points="100,108 88,88 112,88" fill="#111827"/>
      <line x1="82" y1="42" x2="158" y2="118" stroke="#D32F2F" stroke-width="10" stroke-linecap="round"/>
    </svg>
  `),
};
