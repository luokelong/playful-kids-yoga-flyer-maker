import type { HostTier, PaperConfig, ThemeId, ThemeOption, YogaPoseId } from '../types/print';

export interface YogaPoseOption {
  id: YogaPoseId;
  name: string;
  caption: string;
}

export const YOGA_POSE_OPTIONS: YogaPoseOption[] = [
  {
    id: 'balancing',
    name: 'Balancing Reach',
    caption: 'Playful one-foot balance',
  },
  {
    id: 'tree',
    name: 'Tree Pose',
    caption: 'Calm rooted focus',
  },
  {
    id: 'star',
    name: 'Happy Star',
    caption: 'Joyful wide stretch',
  },
];

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line-art flyer for low-ink home printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1F2937]', 'bg-[#9CA3AF]'],
  },
  {
    id: 'warm-terracotta',
    name: 'Warm Terracotta',
    description: 'Cream plaid, sage corner curves, terracotta type & amber accents',
    isPro: true,
    swatchClasses: ['bg-[#FAF3ED]', 'bg-[#B9592C]', 'bg-[#CFD4C5]'],
  },
  {
    id: 'sunny-meadow',
    name: 'Sunny Meadow',
    description: 'Sunlit buttercream grid, mint leaves, forest green & marigold',
    isPro: true,
    swatchClasses: ['bg-[#FBF4DE]', 'bg-[#2F6F4E]', 'bg-[#E59A38]'],
  },
  {
    id: 'calm-sky',
    name: 'Calm Sky',
    description: 'Airy sky plaid, soft mist curves, ocean slate & deep navy',
    isPro: true,
    swatchClasses: ['bg-[#EEF6FB]', 'bg-[#2E6B8A]', 'bg-[#C9DCE8]'],
  },
];

