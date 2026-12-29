import {useState} from 'react';
import {Sparkles} from 'lucide-react';
import {STORYBOOK_ASSETS} from '../../types/surprise';
import {soundEngine} from '../../utils/sound';

interface EnvelopeSceneProps {
  onOpen: () => void;
}

type OpenStage = 'sealed' | 'unsealing' | 'flap-open' | 'card-out';

/** Layered designer embroidered rose / ranunculus blossom */
function EmbroideredRose({
  x,
  y,
  scale = 1,
  outer = '#DF87A2',
  mid = '#EEAEC1',
  inner = '#F9D6E0',
  center = '#EBC474',
}: {
  x: number;
  y: number;
  scale?: number;
  outer?: string;
  mid?: string;
  inner?: string;
  center?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="0" cy="-6" r="6" fill={outer} />
      <circle cx="5.7" cy="-1.8" r="6" fill={outer} />
      <circle cx="3.5" cy="4.9" r="6" fill={outer} />
      <circle cx="-3.5" cy="4.9" r="6" fill={outer} />
      <circle cx="-5.7" cy="-1.8" r="6" fill={outer} />

      <circle cx="0" cy="-3.8" r="4.4" fill={mid} />
      <circle cx="3.6" cy="1.2" r="4.4" fill={mid} />
      <circle cx="-3.6" cy="1.2" r="4.4" fill={mid} />
      <circle cx="0" cy="0" r="4.6" fill={inner} />

      <circle cx="0" cy="0" r="2.1" fill={center} />
      <circle cx="-1" cy="-0.8" r="0.6" fill="#FFF7DC" />
      <circle cx="1" cy="0.6" r="0.5" fill="#C99842" />
    </g>
  );
}

/** Delicate sage leaf pair */
function LeafPair({
  x,
  y,
  rotate = 0,
  scale = 1,
  color = '#8FA884',
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0,0 C-5,-6 -13,-6 -16,-1 C-12,4 -4,4 0,0 Z" fill={color} />
      <path d="M0,0 C5,-6 13,-6 16,-1 C12,4 4,4 0,0 Z" fill="#9FB694" />
      <path d="M-13,-1 L0,0 L13,-1" stroke="#6E8764" strokeWidth="0.6" fill="none" opacity="0.6" />
    </g>
  );
}

/** Tiny lavender sprig */
function LavenderSprig({x, y, rotate = 0, scale = 1}: {x: number; y: number; rotate?: number; scale?: number}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0,18 Q2,6 0,-16" stroke="#7E9774" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <ellipse cx="-2.4" cy="4" rx="2.6" ry="1.8" fill="#B59AD4" transform="rotate(-24 -2.4 4)" />
      <ellipse cx="2.4" cy="1" rx="2.6" ry="1.8" fill="#C7B0E2" transform="rotate(24 2.4 1)" />
      <ellipse cx="-2.2" cy="-3" rx="2.4" ry="1.7" fill="#A688C9" transform="rotate(-22 -2.2 -3)" />
      <ellipse cx="2.2" cy="-6.5" rx="2.3" ry="1.6" fill="#CBB6E4" transform="rotate(22 2.2 -6.5)" />
      <ellipse cx="-1.6" cy="-10" rx="2.0" ry="1.5" fill="#B59AD4" transform="rotate(-18 -1.6 -10)" />
      <ellipse cx="0.2" cy="-14.2" rx="1.9" ry="2.6" fill="#C3AAE0" />
    </g>
  );
}

/** Forget-me-not tiny blossom */
function TinyBlossom({
  x,
  y,
  scale = 1,
  color = '#A9C3DF',
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle
          key={deg}
          cx={Math.cos((deg * Math.PI) / 180) * 3.1}
          cy={Math.sin((deg * Math.PI) / 180) * 3.1}
          r="2.4"
          fill={color}
        />
      ))}
      <circle cx="0" cy="0" r="1.6" fill="#F8DC88" />
    </g>
  );
}

