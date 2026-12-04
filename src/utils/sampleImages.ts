/**
 * Sample images generated as crisp, self-contained SVG Data URIs.
 * Provides immediate visual feedback for potholes, craters, debris, flooding, and spam selfie.
 */

function encodeSvg(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 1. Realistic Municipal Road Pothole
export const SAMPLE_REAL_POTHOLE = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <radialGradient id="holeDepth" cx="45%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#141112" />
      <stop offset="60%" stop-color="#282626" />
      <stop offset="100%" stop-color="#423E3E" />
    </radialGradient>
    <pattern id="asphaltTex" width="20" height="20" patternUnits="userSpaceOnUse">
      <rect width="20" height="20" fill="#4B4B4B"/>
      <circle cx="4" cy="5" r="1.5" fill="#3D3D3D"/>
      <circle cx="14" cy="12" r="1.2" fill="#5E5E5E"/>
      <circle cx="9" cy="18" r="1.8" fill="#333333"/>
      <circle cx="17" cy="3" r="1" fill="#6A6A6A"/>
    </pattern>
  </defs>
  <!-- Asphalt Road Canvas -->
  <rect width="600" height="450" fill="url(#asphaltTex)"/>
  <!-- Painted Road Line (Faded Yellow) -->
  <path d="M 0 110 L 600 110" stroke="#F4BB44" stroke-width="12" stroke-dasharray="70 45" opacity="0.6"/>
  <!-- Concrete Curb at Top -->
  <rect x="0" y="0" width="600" height="28" fill="#888888"/>
  <rect x="0" y="28" width="600" height="6" fill="#333333" opacity="0.4"/>

  <!-- Outer Fissures & Asphalt Cracks -->
  <path d="M 140 180 Q 180 210 220 220 Q 250 190 280 200" stroke="#222222" stroke-width="2.5" fill="none"/>
  <path d="M 420 230 Q 380 260 360 290 Q 400 320 440 330" stroke="#222222" stroke-width="2.5" fill="none"/>
  <path d="M 210 320 Q 240 360 280 370" stroke="#252525" stroke-width="2" fill="none"/>

  <!-- Pothole Jagged Cavity -->
  <path d="M 190 210 C 230 180, 340 175, 410 215 C 455 240, 440 290, 420 325 C 390 375, 290 385, 220 360 C 170 340, 160 260, 190 210 Z" fill="url(#holeDepth)" stroke="#1B1212" stroke-width="4"/>

  <!-- Exposed Sub-base Aggregates & Fractured Stone -->
  <ellipse cx="300" cy="275" rx="90" ry="45" fill="#181515" opacity="0.9"/>
  <circle cx="270" cy="265" r="7" fill="#6B6560"/>
  <circle cx="330" cy="285" r="9" fill="#544F4B"/>
  <circle cx="295" cy="295" r="6" fill="#7D7772"/>
  <circle cx="345" cy="255" r="5" fill="#8F8882"/>
  <circle cx="240" cy="290" r="8" fill="#474340"/>
  <circle cx="380" cy="280" r="6" fill="#5F5A56"/>

  <!-- Measurement Overlay Stamp (Inspection Badge) -->
  <g transform="translate(30, 380)">
    <rect width="180" height="42" rx="4" fill="#1B1212" fill-opacity="0.85"/>
    <text x="14" y="26" font-family="monospace" font-size="12" fill="#FFFFFF" font-weight="600">DEPTH EST: ~4.5 IN</text>
  </g>
</svg>
`);

// 2. Severe Water-Logged Crater (Burst Hazard)
export const SAMPLE_SEVERE_CRATER = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <radialGradient id="waterPool" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1A2530" />
      <stop offset="70%" stop-color="#283A4A" />
      <stop offset="100%" stop-color="#1B1212" />
    </radialGradient>
    <pattern id="wetAsphalt" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="#2E3033"/>
      <circle cx="4" cy="4" r="1.5" fill="#1E2022"/>
      <circle cx="12" cy="10" r="1.2" fill="#3D4044"/>
    </pattern>
  </defs>
  <!-- Wet Asphalt Road Surface -->
  <rect width="600" height="450" fill="url(#wetAsphalt)"/>
  <!-- Rain Slick Highlights -->
  <rect x="0" y="0" width="600" height="450" fill="#415264" opacity="0.15"/>
  <path d="M 50 140 Q 300 130 550 145" stroke="#FFFFFF" stroke-width="2" opacity="0.15" fill="none"/>

  <!-- Severe Deep Cavity -->
  <path d="M 130 190 C 200 140, 380 150, 470 195 C 510 240, 480 320, 430 355 C 350 405, 210 395, 150 350 C 90 290, 100 230, 130 190 Z" fill="#101012" stroke="#000000" stroke-width="5"/>

  <!-- Standing Water Pool Hidden Trap -->
  <path d="M 160 215 C 220 180, 360 185, 435 215 C 470 250, 445 310, 400 335 C 335 375, 220 370, 175 330 C 135 285, 135 240, 160 215 Z" fill="url(#waterPool)"/>

  <!-- Water Surface Reflections & Oil Sheen -->
  <ellipse cx="280" cy="250" rx="60" ry="14" fill="#50708C" opacity="0.4"/>
  <path d="M 230 260 Q 310 250 370 268" stroke="#A4C2DC" stroke-width="2" fill="none" opacity="0.6"/>

  <!-- Tire Skid Mark & Rim Strike Gouge -->
  <path d="M 450 160 L 400 215" stroke="#080808" stroke-width="16" stroke-linecap="round" opacity="0.8"/>
  <path d="M 440 215 L 420 230" stroke="#F4BB44" stroke-width="3" fill="none"/>

  <!-- Warning Banner Overlay -->
  <g transform="translate(370, 30)">
    <rect width="200" height="34" rx="4" fill="#A51C30"/>
    <text x="18" y="22" font-family="monospace" font-size="12" fill="#FFFFFF" font-weight="700">SUBMERGED DEPTH ~7"</text>
  </g>
</svg>
`);