interface FlyerVectorPalette {
  isInkSaver: boolean;
  pageFill: string;
  plaidStripeFill: string | null;
  plaidCrossFill: string | null;
  blobFill: string | null;
  blobOutlineStroke: string | null;
  inkFill: string;
  bodyFill: string;
  mutedFill: string;
  accentFill: string;
  ctaBgFill: string;
  ctaTextFill: string;
  contactFill: string;
  skinFill: string;
  skinStroke: string | null;
  cheekFill: string;
  hairFill: string;
  hairTieFill: string;
  shirtFill: string;
  shirtDotFill: string;
  waistbandFill: string;
  pantsFill: string;
  pantsCuffStroke: string;
  poseAccentFill: string;
  displayFont: string;
  bodyFont: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    plaidStripeFill: null,
    plaidCrossFill: null,
    blobFill: null,
    blobOutlineStroke: '#D4D4D8',
    inkFill: '#18181B',
    bodyFill: '#3F3F46',
    mutedFill: '#52525B',
    accentFill: '#18181B',
    ctaBgFill: '#18181B',
    ctaTextFill: '#FFFFFF',
    contactFill: '#18181B',
    skinFill: '#FFFFFF',
    skinStroke: '#18181B',
    cheekFill: '#E4E4E7',
    hairFill: '#18181B',
    hairTieFill: '#52525B',
    shirtFill: '#F4F4F5',
    shirtDotFill: '#FFFFFF',
    waistbandFill: '#3F3F46',
    pantsFill: '#FFFFFF',
    pantsCuffStroke: '#18181B',
    poseAccentFill: '#71717A',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-terracotta': {
    isInkSaver: false,
    pageFill: '#FFFDFB',
    plaidStripeFill: '#FAF3ED',
    plaidCrossFill: '#F5EADF',
    blobFill: '#CFD4C5',
    blobOutlineStroke: null,
    inkFill: '#362118',
    bodyFill: '#4A332A',
    mutedFill: '#6B5246',
    accentFill: '#B9592C',
    ctaBgFill: '#362118',
    ctaTextFill: '#FFFDFB',
    contactFill: '#B9592C',
    skinFill: '#9B4C23',
    skinStroke: null,
    cheekFill: '#E5978B',
    hairFill: '#141110',
    hairTieFill: '#E28A55',
    shirtFill: '#6D999E',
    shirtDotFill: '#D4E4E2',
    waistbandFill: '#6F617D',
    pantsFill: '#FBAE56',
    pantsCuffStroke: '#7A4C1F',
    poseAccentFill: '#B9592C',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
  },
  'sunny-meadow': {
    isInkSaver: false,
    pageFill: '#FFFDF7',
    plaidStripeFill: '#FBF4DE',
    plaidCrossFill: '#F6EBC9',
    blobFill: '#C6DFC7',
    blobOutlineStroke: null,
    inkFill: '#1F3B2C',
    bodyFill: '#335241',
    mutedFill: '#547060',
    accentFill: '#2F6F4E',
    ctaBgFill: '#1F4230',
    ctaTextFill: '#FFFDF7',
    contactFill: '#C97222',
    skinFill: '#A8582C',
    skinStroke: null,
    cheekFill: '#F1A18D',
    hairFill: '#1A1715',
    hairTieFill: '#E59A38',
    shirtFill: '#E47B5B',
    shirtDotFill: '#FCE2D6',
    waistbandFill: '#2F6F4E',
    pantsFill: '#F2BC4D',
    pantsCuffStroke: '#7D5817',
    poseAccentFill: '#E59A38',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
  },
  'calm-sky': {
    isInkSaver: false,
    pageFill: '#FAFDFF',
    plaidStripeFill: '#EEF6FB',
    plaidCrossFill: '#E2EFF8',
    blobFill: '#C9DCE8',
    blobOutlineStroke: null,
    inkFill: '#1D3557',
    bodyFill: '#334E6E',
    mutedFill: '#55708F',
    accentFill: '#2E6B8A',
    ctaBgFill: '#1D3557',
    ctaTextFill: '#FAFDFF',
    contactFill: '#2E6B8A',
    skinFill: '#A25329',
    skinStroke: null,
    cheekFill: '#EDA094',
    hairFill: '#16181F',
    hairTieFill: '#6BA7C7',
    shirtFill: '#E89578',
    shirtDotFill: '#FBE6DC',
    waistbandFill: '#2E6B8A',
    pantsFill: '#7AA6C2',
    pantsCuffStroke: '#284A63',
    poseAccentFill: '#5290B3',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
  },
};

function wrapLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }
  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        if (lines.length === maxLines) {
          return lines;
        }
      }
      current = word.length > maxCharsPerLine ? word.slice(0, maxCharsPerLine) : word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function parseStackedTitleLines(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed) {
    return ['YOGA', 'FOR', 'KIDS'];
  }

  const explicitLines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (explicitLines.length > 1) {
    return explicitLines.slice(0, 3);
  }

  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length <= 3) {
    return words;
  }
  return [words[0], words[1], words.slice(2).join(' ')];
}

function clampSingleLine(text: string, maxChars: number): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

interface YogaCharacterProps {
  poseId: YogaPoseId;
  palette: FlyerVectorPalette;
  originX: number;
  originY: number;
  scale: number;
}

