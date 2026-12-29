import {useCallback, useRef, useState, type PointerEvent as ReactPointerEvent} from 'react';
import {ArrowDown, RotateCcw, Sparkles} from 'lucide-react';
import {soundEngine} from '../../utils/sound';

interface CakeCutSceneProps {
  year: string;
  onCakeCut: () => void;
  onContinue: () => void;
}

interface Crumb {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  dx: number;
}

export function CakeCutScene({year, onCakeCut, onContinue}: CakeCutSceneProps) {
  const cakeZoneRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startYRef = useRef(0);
  const lastTickRef = useRef(0);

  const [progress, setProgress] = useState(0); // 0 to 1
  const [isCut, setIsCut] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [knifePos, setKnifePos] = useState<{x: number; y: number} | null>(null);
  const [crumbs, setCrumbs] = useState<Crumb[]>([]);

  const completeCut = useCallback(() => {
    setProgress(1);
    setIsCut(true);
    setIsDragging(false);
    setKnifePos(null);
    draggingRef.current = false;
    // Scatter playful frosting crumbs
    const generated: Crumb[] = Array.from({length: 14}, (_, i) => ({
      id: i,
      x: 168 + (Math.random() - 0.5) * 24,
      y: 120 + Math.random() * 140,
      color: i % 3 === 0 ? '#DF5A82' : i % 3 === 1 ? '#F6D88C' : '#F4BACB',
      size: 4 + Math.random() * 5,
      dx: (i % 2 === 0 ? -1 : 1) * (14 + Math.random() * 32),
    }));
    setCrumbs(generated);
    soundEngine.playCakeCutCelebration();
    onCakeCut();
  }, [onCakeCut]);

  const handleResetCut = () => {
    setIsCut(false);
    setProgress(0);
    setIsDragging(false);
    setKnifePos(null);
    setCrumbs([]);
    draggingRef.current = false;
  };

  const getRelativePos = (clientX: number, clientY: number) => {
    const el = cakeZoneRef.current;
    if (!el) {
      return {x: 0.5, y: 0};
    }
    const rect = el.getBoundingClientRect();
    return {
      x: Math.min(0.88, Math.max(0.12, (clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (clientY - rect.top) / rect.height)),
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isCut) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setIsDragging(true);
    const rel = getRelativePos(e.clientX, e.clientY);
    startYRef.current = rel.y;
    setKnifePos({x: rel.x * 100, y: rel.y * 100});
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || isCut) {
      return;
    }
    const rel = getRelativePos(e.clientX, e.clientY);
    setKnifePos({x: rel.x * 100, y: rel.y * 100});

    // Measure vertical swipe distance from drag start OR absolute depth down the cake
    const draggedDelta = rel.y - startYRef.current;
    const nextProgress = Math.min(1, Math.max(progress, draggedDelta / 0.56, (rel.y - 0.14) / 0.72));

    if (nextProgress > progress + 0.04) {
      const now = performance.now();
      if (now - lastTickRef.current > 95) {
        soundEngine.playSliceTick();
        lastTickRef.current = now;
      }
      setProgress(nextProgress);
    }

    if (nextProgress >= 0.74) {
      completeCut();
    }
  };

  const handlePointerUp = () => {
    if (!draggingRef.current || isCut) {
      return;
    }
    draggingRef.current = false;
    setIsDragging(false);
    setKnifePos(null);
    if (progress >= 0.56) {
      completeCut();
    } else {
      // Gently snap back if the swipe was very short
      setProgress(0);
    }
  };

  // Shared detailed cake tiers artwork rendered inside left/right clip paths
  const renderCakeArtwork = () => (
    <g>
      {/* Porcelain cake stand */}
      <ellipse cx="180" cy="276" rx="134" ry="18" fill="#E8DED2" />
      <ellipse cx="180" cy="272" rx="130" ry="15" fill="#FFFDF9" stroke="#E5DBD0" strokeWidth="1.5" />
      <path d="M150,287 L210,287 L218,308 L142,308 Z" fill="#F0E7DC" />
      <ellipse cx="180" cy="308" rx="48" ry="8" fill="#E5DAD0" />

      {/* Bottom Tier (Strawberry Pink) */}
      <rect x="64" y="206" width="232" height="66" rx="12" fill="#F38AA8" />
      <rect x="64" y="206" width="232" height="22" rx="10" fill="#F9B1C6" />
      {/* Cream filling stripe */}
      <rect x="64" y="238" width="232" height="9" fill="#FFF4EC" opacity="0.88" />
      {/* Bottom frosting scallops */}
      {Array.from({length: 12}).map((_, idx) => (
        <circle key={`b-sc-${idx}`} cx={74 + idx * 19.3} cy="268" r="8" fill="#FFF6F0" />
      ))}
      {/* Drips on bottom tier */}
      <path
        d="M64,210 L296,210 L296,220 Q284,236 274,222 Q262,216 250,234 Q238,244 228,224 Q212,218 200,236 Q186,248 174,222 Q160,214 148,238 Q134,246 122,222 Q108,216 96,232 Q80,242 70,220 Z"
        fill="#FFF8F4"
      />

      {/* Middle Tier (Warm Cream & Pastel Rose) */}
      <rect x="92" y="148" width="176" height="62" rx="12" fill="#FFF0E3" />
      <rect x="92" y="148" width="176" height="18" rx="9" fill="#FDE0C8" />
      {/* Rose ribbon band */}
      <rect x="92" y="182" width="176" height="11" fill="#F5A0B8" />
      {/* Drips */}
      <path
        d="M92,150 L268,150 L268,162 Q256,178 244,162 Q232,154 220,174 Q206,184 194,164 Q180,158 168,176 Q154,186 142,162 Q128,156 116,172 Q102,180 92,164 Z"
        fill="#F693B1"
      />
      {/* Golden sugar pearls */}
      {[110, 134, 158, 180, 202, 226, 250].map((cx, i) => (
        <circle key={`pearl-${i}`} cx={cx} cy="204" r="3.5" fill="#F5C451" />
      ))}

      {/* Top Tier (Blush Frosting) */}
      <rect x="122" y="96" width="116" height="56" rx="12" fill="#F7B1C6" />
      <rect x="122" y="96" width="116" height="16" rx="8" fill="#FFD3E0" />
      {/* Cream frosting cap */}
      <path
        d="M122,102 L238,102 L238,112 Q226,126 216,112 Q204,106 194,124 Q180,132 168,114 Q154,106 144,122 Q132,128 122,114 Z"
        fill="#FFFBF7"
      />
      {/* Sprinkles */}
      {[
        {x: 138, y: 134, c: '#F5C451', r: 22},
        {x: 162, y: 140, c: '#8EC5E8', r: -18},
        {x: 196, y: 136, c: '#A5D4B2', r: 30},
        {x: 218, y: 142, c: '#FFF8F4', r: -25},
        {x: 108, y: 248, c: '#F5C451', r: 12},
        {x: 148, y: 256, c: '#B9A3DE', r: -30},
        {x: 214, y: 252, c: '#8EC5E8', r: 28},
        {x: 252, y: 248, c: '#F5C451', r: -14},
      ].map((s, idx) => (
        <rect
          key={`sp-${idx}`}
          x={s.x}
          y={s.y}
          width="8"
          height="3"
          rx="1.5"
          fill={s.c}
          transform={`rotate(${s.r} ${s.x} ${s.y})`}
        />
      ))}

      {/* Strawberries on top rim */}
      <circle cx="136" cy="96" r="8" fill="#E34B72" />
      <circle cx="133" cy="93" r="1.5" fill="#FFD3DC" />
      <circle cx="224" cy="96" r="8" fill="#E34B72" />
      <circle cx="221" cy="93" r="1.5" fill="#FFD3DC" />

      {/* Three festive candles */}
      {[
        {x: 152, top: 56, h: 42, stripe: '#DF5A82', base: '#FFF5E8'},
        {x: 180, top: 44, h: 54, stripe: '#EBA636', base: '#FFF9E8'},
        {x: 208, top: 56, h: 42, stripe: '#9C84C9', base: '#F4EEFF'},
      ].map((c, idx) => (
        <g key={`candle-${idx}`}>
          <rect x={c.x - 5} y={c.top} width="10" height={c.h} rx="3" fill={c.base} stroke="#E4D6C8" strokeWidth="1" />
          <line x1={c.x - 5} y1={c.top + 12} x2={c.x + 5} y2={c.top + 7} stroke={c.stripe} strokeWidth="3.5" />
          <line x1={c.x - 5} y1={c.top + 24} x2={c.x + 5} y2={c.top + 19} stroke={c.stripe} strokeWidth="3.5" />
          <line x1={c.x - 5} y1={c.top + 36} x2={c.x + 5} y2={c.top + 31} stroke={c.stripe} strokeWidth="3.5" />
          {/* Wick */}
          <line x1={c.x} y1={c.top} x2={c.x} y2={c.top - 7} stroke="#4D3D35" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );

  // Inner layered sponge cross-section revealed after the cake separates
  const renderCutInterior = (side: 'left' | 'right') => {
    const xOffset = side === 'left' ? 168 : 180;
    return (
      <g opacity={isCut ? 1 : 0} style={{transition: 'opacity 320ms ease 120ms'}}>
        {/* Bottom tier sponge layers */}
        <rect x={xOffset} y="210" width="12" height="60" fill="#F2D29B" />
        <rect x={xOffset} y="228" width="12" height="7" fill="#FFF7F2" />
        <rect x={xOffset} y="246" width="12" height="7" fill="#E34B72" />
        {/* Middle tier sponge layers */}
        <rect x={xOffset} y="152" width="12" height="56" fill="#F4D7A6" />
        <rect x={xOffset} y="170" width="12" height="6" fill="#F59AB4" />
        <rect x={xOffset} y="188" width="12" height="6" fill="#FFF7F2" />
        {/* Top tier sponge layers */}
        <rect x={xOffset} y="100" width="12" height="50" fill="#F5DAA9" />
        <rect x={xOffset} y="120" width="12" height="6" fill="#E34B72" />
        <rect x={xOffset} y="135" width="12" height="5" fill="#FFF7F2" />
      </g>
    );
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-stationery-dots px-6 py-16 text-center">
      <div className="animate-scene-enter relative z-10 flex w-full max-w-xl flex-col items-center">
        <p className="font-display italic text-lg sm:text-xl text-[#DF5A82] mb-1">
          Cake time
        </p>

        <h1 className="font-display text-[clamp(2.25rem,5.4vw,3.5rem)] leading-[1.1] tracking-tight text-[#2B2420] text-balance">
          {isCut ? 'You did it!' : 'Make the first cut'}
        </h1>

        <p className="font-body mt-3 text-sm sm:text-base text-[#6E625B] max-w-md leading-relaxed">
          {isCut
            ? `The first slice of ${year} is always the sweetest one.`
            : 'Swipe down across the cake, top to bottom.'}
        </p>

        {/* Interactive Cake Stage */}
        <div
          ref={cakeZoneRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="application"
          aria-label="Interactive cake cutting area. Drag downward across the cake to cut a slice."
          style={{touchAction: 'none'}}
          className={`relative mt-6 sm:mt-8 w-full max-w-[380px] select-none ${
            isCut ? 'cursor-default' : isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <svg viewBox="0 0 360 326" className="w-full h-auto overflow-visible drop-shadow-[0_20px_30px_rgba(92,65,50,0.12)]">
            <defs>
              <clipPath id="cake-left-half">
                <rect x="0" y="0" width="180" height="326" />
              </clipPath>
              <clipPath id="cake-right-half">
                <rect x="180" y="0" width="180" height="326" />
              </clipPath>
              <radialGradient id="flameGlow" cx="50%" cy="60%" r="60%">
                <stop offset="0%" stopColor="#FFE580" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#FFB84D" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Left Half of Cake */}
            <g
              style={{
                transform: isCut ? 'translate(-26px, 2px) rotate(-2.4deg)' : 'translate(0px, 0px)',
                transformOrigin: '140px 260px',
                transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <g clipPath="url(#cake-left-half)">{renderCakeArtwork()}</g>
              {renderCutInterior('left')}
            </g>

            {/* Right Half of Cake */}
            <g
              style={{
                transform: isCut ? 'translate(26px, 2px) rotate(2.4deg)' : 'translate(0px, 0px)',
                transformOrigin: '220px 260px',
                transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <g clipPath="url(#cake-right-half)">{renderCakeArtwork()}</g>
              {renderCutInterior('right')}
            </g>

            {/* Candle flames (locked precisely onto wick tips before cut) OR rising smoke wisps (after cut) */}
            {[
              {x: 152, wickTipY: 49, splitShift: -26},
              {x: 180, wickTipY: 37, splitShift: 0},
              {x: 208, wickTipY: 49, splitShift: 26},
            ].map((flame, idx) => (
              <g
                key={`flame-${idx}`}
                style={{
                  transform: isCut ? `translateX(${flame.splitShift}px)` : 'translateX(0px)',
                  transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <g transform={`translate(${flame.x}, ${flame.wickTipY})`}>
                  {!isCut ? (
                    <>
                      {/* Soft warm glow halo centered around the flame */}
                      <circle cx="0" cy="-11" r="22" fill="url(#flameGlow)" />
                      {/* Flickering teardrop anchored at (0, 0) = exact wick tip */}
                      <g
                        className="animate-candle-flicker"
                        style={{
                          animationDelay: `${idx * 0.22}s`,
                          transformBox: 'fill-box',
                          transformOrigin: '50% 100%',
                        }}
                      >
                        <path
                          d="M0,-22 C7,-11 6.5,-2 0,0 C-6.5,-2 -7,-11 0,-22 Z"
                          fill="#FF9F24"
                        />
                        <path
                          d="M0,-13 C3.8,-7 3.2,-1.5 0,0 C-3.2,-1.5 -3.8,-7 0,-13 Z"
                          fill="#FFF5B2"
                        />
                      </g>
                    </>
                  ) : (
                    <g>
                      <circle
                        cx="0"
                        cy="-2"
                        r="4.5"
                        fill="#CFC6BE"
                        className="animate-smoke-rise"
                        style={{animationDelay: `${idx * 0.08}s`}}
                      />
                      <circle
                        cx="3"
                        cy="-10"
                        r="3.2"
                        fill="#DBD3CC"
                        className="animate-smoke-rise"
                        style={{animationDelay: `${0.18 + idx * 0.08}s`}}
                      />
                    </g>
                  )}
                </g>
              </g>
            ))}

            {/* Animated crumbs on cut */}
            {crumbs.map((crumb) => (
              <circle
                key={crumb.id}
                cx={crumb.x + crumb.dx}
                cy={crumb.y + 26}
                r={crumb.size * 0.55}
                fill={crumb.color}
                opacity="0.9"
              />
            ))}

            {/* Dashed vertical cut guide */}
            {!isCut && (
              <g pointerEvents="none">
                <line
                  x1="180"
                  y1="72"
                  x2="180"
                  y2="278"
                  stroke="#DF5A82"
                  strokeWidth="2.5"
                  strokeDasharray="6 7"
                  strokeLinecap="round"
                  opacity={isDragging ? 0.45 : 0.72}
                />
                {/* Live glowing slice progress trail */}
                {progress > 0 && (
                  <line
                    x1="180"
                    y1="72"
                    x2="180"
                    y2={72 + progress * 206}
                    stroke="#DF5A82"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                )}
              </g>
            )}
          </svg>

          {/* Animated floating down arrow indicator at top of cake before dragging */}
          {!isCut && !isDragging && progress === 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[22%] -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#DF5A82] text-white shadow-lg animate-guide-pulse"
            >
              <ArrowDown className="h-4 w-4" />
            </div>
          )}

          {/* Custom gliding rose-gold cake knife cursor while dragging */}
          {isDragging && knifePos && !isCut && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-20 -translate-y-1/2"
              style={{
                left: `calc(50% + 6px)`,
                top: `${knifePos.y}%`,
              }}
            >
              <svg width="84" height="36" viewBox="0 0 84 36" className="drop-shadow-md -rotate-6">
                {/* Blade */}
                <path d="M2,18 L52,12 L52,23 L12,23 Q4,23 2,18 Z" fill="#E8ECF0" stroke="#B7C0C9" strokeWidth="1" />
                <path d="M8,17 L50,14 L50,17 L8,18 Z" fill="#FFFFFF" opacity="0.7" />
                {/* Handle */}
                <rect x="52" y="13" width="30" height="9" rx="4.5" fill="#DF5A82" />
                <circle cx="76" cy="17.5" r="2" fill="#FFD3E0" />
              </svg>
            </div>
          )}
        </div>

        {/* Action area below cake */}
        {isCut ? (
          <div className="animate-rise-in mt-6 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={onContinue}
              className="btn-rose inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-9 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
            >
              <span>Make a wish</span>
              <Sparkles className="h-4 w-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={handleResetCut}
              className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#7A6B63] hover:text-[#DF5A82] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Cut again</span>
            </button>
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center gap-2">
            {/* Subtle progress bar while slicing */}
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-[#DF5A82]/15">
              <div
                className="h-full rounded-full bg-[#DF5A82] transition-all duration-100"
                style={{width: `${Math.round(progress * 100)}%`}}
              />
            </div>
            <button
              type="button"
              onClick={completeCut}
              className="min-h-[40px] px-3 text-xs font-medium text-[#8B7A70] underline decoration-[#DF5A82]/40 underline-offset-4 hover:text-[#DF5A82] transition-colors cursor-pointer"
            >
              or tap here to slice the cake
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