// 3. Broken Streetlight Hazard
export const SAMPLE_BROKEN_STREETLIGHT = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="twilightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1B2232"/>
      <stop offset="60%" stop-color="#2D3A50"/>
      <stop offset="100%" stop-color="#49556C"/>
    </linearGradient>
  </defs>
  <!-- Twilight Sky Background -->
  <rect width="600" height="450" fill="url(#twilightSky)"/>
  <!-- Sidewalk & Streetline -->
  <rect x="0" y="380" width="600" height="70" fill="#3D4249"/>
  <rect x="0" y="375" width="600" height="5" fill="#6B7280"/>

  <!-- Bent Metal Lamppost Pole -->
  <path d="M 220 400 L 235 150 L 320 90" stroke="#7A8494" stroke-width="18" stroke-linecap="round" fill="none"/>
  <path d="M 235 150 L 320 90" stroke="#505967" stroke-width="14" stroke-linecap="round" fill="none"/>

  <!-- Impact Bend / Crease on Pole -->
  <polygon points="228,210 242,212 238,235 224,232" fill="#333A44"/>

  <!-- Shattered Fixture Head Dangling at Angle -->
  <g transform="translate(315, 80) rotate(35)">
    <!-- Broken Luminaire Housing -->
    <rect x="0" y="0" width="70" height="32" rx="6" fill="#374151" stroke="#1F2937" stroke-width="2"/>
    <!-- Shattered Glass Shards -->
    <polygon points="10,32 25,50 18,32" fill="#93C5FD" opacity="0.7"/>
    <polygon points="35,32 45,58 52,32" fill="#E2E8F0" opacity="0.6"/>
    <!-- Exposed Dangling Electrical Wires -->
    <path d="M 50 32 Q 60 70 48 85" stroke="#DC2626" stroke-width="3" fill="none"/>
    <path d="M 55 32 Q 70 65 65 80" stroke="#F4BB44" stroke-width="3" fill="none"/>
    <path d="M 40 32 Q 35 55 40 70" stroke="#3B82F6" stroke-width="2" fill="none"/>
  </g>

  <!-- Dark Hazard Indicator -->
  <circle cx="340" cy="110" r="16" fill="#F4BB44" opacity="0.15"/>