function YogaKidIllustration({
  poseId,
  palette,
  originX,
  originY,
  scale,
}: YogaCharacterProps) {
  const outlineStroke = palette.isInkSaver ? '#18181B' : 'none';
  const outlineWidth = palette.isInkSaver ? 1.8 : 0;
  const hairStroke = palette.isInkSaver ? '#18181B' : 'none';
  const skinOutline = palette.skinStroke ?? 'none';
  const skinOutlineW = palette.skinStroke ? 1.8 : 0;

  // Shared Head & Braids rendered around local center (160, 62)
  const renderHead = (headOffsetY = 0) => (
    <g transform={`translate(0, ${headOffsetY})`}>
      {/* Back Hair Volume */}
      <path
        d="M 110 58 C 108 18, 128 8, 160 8 C 192 8, 212 18, 210 58 C 206 72, 114 72, 110 58 Z"
        fill={palette.hairFill}
        stroke={hairStroke}
        strokeWidth={outlineWidth}
      />

      {/* Left Braided Pigtail */}
      <g>
        <ellipse cx={112} cy={66} rx={6.5} ry={6} fill={palette.hairFill} />
        <ellipse cx={114} cy={77} rx={6} ry={5.5} fill={palette.hairFill} />
        <ellipse cx={115} cy={88} rx={5.5} ry={5.5} fill={palette.hairFill} />
        <ellipse cx={116} cy={99} rx={5} ry={5} fill={palette.hairFill} />
        <ellipse cx={116} cy={109} rx={4.2} ry={4.5} fill={palette.hairFill} />
        <rect
          x={111.5}
          y={112}
          width={9}
          height={3.2}
          rx={1.5}
          fill={palette.hairTieFill}
        />
        <path
          d="M 113 115 Q 116 125 119 115 Z"
          fill={palette.hairFill}
        />
      </g>

      {/* Right Braided Pigtail */}
      <g>
        <ellipse cx={208} cy={66} rx={6.5} ry={6} fill={palette.hairFill} />
        <ellipse cx={206} cy={77} rx={6} ry={5.5} fill={palette.hairFill} />
        <ellipse cx={205} cy={88} rx={5.5} ry={5.5} fill={palette.hairFill} />
        <ellipse cx={204} cy={99} rx={5} ry={5} fill={palette.hairFill} />
        <ellipse cx={204} cy={109} rx={4.2} ry={4.5} fill={palette.hairFill} />
        <rect
          x={199.5}
          y={112}
          width={9}
          height={3.2}
          rx={1.5}
          fill={palette.hairTieFill}
        />
        <path
          d="M 201 115 Q 204 125 207 115 Z"
          fill={palette.hairFill}
        />
      </g>

      {/* Neck */}
      <rect
        x={152}
        y={96}
        width={16}
        height={18}
        rx={6}
        fill={palette.skinFill}
        stroke={skinOutline}
        strokeWidth={skinOutlineW}
      />

      {/* Face */}
      <ellipse
        cx={160}
        cy={62}
        rx={44}
        ry={38}
        fill={palette.skinFill}
        stroke={skinOutline}
        strokeWidth={skinOutlineW}
      />

      {/* Front Swept Bangs */}
      <path
        d="M 115 56 C 118 28, 138 14, 160 14 C 184 14, 204 28, 205 56 C 190 46, 174 42, 160 40 C 144 43, 128 48, 115 56 Z"
        fill={palette.hairFill}
      />

      {/* Eyes */}
      <g>
        <path
          d="M 135 61 Q 143 54 151 61 Q 143 66 135 61 Z"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth={0.9}
        />
        <circle cx={143.5} cy={60.5} r={3.6} fill="#18181B" />
        <circle cx={144.8} cy={59.3} r={1.1} fill="#FFFFFF" />

        <path
          d="M 169 61 Q 177 54 185 61 Q 177 66 169 61 Z"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth={0.9}
        />
        <circle cx={176.5} cy={60.5} r={3.6} fill="#18181B" />
        <circle cx={177.8} cy={59.3} r={1.1} fill="#FFFFFF" />
      </g>

      {/* Rosy Cheeks */}
      <circle cx={136} cy={72} r={5.2} fill={palette.cheekFill} />
      <circle cx={184} cy={72} r={5.2} fill={palette.cheekFill} />

      {/* Tiny Nose & Joyful Smile */}
      <path
        d="M 159.5 64 C 158 68, 160 70.5, 162.5 69.5"
        fill="none"
        stroke="#18181B"
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <path
        d="M 152 76 Q 160 85 168 76"
        fill="none"
        stroke="#18181B"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </g>
  );

  // Shared Polka-Dot T-Shirt Torso around (125..195, 108..198)
  const renderTorso = (bodyOffsetY = 0) => (
    <g transform={`translate(0, ${bodyOffsetY})`}>
      {/* Main Shirt Body */}
      <path
        d="M 128 112 C 138 106, 182 106, 192 112 L 204 128 L 193 137 L 191 190 L 129 190 L 127 137 L 116 128 Z"
        fill={palette.shirtFill}
        stroke={outlineStroke}
        strokeWidth={outlineWidth}
        strokeLinejoin="round"
      />

      {/* Polka Dots */}
      <circle
        cx={144}
        cy={126}
        r={6.2}
        fill={palette.shirtDotFill}
        stroke={palette.isInkSaver ? '#A1A1AA' : 'none'}
        strokeWidth={palette.isInkSaver ? 0.9 : 0}
      />
      <circle
        cx={176}
        cy={127}
        r={6.5}
        fill={palette.shirtDotFill}
        stroke={palette.isInkSaver ? '#A1A1AA' : 'none'}
        strokeWidth={palette.isInkSaver ? 0.9 : 0}
      />
      <circle
        cx={160}
        cy={148}
        r={7.5}
        fill={palette.shirtDotFill}
        stroke={palette.isInkSaver ? '#A1A1AA' : 'none'}
        strokeWidth={palette.isInkSaver ? 0.9 : 0}
      />
      <circle
        cx={141}
        cy={169}
        r={6.5}
        fill={palette.shirtDotFill}
        stroke={palette.isInkSaver ? '#A1A1AA' : 'none'}
        strokeWidth={palette.isInkSaver ? 0.9 : 0}
      />
      <circle
        cx={178}
        cy={169}
        r={6.2}
        fill={palette.shirtDotFill}
        stroke={palette.isInkSaver ? '#A1A1AA' : 'none'}
        strokeWidth={palette.isInkSaver ? 0.9 : 0}
      />

      {/* Waistband */}
      <rect
        x={129}
        y={184}
        width={62}
        height={10}
        rx={2}
        fill={palette.waistbandFill}
        stroke={outlineStroke}
        strokeWidth={palette.isInkSaver ? 1.4 : 0}
      />
    </g>
  );

  return (
    <g transform={`translate(${originX}, ${originY}) scale(${scale})`}>
      {poseId === 'balancing' ? (
        <g>
          {/* Left Outstretched Arm */}
          <path
            d="M 124 118 L 28 119 C 20 119, 14 115, 11 118 C 9 121, 16 125, 22 126 C 17 129, 19 133, 27 131 L 124 131 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Right Outstretched Arm */}
          <path
            d="M 196 118 L 292 119 C 300 119, 306 115, 309 118 C 311 121, 304 125, 298 126 C 303 129, 301 133, 293 131 L 196 131 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Standing Left Ankle & Bare Foot (resting on pill at y=332) */}
          <path
            d="M 149 306 L 163 306 L 163 328 L 129 331 C 125 331, 125 326, 131 324 L 149 318 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Raised Right Foot touching Right Hand */}
          <path
            d="M 244 166 L 266 146 L 260 130 C 260 125, 266 124, 270 130 L 281 146 C 283 150, 280 155, 276 158 L 254 176 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Cozy Yoga Pants — Standing Left Leg + Raised Right Leg */}
          <path
            d="M 129 193 L 191 193 C 194 202, 194 214, 191 220 L 243 162 C 250 155, 264 168, 257 177 L 198 250 C 188 262, 179 266, 174 268 L 171 307 C 170 311, 144 311, 143 306 L 134 242 C 130 220, 128 205, 129 193 Z"
            fill={palette.pantsFill}
            stroke={outlineStroke}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />

          {/* Subtle Stitched Cuff Marks on Standing & Raised Ankles */}
          <g stroke={palette.pantsCuffStroke} strokeWidth={1.3} strokeLinecap="round">
            <line x1={147} y1={301} x2={148} y2={307} />
            <line x1={153} y1={302} x2={153} y2={308} />
            <line x1={159} y1={302} x2={159} y2={308} />
            <line x1={165} y1={301} x2={164} y2={307} />

            <line x1={237} y1={171} x2={242} y2={176} />
            <line x1={242} y1={166} x2={247} y2={171} />
            <line x1={247} y1={162} x2={252} y2={167} />
          </g>

          {renderTorso(0)}
          {renderHead(0)}
        </g>
      ) : poseId === 'tree' ? (
        <g>
          {/* Gentle Balance Leaf Accents */}
          <g fill={palette.poseAccentFill} stroke="none">
            <path d="M 86 76 C 72 68, 66 56, 74 48 C 84 52, 92 64, 86 76 Z" />
            <path d="M 234 76 C 248 68, 254 56, 246 48 C 236 52, 228 64, 234 76 Z" />
          </g>

          {/* Raised Arms Forming Graceful Overhead Namaste Arch */}
          <path
            d="M 122 122 C 92 104, 92 48, 128 18 C 142 6, 152 2, 158 2 L 158 18 C 144 22, 114 52, 116 96 C 118 106, 124 111, 130 114 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />
          <path
            d="M 198 122 C 228 104, 228 48, 192 18 C 178 6, 168 2, 162 2 L 162 18 C 176 22, 206 52, 204 96 C 202 106, 196 111, 190 114 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />
          {/* Pressed Hands Overhead */}
          <path
            d="M 155 16 L 155 -8 C 155 -13, 165 -13, 165 -8 L 165 16 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
          />

          {/* Standing Left Foot */}
          <path
            d="M 148 308 L 162 308 L 162 329 L 128 331 C 124 331, 124 326, 130 324 L 148 318 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Bent Right Foot Resting Against Standing Shin */}
          <path
            d="M 171 258 L 191 258 L 191 271 L 171 275 C 166 275, 165 262, 171 258 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Tree Pose Pants: Straight Left Leg + Triangular Bent Right Leg */}
          <path
            d="M 129 205 L 191 205 L 228 242 C 236 250, 234 264, 224 269 L 188 274 C 182 275, 180 257, 187 256 L 204 251 L 175 232 L 172 308 C 171 312, 144 312, 143 308 L 132 246 C 129 228, 128 214, 129 205 Z"
            fill={palette.pantsFill}
            stroke={outlineStroke}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />

          {/* Cuff Stitch Marks */}
          <g stroke={palette.pantsCuffStroke} strokeWidth={1.3} strokeLinecap="round">
            <line x1={147} y1={302} x2={148} y2={308} />
            <line x1={154} y1={303} x2={154} y2={309} />
            <line x1={161} y1={303} x2={161} y2={309} />
            <line x1={167} y1={302} x2={166} y2={308} />

            <line x1={187} y1={258} x2={189} y2={264} />
            <line x1={193} y1={257} x2={195} y2={263} />
          </g>

          {renderTorso(14)}
          {renderHead(14)}
        </g>
      ) : (
        /* Happy Star Pose */
        <g>
          {/* Minimalist Playful Star Sparkles */}
          <g fill={palette.poseAccentFill}>
            <path d="M 48 56 L 51 64 L 59 67 L 51 70 L 48 78 L 45 70 L 37 67 L 45 64 Z" />
            <path d="M 272 56 L 275 64 L 283 67 L 275 70 L 272 78 L 269 70 L 261 67 L 269 64 Z" />
            <path d="M 160 -2 L 162 4 L 168 6 L 162 8 L 160 14 L 158 8 L 152 6 L 158 4 Z" />
          </g>

          {/* Left Arm Raised Up-Left */}
          <path
            d="M 126 128 L 54 78 C 46 72, 41 64, 46 60 C 50 57, 56 64, 62 68 L 133 116 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Right Arm Raised Up-Right */}
          <path
            d="M 194 128 L 266 78 C 274 72, 279 64, 274 60 C 270 57, 264 64, 258 68 L 187 116 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Left Planted Foot */}
          <path
            d="M 102 308 L 116 308 L 116 328 L 84 331 C 80 331, 80 326, 86 324 L 102 318 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Right Planted Foot */}
          <path
            d="M 204 308 L 218 308 L 218 318 L 234 324 C 240 326, 240 331, 236 331 L 204 328 Z"
            fill={palette.skinFill}
            stroke={skinOutline}
            strokeWidth={skinOutlineW}
            strokeLinejoin="round"
          />

          {/* Wide Joyful Star Stance Pants */}
          <path
            d="M 129 196 L 191 196 L 228 304 C 230 309, 200 311, 198 305 L 160 240 L 122 305 C 120 311, 90 309, 92 304 Z"
            fill={palette.pantsFill}
            stroke={outlineStroke}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />

          {/* Cuff Stitch Marks */}
          <g stroke={palette.pantsCuffStroke} strokeWidth={1.3} strokeLinecap="round">
            <line x1={98} y1={301} x2={100} y2={307} />
            <line x1={105} y1={302} x2={106} y2={308} />
            <line x1={112} y1={302} x2={113} y2={308} />

            <line x1={206} y1={302} x2={205} y2={308} />
            <line x1={213} y1={302} x2={212} y2={308} />
            <line x1={220} y1={301} x2={218} y2={307} />
          </g>

          {renderTorso(4)}
          {renderHead(4)}
        </g>
      )}
    </g>
  );
}