/** Full corner botanical bouquet for the envelope front pocket */
function CornerBouquet() {
  return (
    <g>
      {/* Sweeping delicate curling stems */}
      <path
        d="M14,224 Q34,174 74,148 Q98,132 118,128"
        fill="none"
        stroke="#7D9672"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M28,228 Q62,202 98,186 Q124,174 142,162"
        fill="none"
        stroke="#88A17E"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M16,184 Q24,146 46,118"
        fill="none"
        stroke="#88A17E"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Delicate gold filigree curl */}
      <path
        d="M46,216 C64,218 76,204 86,212 C94,218 106,206 118,210"
        fill="none"
        stroke="#D4B06A"
        strokeWidth="0.9"
        strokeDasharray="2 2.4"
        opacity="0.7"
      />

      {/* Leaves along stems */}
      <LeafPair x={28} y={168} rotate={-48} scale={0.85} />
      <LeafPair x={54} y={160} rotate={-32} scale={0.95} color="#819C76" />
      <LeafPair x={86} y={142} rotate={-16} scale={0.78} />
      <LeafPair x={82} y={194} rotate={24} scale={0.88} color="#96AE8B" />
      <LeafPair x={116} y={178} rotate={-12} scale={0.72} />

      {/* Lavender accent sprigs */}
      <LavenderSprig x={22} y={138} rotate={-18} scale={0.86} />
      <LavenderSprig x={102} y={134} rotate={46} scale={0.72} />

      {/* Focal embroidered roses / peonies */}
      <EmbroideredRose x={46} y={192} scale={1.32} outer="#DC7E9C" mid="#ECA6BC" inner="#F9D2DF" />
      <EmbroideredRose x={76} y={168} scale={0.98} outer="#BEA5DC" mid="#D4C1EA" inner="#EFE7F8" />
      <EmbroideredRose x={28} y={164} scale={0.88} outer="#E69EB0" mid="#F2C2CE" inner="#FDE6EC" />
      <EmbroideredRose x={98} y={194} scale={0.82} outer="#E6BA7A" mid="#F2D2A1" inner="#FCF0DC" center="#C98A42" />

      {/* Forget-me-not tiny blue & pink blossoms */}
      <TinyBlossom x={68} y={142} scale={0.95} color="#A6C1DF" />
      <TinyBlossom x={122} y={164} scale={0.85} color="#E6A6BD" />
      <TinyBlossom x={66} y={208} scale={0.82} color="#B8A3DB" />
      <TinyBlossom x={42} y={142} scale={0.75} color="#EBAAC0" />
      <TinyBlossom x={114} y={144} scale={0.68} color="#A6C1DF" />

      {/* Pearl French-knot accents */}
      {[
        [18, 208],
        [58, 178],
        [92, 158],
        [130, 148],
        [80, 214],
        [36, 128],
        [132, 186],
      ].map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r="1.6" fill="#FBF3E4" stroke="#D9BE8C" strokeWidth="0.6" />
      ))}
    </g>
  );
}