</svg>
`);

// 4. Fallen Debris / Storm Tree Branch
export const SAMPLE_FALLEN_DEBRIS = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <!-- Street Surface -->
  <rect width="600" height="450" fill="#4B5156"/>
  <!-- Lane White Dashed Marking -->
  <path d="M 300 0 L 300 450" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="60 40" opacity="0.7"/>
  <!-- Bike Lane Green Path on Side -->
  <rect x="0" y="0" width="120" height="450" fill="#15803D" opacity="0.25"/>

  <!-- Large Heavy Broken Tree Trunk & Limbs -->
  <path d="M 80 290 Q 240 240 460 270 Q 520 280 560 310" stroke="#4A3425" stroke-width="28" stroke-linecap="round" fill="none"/>
  <path d="M 220 250 Q 280 180 340 160" stroke="#5C4230" stroke-width="18" stroke-linecap="round" fill="none"/>
  <path d="M 320 260 Q 380 340 430 380" stroke="#4A3425" stroke-width="16" stroke-linecap="round" fill="none"/>

  <!-- Dense Fallen Foliage Bundles -->
  <ellipse cx="260" cy="210" rx="65" ry="45" fill="#2E5A27"/>
  <ellipse cx="360" cy="170" rx="80" ry="50" fill="#3D7333"/>
  <ellipse cx="450" cy="240" rx="90" ry="55" fill="#2D5826"/>
  <ellipse cx="180" cy="270" rx="55" ry="35" fill="#37682F"/>
  <ellipse cx="400" cy="320" rx="70" ry="45" fill="#1E3E1A"/>

  <!-- Jagged Split Wood Splinter at Trunk Base -->
  <polygon points="65,275 85,290 60,305 75,292" fill="#C29A64"/>
</svg>
`);

// 5. Drainage / Street Flooding
export const SAMPLE_DRAINAGE_FLOODING = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="floodGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#223344"/>
      <stop offset="50%" stop-color="#3A536B"/>
      <stop offset="100%" stop-color="#1B2836"/>
    </linearGradient>
  </defs>
  <!-- Asphalt Road & Concrete Curb -->
  <rect width="600" height="450" fill="#3F4448"/>
  <rect x="0" y="80" width="600" height="40" fill="#9CA3AF"/>
  <rect x="0" y="120" width="600" height="8" fill="#1F2937"/>

  <!-- Storm Drain Grate In Curb Under Water -->
  <g transform="translate(240, 105)">
    <rect x="0" y="0" width="160" height="45" fill="#111827"/>
    <line x1="20" y1="5" x2="20" y2="40" stroke="#6B7280" stroke-width="4"/>
    <line x1="45" y1="5" x2="45" y2="40" stroke="#6B7280" stroke-width="4"/>
    <line x1="70" y1="5" x2="70" y2="40" stroke="#6B7280" stroke-width="4"/>
    <line x1="95" y1="5" x2="95" y2="40" stroke="#6B7280" stroke-width="4"/>
    <line x1="120" y1="5" x2="120" y2="40" stroke="#6B7280" stroke-width="4"/>
    <line x1="145" y1="5" x2="145" y2="40" stroke="#6B7280" stroke-width="4"/>
  </g>

  <!-- Large Murky Overflowing Water Pool across Street -->
  <path d="M 0 115 Q 180 110 320 125 Q 500 135 600 120 L 600 450 L 0 450 Z" fill="url(#floodGrad)" opacity="0.9"/>

  <!-- Water Surface Ripples and Murky Backflow -->
  <ellipse cx="320" cy="180" rx="140" ry="25" fill="#4B6A88" opacity="0.4"/>
  <ellipse cx="260" cy="260" rx="200" ry="35" fill="#4B6A88" opacity="0.3"/>
  <ellipse cx="380" cy="340" rx="180" ry="30" fill="#5A7D9F" opacity="0.35"/>

  <!-- Floating Urban Debris (Leaves, Plastic Bag) -->
  <ellipse cx="280" cy="210" rx="15" ry="6" fill="#854D0E" opacity="0.8"/>
  <ellipse cx="340" cy="230" rx="22" ry="8" fill="#A16207" opacity="0.7"/>
  <polygon points="190,195 210,205 195,212" fill="#E5E7EB" opacity="0.6"/>