export interface KidsYogaFlyerCanvasProps {
  eyebrow: string;
  headline: string;
  description: string;
  stackedTitle: string;
  ageLabel: string;
  scheduleText: string;
  locationText: string;
  ctaLabel: string;
  contactHandle: string;
  poseId: YogaPoseId;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function KidsYogaFlyerCanvas({
  eyebrow,
  headline,
  description,
  stackedTitle,
  ageLabel,
  scheduleText,
  locationText,
  ctaLabel,
  contactHandle,
  poseId,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: KidsYogaFlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;
  const extraHeight = Math.max(0, heightPt - 792);

  // Plaid grid coordinates (solid flat colors for 100% deterministic svg2pdf.js output)
  const gridStep = 64;
  const stripeWidth = 30;
  const colPositions: number[] = [];
  for (let x = 22; x < widthPt; x += gridStep) {
    colPositions.push(x);
  }
  const rowPositions: number[] = [];
  for (let y = 22; y < heightPt; y += gridStep) {
    rowPositions.push(y);
  }

  // Normalized copy with safe fallbacks
  const displayEyebrow = clampSingleLine(eyebrow || 'FRESH STARTS FOR THE', 36).toUpperCase();
  const displayHeadline = clampSingleLine(headline || 'NEW YEAR', 24).toUpperCase();
  const headlineFontSize =
    displayHeadline.length <= 10
      ? 44
      : displayHeadline.length <= 15
        ? 38
        : displayHeadline.length <= 20
          ? 32
          : 27;

  const descriptionLines = wrapLines(
    description ||
      'Inspire your children to develop calmness, focus, and physical fitness through our Special Yoga Classes tailored specifically for kids!',
    46,
    4
  );

  const stackedLines = parseStackedTitleLines(stackedTitle);
  const longestStackLen = stackedLines.reduce((max, line) => Math.max(max, line.length), 1);
  const stackFontSize =
    longestStackLen <= 5
      ? 48
      : longestStackLen <= 7
        ? 42
        : longestStackLen <= 10
          ? 34
          : 27;
  const stackLineHeight = Math.round(stackFontSize * 1.18);

  const displayAge = clampSingleLine(ageLabel || '6+ Age', 20);
  const displaySchedule = clampSingleLine(scheduleText, 48);
  const displayLocation = clampSingleLine(locationText, 48);
  const hasSchedule = displaySchedule.length > 0;
  const hasLocation = displayLocation.length > 0;
  const displayCta = clampSingleLine(ctaLabel || 'JOIN NOW', 20).toUpperCase();
  const displayContact = clampSingleLine(contactHandle || '@sunshinekidsyoga', 36);

  // Responsive vertical rhythm between US Letter (792pt) and A4 (841.89pt)
  const headerTopY = marginPt + 66 + extraHeight * 0.24;
  const headlineY = headerTopY + 52;
  const descStartY = headlineY + 34;

  // CTA Pill & Bottom Right Anchor (ensures zero collision with bottom-left blob x <= 220)
  const pillW = widthPt < 600 ? 298 : 308;
  const pillH = 48;
  const pillX = widthPt - marginPt - pillW;
  const pillY = 584 + extraHeight * 0.72;
  const ctaCenterX = pillX + pillW / 2;

  // Character illustration positioned so feet rest playfully just above the CTA pill
  const charScale = widthPt < 600 ? 0.92 : 0.95;
  const charOriginX = ctaCenterX - 160 * charScale;
  const charOriginY = pillY - 332 * charScale + 1;

  // Left Column Stacked Title + Age Callout
  const leftColX = marginPt + 32;
  const stackStartY = 334 + extraHeight * 0.44;
  const ageY = stackStartY + stackedLines.length * stackLineHeight + 24;

  // Bottom Details & Contact Handle positioning
  const detailLine1Y = pillY + pillH + 28;
  const detailLine2Y = detailLine1Y + 18;
  const contactY =
    hasSchedule && hasLocation
      ? detailLine2Y + 38
      : hasSchedule || hasLocation
        ? detailLine1Y + 38
        : pillY + pillH + 54;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Organic corner shapes
  const topRightBlobPath = `M ${widthPt - 216} 0 C ${widthPt - 220} 48, ${widthPt - 174} 62, ${widthPt - 120} 78 C ${widthPt - 68} 94, ${widthPt - 54} 142, ${widthPt} 158 L ${widthPt} 0 Z`;
  const topRightOutlinePath = `M ${widthPt - 216} 0 C ${widthPt - 220} 48, ${widthPt - 174} 62, ${widthPt - 120} 78 C ${widthPt - 68} 94, ${widthPt - 54} 142, ${widthPt} 158`;

  const bottomLeftBlobPath = `M 0 ${heightPt - 168} C 48 ${heightPt - 134}, 88 ${heightPt - 142}, 136 ${heightPt - 124} C 194 ${heightPt - 102}, 216 ${heightPt - 52}, 220 ${heightPt} L 0 ${heightPt} Z`;
  const bottomLeftOutlinePath = `M 0 ${heightPt - 168} C 48 ${heightPt - 134}, 88 ${heightPt - 142}, 136 ${heightPt - 124} C 194 ${heightPt - 102}, 216 ${heightPt - 52}, 220 ${heightPt}`;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayHeadline} - Playful Kids Yoga Flyer`}
      >
        {/* 1. Full-Bleed Sheet Background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* 2. Subtle Woven Plaid Backdrop (Pro Themes Only) */}
        {palette.plaidStripeFill && palette.plaidCrossFill ? (
          <g>
            {colPositions.map((colX) => (
              <rect
                key={`v-${colX}`}
                x={colX}
                y={0}
                width={stripeWidth}
                height={heightPt}
                fill={palette.plaidStripeFill ?? '#FAF3ED'}
              />
            ))}
            {rowPositions.map((rowY) => (
              <rect
                key={`h-${rowY}`}
                x={0}
                y={rowY}
                width={widthPt}
                height={stripeWidth}
                fill={palette.plaidStripeFill ?? '#FAF3ED'}
              />
            ))}
            {colPositions.map((colX) =>
              rowPositions.map((rowY) => (
                <rect
                  key={`x-${colX}-${rowY}`}
                  x={colX}
                  y={rowY}
                  width={stripeWidth}
                  height={stripeWidth}
                  fill={palette.plaidCrossFill ?? '#F5EADF'}
                />
              ))
            )}
          </g>
        ) : null}

        {/* 3. Organic Botanical Corner Blobs (or Ink-Saver Minimalist Contours) */}
        {palette.blobFill ? (
          <g>
            <path d={topRightBlobPath} fill={palette.blobFill} />
            <path d={bottomLeftBlobPath} fill={palette.blobFill} />
          </g>
        ) : palette.blobOutlineStroke ? (
          <g>
            <path
              d={topRightOutlinePath}
              fill="none"
              stroke={palette.blobOutlineStroke}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            <path
              d={bottomLeftOutlinePath}
              fill="none"
              stroke={palette.blobOutlineStroke}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {/* 4. Top Centered Header Block */}
        <g>
          <text
            x={centerX}
            y={headerTopY}
            fill={palette.inkFill}
            fontFamily={palette.displayFont}
            fontSize={18.5}
            fontWeight={600}
            letterSpacing={1.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayEyebrow}
          </text>

          <text
            x={centerX}
            y={headlineY}
            fill={palette.accentFill}
            fontFamily={palette.displayFont}
            fontSize={headlineFontSize}
            fontWeight={700}
            letterSpacing={1.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayHeadline}
          </text>

          {descriptionLines.map((line, index) => (
            <text
              key={`desc-${index}`}
              x={centerX}
              y={descStartY + index * 20}
              fill={palette.bodyFill}
              fontFamily={palette.bodyFont}
              fontSize={14}
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>

        {/* 5. Left Column Stacked Display Title & Age Group */}
        <g>
          {stackedLines.map((line, index) => (
            <text
              key={`stack-${index}`}
              x={leftColX}
              y={stackStartY + index * stackLineHeight}
              fill={palette.accentFill}
              fontFamily={palette.displayFont}
              fontSize={stackFontSize}
              fontWeight={700}
              letterSpacing={0.6}
              textAnchor="start"
              dominantBaseline="alphabetic"
            >
              {line.toUpperCase()}
            </text>
          ))}

          <text
            x={leftColX + 2}
            y={ageY}
            fill={palette.inkFill}
            fontFamily={palette.displayFont}
            fontSize={24}
            fontWeight={600}
            letterSpacing={0.4}
            textAnchor="start"
            dominantBaseline="alphabetic"
          >
            {displayAge}
          </text>
        </g>

        {/* 6. Right Column Pure Vector Kids Yoga Illustration */}
        <YogaKidIllustration
          poseId={poseId}
          palette={palette}
          originX={charOriginX}
          originY={charOriginY}
          scale={charScale}
        />

        {/* 7. Bottom Right CTA Banner, Optional Schedule & Location, and Contact Handle */}
        <g>
          <rect
            x={pillX}
            y={pillY}
            width={pillW}
            height={pillH}
            rx={pillH / 2}
            ry={pillH / 2}
            fill={palette.ctaBgFill}
          />
          <text
            x={ctaCenterX}
            y={pillY + pillH / 2 + 1}
            fill={palette.ctaTextFill}
            fontFamily={palette.displayFont}
            fontSize={21}
            fontWeight={700}
            letterSpacing={1.1}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {displayCta}
          </text>

          {hasSchedule ? (
            <text
              x={ctaCenterX}
              y={detailLine1Y}
              fill={palette.inkFill}
              fontFamily={palette.displayFont}
              fontSize={12}
              fontWeight={600}
              letterSpacing={0.2}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displaySchedule}
            </text>
          ) : null}

          {hasLocation ? (
            <text
              x={ctaCenterX}
              y={hasSchedule ? detailLine2Y : detailLine1Y}
              fill={palette.mutedFill}
              fontFamily={palette.bodyFont}
              fontSize={11.5}
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displayLocation}
            </text>
          ) : null}

          <text
            x={ctaCenterX}
            y={contactY}
            fill={palette.contactFill}
            fontFamily={palette.displayFont}
            fontSize={hasSchedule || hasLocation ? 19.5 : 21.5}
            fontWeight={700}
            letterSpacing={0.3}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayContact}
          </text>
        </g>

        {/* 8. Conditional Free-Tier Centered Footer Watermark (Never on Pro Themes or Pro Tier) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={heightPt - 18}
            fill="#999999"
            fontFamily={palette.displayFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