export function EnvelopeScene({onOpen}: EnvelopeSceneProps) {
  const [stage, setStage] = useState<OpenStage>('sealed');

  const handleOpenClick = () => {
    if (stage !== 'sealed') {
      return;
    }
    soundEngine.playEnvelopeOpen();
    setStage('unsealing');
    window.setTimeout(() => setStage('flap-open'), 360);
    window.setTimeout(() => setStage('card-out'), 920);
    window.setTimeout(() => onOpen(), 2750);
  };

  const isUnsealed = stage !== 'sealed';
  const isFlapOpen = stage === 'flap-open' || stage === 'card-out';
  const isCardOut = stage === 'card-out';

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-stationery-dots px-6 py-16">
      {/* Soft ambient specks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[13%] left-[17%] h-2.5 w-2.5 rotate-45 bg-[#E7A4C0]/50 animate-twinkle"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] right-[16%] h-2 w-2 rounded-full bg-[#EBC06F]/60 animate-twinkle"
        style={{animationDelay: '0.8s'}}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[22%] left-[12%] h-2 w-2 rounded-full bg-[#B9A4D8]/50 animate-twinkle"
        style={{animationDelay: '1.3s'}}
      />

      <div className="animate-scene-enter relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1.06] tracking-tight text-[#2B2420] text-balance">
          There&apos;s
          <br />
          <span className="italic font-normal">something </span>
          <span className="italic font-bold text-[#DF5A82]">for you</span>
        </h1>

        <p className="font-body mt-4 text-sm sm:text-base text-[#6E625B] max-w-sm leading-relaxed">
          A tiny New Year surprise, made just for you.
        </p>

        {/* Designer 3D Embroidered Floral Envelope */}
        <div
          className={`relative mt-12 sm:mt-16 flex w-full max-w-[390px] sm:max-w-[420px] items-center justify-center transition-transform duration-700 ease-out ${
            isCardOut ? 'translate-y-8' : ''
          }`}
          style={{perspective: '1300px'}}
        >
          {/* Peeking celebratory teddy once letter rises */}
          <div
            className={`pointer-events-none absolute -left-8 sm:-left-16 -bottom-3 z-40 w-24 sm:w-32 transition-all duration-700 ease-out ${
              isCardOut
                ? 'opacity-100 translate-y-0 translate-x-0 rotate-[-8deg] scale-100'
                : 'opacity-0 translate-y-8 translate-x-6 rotate-[-18deg] scale-75'
            }`}
          >
            <img
              src={STORYBOOK_ASSETS.teddyCelebration}
              alt="Teddy bear peeking beside the open envelope"
              referrerPolicy="no-referrer"
              className="w-full h-auto storybook-blend drop-shadow-md"
            />
          </div>

          <button
            type="button"
            onClick={handleOpenClick}
            disabled={isUnsealed}
            aria-label="Open your designer floral New Year envelope"
            className={`group relative aspect-[380/248] w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-4 rounded-2xl transition-transform duration-500 ease-out ${
              isUnsealed
                ? 'cursor-default'
                : 'cursor-pointer hover:-translate-y-1.5 hover:scale-[1.015] active:scale-[0.99]'
            }`}
          >
            {/* Soft contact shadow beneath envelope */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-[5%] right-[5%] h-8 rounded-full bg-[#684C3B]/22 blur-xl"
            />

            {/* 1. Inside Pocket Back Wall (Romantic floral stationery liner) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 overflow-hidden rounded-2xl border border-[#DFCBB4]"
              style={{
                background:
                  'linear-gradient(180deg, #F4E6E2 0%, #EBDDD0 54%, #DFCBB9 100%)',
              }}
            >
              <svg viewBox="0 0 380 248" className="h-full w-full opacity-55">
                {Array.from({length: 6}).map((_, r) =>
                  Array.from({length: 9}).map((__, c) => {
                    const lx = 26 + c * 42 + (r % 2 === 0 ? 0 : 18);
                    const ly = 24 + r * 38;
                    return (
                      <g key={`${r}-${c}`} transform={`translate(${lx}, ${ly})`}>
                        <circle cx="0" cy="0" r="3" fill={c % 2 === 0 ? '#DF92AA' : '#C2A8DF'} />
                        <circle cx="4.5" cy="1.5" r="1.8" fill="#9BB392" />
                        <circle cx="-4.2" cy="-1.2" r="1.6" fill="#E6C378" />
                      </g>
                    );
                  }),
                )}
              </svg>
            </div>

            {/* 2. Personalized Keepsake Card tucked INSIDE the envelope pocket */}
            <div
              className="absolute left-[6.5%] right-[6.5%] top-[6%] bottom-[6%] flex flex-col items-center justify-center rounded-xl border border-[#E7D5C1] bg-[#FFFCF7] px-6 py-5 text-center shadow-[0_10px_28px_-8px_rgba(74,52,38,0.24)]"
              style={{
                zIndex: isCardOut ? 25 : 15,
                transform: isCardOut
                  ? 'translateY(-64%) rotate(-1.2deg)'
                  : isFlapOpen
                    ? 'translateY(-18%)'
                    : 'translateY(4%)',
                transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Inner hairline dusty-rose stationery border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#DF5A82]/22"
              />
              <span className="font-display italic text-sm sm:text-base text-[#9E8A7F]">
                For
              </span>
              <span className="font-display italic font-bold text-2xl sm:text-3xl text-[#DF5A82] mt-1 leading-tight max-w-full truncate">
                Myy Babbyy
              </span>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="h-[1px] w-8 bg-[#DF5A82]/35" />
                <span className="h-2 w-2 rounded-full bg-[#EBC474]" />
                <span className="h-[1px] w-8 bg-[#DF5A82]/35" />
              </div>
              <span className="font-hand mt-2.5 text-lg sm:text-xl text-[#7F6E65]">
                a little New Year magic awaits inside
              </span>
            </div>

            {/* 3. Front Envelope Pocket Flaps with Lush Symmetrical Floral Embroidery & Gold Trim */}
            <svg
              aria-hidden="true"
              viewBox="0 0 380 248"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible drop-shadow-[0_1px_1px_rgba(92,66,48,0.08)]"
            >
              <defs>
                <linearGradient id="envLeftLux" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FCF8F1" />
                  <stop offset="100%" stopColor="#EFE4D4" />
                </linearGradient>
                <linearGradient id="envRightLux" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FBF6EE" />
                  <stop offset="100%" stopColor="#ECE0CE" />
                </linearGradient>
                <linearGradient id="envBottomLux" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#F3E8D9" />
                  <stop offset="65%" stopColor="#FAF5EC" />
                  <stop offset="100%" stopColor="#FFFCF8" />
                </linearGradient>
                <linearGradient id="goldFoilTrim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#DFBA73" />
                  <stop offset="50%" stopColor="#F4DFA4" />
                  <stop offset="100%" stopColor="#C89E52" />
                </linearGradient>
                <clipPath id="envPocketClipLux">
                  <rect x="0" y="0" width="380" height="248" rx="16" />
                </clipPath>
              </defs>

              <g clipPath="url(#envPocketClipLux)">
                {/* Left folded flap */}
                <polygon points="0,0 198,132 0,248" fill="url(#envLeftLux)" stroke="#DFCFBA" strokeWidth="1" />
                {/* Right folded flap */}
                <polygon points="380,0 182,132 380,248" fill="url(#envRightLux)" stroke="#DFCFBA" strokeWidth="1" />
                {/* Bottom folded pocket flap */}
                <polygon points="0,248 190,112 380,248" fill="url(#envBottomLux)" stroke="#DECDB6" strokeWidth="1.2" />

                {/* Fine gold-foil stitched seam along bottom pocket edge */}
                <polyline
                  points="14,242 190,120 366,242"
                  fill="none"
                  stroke="url(#goldFoilTrim)"
                  strokeWidth="1.15"
                  strokeDasharray="4 4"
                  opacity="0.82"
                />

                {/* Lush left & right symmetrical botanical embroidery */}
                <CornerBouquet />
                <g transform="translate(380, 0) scale(-1, 1)">
                  <CornerBouquet />
                </g>

                {/* Tiny dainty central floral sprig below wax seal */}
                <g transform="translate(190, 212)">
                  <LeafPair x={0} y={4} scale={0.78} color="#8EA883" />
                  <EmbroideredRose x={0} y={-2} scale={0.74} outer="#E598B0" mid="#F4C2D1" inner="#FDE7EE" />
                  <TinyBlossom x={-20} y={4} scale={0.62} color="#B8A3DB" />
                  <TinyBlossom x={20} y={4} scale={0.62} color="#A6C1DF" />
                </g>
              </g>

              {/* Outer hairline cotton-card border */}
              <rect
                x="0.75"
                y="0.75"
                width="378.5"
                height="246.5"
                rx="15.5"
                fill="none"
                stroke="#DFCEB8"
                strokeWidth="1.4"
              />
            </svg>

            {/* 4. Articulated 3D Designer Top Flap */}
            <div
              className="pointer-events-none absolute top-0 left-0 right-0 h-[56%]"
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                transform: isFlapOpen ? 'rotateX(174deg)' : 'rotateX(0deg)',
                zIndex: isFlapOpen ? 5 : 30,
                transition: 'transform 700ms cubic-bezier(0.26, 0.9, 0.34, 1)',
              }}
            >
              {/* Outer face of flap */}
              <div className="absolute inset-0" style={{backfaceVisibility: 'hidden'}}>
                <svg viewBox="0 0 380 140" className="h-full w-full overflow-visible drop-shadow-[0_8px_16px_rgba(92,66,48,0.14)]">
                  <defs>
                    <linearGradient id="envTopFlapLux" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFDF8" />
                      <stop offset="100%" stopColor="#F0E4D2" />
                    </linearGradient>
                    <linearGradient id="ribbonLavender" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D7C5EC" />
                      <stop offset="50%" stopColor="#BDA3DA" />
                      <stop offset="100%" stopColor="#A285C4" />
                    </linearGradient>
                    <radialGradient id="waxSealLux" cx="35%" cy="32%" r="70%">
                      <stop offset="0%" stopColor="#EA86A3" />
                      <stop offset="55%" stopColor="#D1567B" />
                      <stop offset="100%" stopColor="#A33858" />
                    </radialGradient>
                  </defs>

                  {/* Soft sculpted triangular flap */}
                  <path
                    d="M4,8 Q10,0 20,0 L360,0 Q370,0 376,8 L196,134 Q190,138 184,134 Z"
                    fill="url(#envTopFlapLux)"
                    stroke="#DCCBB5"
                    strokeWidth="1.2"
                  />

                  {/* Gold stitched inner chevron border */}
                  <path
                    d="M22,8 L190,126 L358,8"
                    fill="none"
                    stroke="url(#goldFoilTrim)"
                    strokeWidth="1.1"
                    strokeDasharray="4 4"
                    opacity="0.82"
                  />

                  {/* Sweeping floral garland embroidery along LEFT edge of top flap */}
                  <g>
                    <path
                      d="M46,12 Q88,44 134,76"
                      fill="none"
                      stroke="#7E9774"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                    <LeafPair x={68} y={28} rotate={34} scale={0.78} />
                    <LeafPair x={106} y={56} rotate={32} scale={0.68} />
                    <EmbroideredRose x={74} y={26} scale={0.86} outer="#DF87A2" mid="#F0B1C4" inner="#FBE0E8" />
                    <EmbroideredRose x={108} y={52} scale={0.72} outer="#BCA3DC" mid="#D4C2EC" inner="#EFE7FA" />
                    <TinyBlossom x={52} y={14} scale={0.7} color="#A6C1DF" />
                    <TinyBlossom x={90} y={42} scale={0.68} color="#E6BA7A" />
                    <TinyBlossom x={128} y={68} scale={0.62} color="#E8A4BA" />
                    <circle cx="62" cy="18" r="1.4" fill="#FBF3E4" stroke="#D9BE8C" strokeWidth="0.5" />
                    <circle cx="118" cy="48" r="1.4" fill="#FBF3E4" stroke="#D9BE8C" strokeWidth="0.5" />
                  </g>

                  {/* Sweeping floral garland embroidery along RIGHT edge of top flap */}
                  <g transform="translate(380, 0) scale(-1, 1)">
                    <path
                      d="M46,12 Q88,44 134,76"
                      fill="none"
                      stroke="#7E9774"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                    <LeafPair x={68} y={28} rotate={34} scale={0.78} />
                    <LeafPair x={106} y={56} rotate={32} scale={0.68} />
                    <EmbroideredRose x={74} y={26} scale={0.86} outer="#BCA3DC" mid="#D4C2EC" inner="#EFE7FA" />
                    <EmbroideredRose x={108} y={52} scale={0.72} outer="#DF87A2" mid="#F0B1C4" inner="#FBE0E8" />
                    <TinyBlossom x={52} y={14} scale={0.7} color="#E6BA7A" />
                    <TinyBlossom x={90} y={42} scale={0.68} color="#A6C1DF" />
                    <TinyBlossom x={128} y={68} scale={0.62} color="#E8A4BA" />
                    <circle cx="62" cy="18" r="1.4" fill="#FBF3E4" stroke="#D9BE8C" strokeWidth="0.5" />
                    <circle cx="118" cy="48" r="1.4" fill="#FBF3E4" stroke="#D9BE8C" strokeWidth="0.5" />
                  </g>

                  {/* Silky multi-pleat lavender satin bow */}
                  <g
                    style={{
                      opacity: isUnsealed ? 0.15 : 1,
                      transform: isUnsealed ? 'scale(1.08)' : 'scale(1)',
                      transformOrigin: '190px 92px',
                      transition: 'opacity 320ms ease, transform 320ms ease',
                    }}
                  >
                    {/* Dovetail ribbon tails */}
                    <path d="M184,96 L146,130 L156,129 L160,137 L188,104 Z" fill="#B195D2" stroke="#9A7DBA" strokeWidth="0.8" />
                    <path d="M196,96 L234,130 L224,129 L220,137 L192,104 Z" fill="#B195D2" stroke="#9A7DBA" strokeWidth="0.8" />
                    {/* Outer loops */}
                    <path
                      d="M186,91 C154,64 122,74 126,93 C130,111 162,108 186,96 Z"
                      fill="url(#ribbonLavender)"
                      stroke="#987AB9"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M194,91 C226,64 258,74 254,93 C250,111 218,108 194,96 Z"
                      fill="url(#ribbonLavender)"
                      stroke="#987AB9"
                      strokeWidth="0.9"
                    />
                    {/* Satin sheen folds */}
                    <path d="M138,87 Q160,82 180,91" fill="none" stroke="#F0E7FB" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
                    <path d="M242,87 Q220,82 200,91" fill="none" stroke="#F0E7FB" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
                    {/* Ribbon knot */}
                    <rect x="181" y="85" width="18" height="17" rx="6" fill="#AC8FCE" stroke="#9373B6" strokeWidth="0.9" />
                  </g>

                  {/* Sculpted organic dusty-rose heart wax seal */}
                  <g
                    style={{
                      opacity: isUnsealed ? 0 : 1,
                      transform: isUnsealed ? 'translateY(-14px) scale(0.7)' : 'translateY(0px) scale(1)',
                      transformOrigin: '190px 122px',
                      transition: 'opacity 300ms ease, transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    {/* Organic melted outer rim */}
                    <path
                      d="M190,99 C202,98 214,107 214,121 C215,134 203,144 190,144 C176,145 166,134 166,122 C165,109 177,99 190,99 Z"
                      fill="url(#waxSealLux)"
                      stroke="#962F4F"
                      strokeWidth="1"
                    />
                    {/* Debossed inner ring */}
                    <circle cx="190" cy="122" r="16.5" fill="none" stroke="#F7C2D1" strokeWidth="1" opacity="0.6" />
                    {/* Specular glossy highlight */}
                    <ellipse cx="181" cy="111" rx="5.5" ry="2.6" fill="#FFD9E4" opacity="0.45" transform="rotate(-24 181 111)" />
                    {/* Embossed heart emblem */}
                    <path
                      d="M190,131 C190,131 179.5,124 179.5,117.5 C179.5,114 182.4,111.8 185.4,111.8 C187.5,111.8 189.2,113 190,114.6 C190.8,113 192.5,111.8 194.6,111.8 C197.6,111.8 200.5,114 200.5,117.5 C200.5,124 190,131 190,131 Z"
                      fill="#FCE5EC"
                    />
                  </g>
                </svg>
              </div>

              {/* Inner face of top flap (seen after folding upward) */}
              <div
                className="absolute inset-0"
                style={{backfaceVisibility: 'hidden', transform: 'rotateX(180deg)'}}
              >
                <svg viewBox="0 0 380 140" className="h-full w-full overflow-visible">
                  <path
                    d="M4,8 Q10,0 20,0 L360,0 Q370,0 376,8 L196,134 Q190,138 184,134 Z"
                    fill="#EEDDD6"
                    stroke="#D6C1B5"
                    strokeWidth="1.2"
                  />
                  {/* Dainty interior blossom motifs */}
                  <g opacity="0.55">
                    <TinyBlossom x={140} y={44} scale={0.9} color="#DF92AA" />
                    <TinyBlossom x={240} y={44} scale={0.9} color="#C2A8DF" />
                    <TinyBlossom x={190} y={76} scale={1.0} color="#E6C378" />
                  </g>
                </svg>
              </div>
            </div>
          </button>
        </div>

        <button
          type="button"
          onClick={handleOpenClick}
          disabled={isUnsealed}
          className="btn-rose mt-12 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
        >
          <span>{isUnsealed ? 'Opening your surprise…' : 'Open your surprise'}</span>
          <Sparkles className="h-4 w-4 shrink-0" />
        </button>
      </div>
    </section>
  );
}