</svg>
`);

// 6. Casual Indoor Selfie / Spam Sample (Triggers AI Moderation Rejection)
export const SAMPLE_SPAM_SELFIE = encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <!-- Cozy Indoor Room Background with Wallpaper & Lamp -->
  <rect width="600" height="450" fill="#EADCCB"/>
  <rect x="0" y="280" width="600" height="170" fill="#D3C3B0"/>
  <!-- Living Room Framed Wall Art -->
  <rect x="80" y="50" width="120" height="90" fill="#F8F3ED" stroke="#8C7A6B" stroke-width="4"/>
  <circle cx="140" cy="95" r="22" fill="#D97706" opacity="0.6"/>

  <!-- Indoor Plant on Shelf -->
  <rect x="440" y="90" width="45" height="40" rx="4" fill="#C2410C"/>
  <ellipse cx="462" cy="70" rx="28" ry="35" fill="#15803D"/>

  <!-- Person Taking Casual Selfie (Indoor Portrait) -->
  <g transform="translate(240, 120)">
    <!-- Shoulders / Sweater -->
    <path d="M -50 250 C -30 190, 150 190, 170 250 Z" fill="#2563EB"/>
    <!-- Neck -->
    <rect x="42" y="140" width="36" height="40" fill="#F6C492"/>
    <!-- Head -->
    <ellipse cx="60" cy="90" rx="50" ry="65" fill="#F6C492"/>
    <!-- Hair -->
    <path d="M 10 70 C 15 20, 105 20, 110 70 C 95 35, 25 35, 10 70 Z" fill="#451A03"/>
    <!-- Smiling Face Details -->
    <ellipse cx="42" cy="85" rx="5" ry="4" fill="#1F2937"/>
    <ellipse cx="78" cy="85" rx="5" ry="4" fill="#1F2937"/>
    <!-- Glasses -->
    <rect x="32" y="76" width="22" height="16" rx="4" fill="none" stroke="#1F2937" stroke-width="2"/>
    <rect x="68" y="76" width="22" height="16" rx="4" fill="none" stroke="#1F2937" stroke-width="2"/>
    <line x1="54" y1="84" x2="68" y2="84" stroke="#1F2937" stroke-width="2"/>
    <!-- Big Smile -->
    <path d="M 44 115 Q 60 135 76 115" stroke="#991B1B" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- Thumbs Up Hand Gesture -->
    <ellipse cx="140" cy="180" rx="16" ry="24" fill="#F6C492"/>
    <rect x="135" y="150" width="10" height="20" rx="5" fill="#F6C492"/>
  </g>

  <!-- Coffee Mug On Table Corner -->
  <rect x="30" y="360" width="45" height="50" rx="6" fill="#F43F5E"/>
  <ellipse cx="75" cy="385" rx="10" ry="14" fill="none" stroke="#F43F5E" stroke-width="4"/>

  <!-- Watermark: "SPAM DEMO SAMPLE" -->
  <g transform="translate(180, 400)">
    <rect width="240" height="32" rx="4" fill="#A51C30" fill-opacity="0.95"/>
    <text x="14" y="21" font-family="monospace" font-size="12" fill="#FFFFFF" font-weight="700">TEST ASSET: NON-HAZARD SELFIE</text>
  </g>
</svg>
`);

export interface SamplePreset {
  id: string;
  label: string;
  category: 'Pothole' | 'Broken Streetlight' | 'Fallen Debris' | 'Drainage/Flooding';
  imageType: 'pothole' | 'severe_crater' | 'debris' | 'streetlight' | 'flooding' | 'spam';
  url: string;
  defaultDescription: string;
  isSpam: boolean;
  baseSeverity: number;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'real-pothole',
    label: 'Load Real Pothole Photo',
    category: 'Pothole',
    imageType: 'pothole',
    url: SAMPLE_REAL_POTHOLE,
    defaultDescription: 'Deep ragged pothole roughly 4 to 5 inches deep in the northbound lane. Asphalt breaking away around edges.',
    isSpam: false,
    baseSeverity: 7,
  },
  {
    id: 'severe-crater',
    label: 'Load Severe Crater Photo',
    category: 'Pothole',
    imageType: 'severe_crater',
    url: SAMPLE_SEVERE_CRATER,
    defaultDescription: 'Submerged deep crater hidden under rainwater pool. Hit it at 25mph, heard a loud thud and dented my wheel rim.',
    isSpam: false,
    baseSeverity: 9,
  },
  {
    id: 'flooding',
    label: 'Load Flooding Photo',
    category: 'Drainage/Flooding',
    imageType: 'flooding',
    url: SAMPLE_DRAINAGE_FLOODING,
    defaultDescription: 'Storm drain completely blocked with leaves and urban runoff. 4-6 inches of murky standing water overflowing past the curb.',
    isSpam: false,
    baseSeverity: 8,
  },
  {
    id: 'spam-selfie',
    label: 'Load Spam/Selfie Photo',
    category: 'Pothole',
    imageType: 'spam',
    url: SAMPLE_SPAM_SELFIE,
    defaultDescription: 'Hey municipal team, hope you are having a nice day! Just testing this civic portal.',
    isSpam: true,
    baseSeverity: 1,
  },
];
