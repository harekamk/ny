import {useMemo, useState} from 'react';
import {ArrowRight, Sun} from 'lucide-react';
import {STORYBOOK_ASSETS} from '../../types/surprise';
import {soundEngine} from '../../utils/sound';

interface RoomRevealSceneProps {
  recipientName: string;
  year: string;
  onLightsFullyOn: () => void;
  onContinue: () => void;
  initialLit?: boolean;
}

const BUNTING_COLORS = ['#F49BB5', '#F7CB67', '#A5D4B2', '#B9A3DE', '#8EC5E8', '#F8A97C'];

export function RoomRevealScene({
  recipientName,
  year,
  onLightsFullyOn,
  onContinue,
  initialLit = false,
}: RoomRevealSceneProps) {
  // phase: 'dark' -> 'warming' (slow opaque lights warming up — nothing beneath peeks through) -> 'lit' (fully illuminated, reveal content!)
  const [phase, setPhase] = useState<'dark' | 'warming' | 'brightening' | 'lit'>(
    initialLit ? 'lit' : 'dark',
  );

  const stars = useMemo(
    () =>
      Array.from({length: 34}, (_, i) => ({
        id: i,
        left: `${((i * 29 + 7) % 94) + 3}%`,
        top: `${((i * 41 + 11) % 86) + 5}%`,
        size: i % 5 === 0 ? 4 : i % 3 === 0 ? 2.5 : 1.8,
        delay: `${(i % 9) * 0.35}s`,
        duration: `${2.2 + (i % 4) * 0.7}s`,
      })),
    [],
  );

  const handleTurnOnLights = () => {
    if (phase !== 'dark') {
      return;
    }
    soundEngine.playLightsOn();
    setPhase('warming');
    window.setTimeout(() => setPhase('brightening'), 1050);
    window.setTimeout(() => {
      setPhase('lit');
      onLightsFullyOn();
    }, 2450);
  };

  const isFullyLit = phase === 'lit';

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-party-stripes px-6 py-16 text-center">
      {/* ======= CELEBRATION ROOM (COMPLETELY HIDDEN UNTIL LIGHTS ARE FULLY ON) ======= */}
      {isFullyLit && (
        <>
          {/* Top left festive bunting garland */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 150"
            className="animate-scene-enter pointer-events-none absolute top-0 left-0 w-[52%] max-w-[440px] drop-shadow-sm"
          >
            <path d="M-10,16 Q180,108 420,4" fill="none" stroke="#9F8B78" strokeWidth="2" />
            {[35, 92, 149, 206, 263, 320, 377].map((x, idx) => (
              <polygon
                key={x}
                points={`${x - 22},${idx < 4 ? 32 + idx * 8 : 56 - (idx - 4) * 14} ${x + 22},${idx < 4 ? 38 + idx * 7 : 50 - (idx - 4) * 14} ${x},${idx < 4 ? 82 + idx * 8 : 104 - (idx - 4) * 14}`}
                fill={BUNTING_COLORS[idx % BUNTING_COLORS.length]}
              />
            ))}
          </svg>

          {/* Top right festive bunting garland */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 150"
            className="animate-scene-enter pointer-events-none absolute top-0 right-0 w-[52%] max-w-[440px] -scale-x-100 drop-shadow-sm"
          >
            <path d="M-10,16 Q180,108 420,4" fill="none" stroke="#9F8B78" strokeWidth="2" />
            {[35, 92, 149, 206, 263, 320, 377].map((x, idx) => (
              <polygon
                key={x}
                points={`${x - 22},${idx < 4 ? 32 + idx * 8 : 56 - (idx - 4) * 14} ${x + 22},${idx < 4 ? 38 + idx * 7 : 50 - (idx - 4) * 14} ${x},${idx < 4 ? 82 + idx * 8 : 104 - (idx - 4) * 14}`}
                fill={BUNTING_COLORS[(idx + 2) % BUNTING_COLORS.length]}
              />
            ))}
          </svg>

          {/* Glowing warm fairy string lights across top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-0 right-0 z-10 flex justify-around px-6"
          >
            {Array.from({length: 11}).map((_, i) => (
              <span
                key={`bulb-${i}`}
                className="h-3 w-3 rounded-full bg-[#FFE499]"
                style={{
                  boxShadow: '0 0 20px 7px rgba(255,212,112,0.7)',
                  marginTop: `${Math.sin((i / 10) * Math.PI) * 26}px`,
                }}
              />
            ))}
          </div>

          {/* Floating pastel balloons left */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 260"
            className="animate-float-balloon pointer-events-none hidden sm:block absolute bottom-6 left-4 md:left-12 w-32 md:w-44"
          >
            <path d="M46,118 Q62,190 92,250" fill="none" stroke="#B7A496" strokeWidth="1.5" />
            <path d="M110,98 Q98,175 94,250" fill="none" stroke="#B7A496" strokeWidth="1.5" />
            <path d="M148,140 Q122,195 96,250" fill="none" stroke="#B7A496" strokeWidth="1.5" />
            <ellipse cx="46" cy="84" rx="34" ry="42" fill="#B9A3DE" />
            <ellipse cx="36" cy="70" rx="8" ry="14" fill="#FFFFFF" opacity="0.35" transform="rotate(-18 36 70)" />
            <ellipse cx="110" cy="62" rx="36" ry="44" fill="#F49BB5" />
            <ellipse cx="99" cy="48" rx="9" ry="15" fill="#FFFFFF" opacity="0.38" transform="rotate(-18 99 48)" />
            <ellipse cx="148" cy="108" rx="28" ry="34" fill="#F7CB67" />
            <ellipse cx="139" cy="96" rx="7" ry="11" fill="#FFFFFF" opacity="0.4" transform="rotate(-18 139 96)" />
          </svg>

          {/* Floating pastel balloons right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 260"
            className="animate-float-balloon pointer-events-none hidden sm:block absolute bottom-8 right-4 md:right-12 w-32 md:w-44"
            style={{animationDelay: '1.2s'}}
          >
            <path d="M38,136 Q66,195 88,250" fill="none" stroke="#B7A496" strokeWidth="1.5" />
            <path d="M84,96 Q86,175 90,250" fill="none" stroke="#B7A496" strokeWidth="1.5" />
            <path d="M138,118 Q112,188 92,250" fill="none" stroke="#B7A496" strokeWidth="1.5" />
            <ellipse cx="38" cy="104" rx="28" ry="35" fill="#A5D4B2" />
            <ellipse cx="29" cy="92" rx="7" ry="11" fill="#FFFFFF" opacity="0.4" transform="rotate(-18 29 92)" />
            <ellipse cx="84" cy="60" rx="35" ry="44" fill="#8EC5E8" />
            <ellipse cx="73" cy="46" rx="9" ry="15" fill="#FFFFFF" opacity="0.36" transform="rotate(-18 73 46)" />
            <ellipse cx="138" cy="84" rx="32" ry="40" fill="#F49BB5" />
            <ellipse cx="127" cy="70" rx="8" ry="13" fill="#FFFFFF" opacity="0.38" transform="rotate(-18 127 70)" />
          </svg>

          {/* Ambient confetti pieces */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              {left: '14%', top: '34%', bg: '#F49BB5', rot: '22deg'},
              {left: '84%', top: '28%', bg: '#F7CB67', rot: '-18deg'},
              {left: '22%', top: '62%', bg: '#A5D4B2', rot: '42deg'},
              {left: '78%', top: '66%', bg: '#B9A3DE', rot: '-35deg'},
              {left: '34%', top: '22%', bg: '#8EC5E8', rot: '14deg'},
              {left: '68%', top: '20%', bg: '#F8A97C', rot: '-12deg'},
            ].map((dot, idx) => (
              <span
                key={idx}
                className="absolute h-2.5 w-4 rounded-xs opacity-65"
                style={{left: dot.left, top: dot.top, backgroundColor: dot.bg, transform: `rotate(${dot.rot})`}}
              />
            ))}
          </div>

          {/* Celebration greeting & teddy revealed cleanly once lights are fully on */}
          <div className="animate-scene-enter relative z-10 flex max-w-xl flex-col items-center">
            <p className="font-display italic text-lg sm:text-xl text-[#DF5A82] mb-2">
              Let&apos;s step into {year}
            </p>

            <h1 className="font-display text-[clamp(2.65rem,6.5vw,4.5rem)] leading-[1.06] tracking-tight text-[#2B2420] text-balance">
              Happy New Year,
              <br />
              <span className="italic font-bold text-[#DF5A82]">{recipientName}</span>
            </h1>

            <button
              type="button"
              onClick={onContinue}
              className="btn-rose mt-7 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
            >
              <span>There&apos;s more</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <div className="mt-7 w-44 sm:w-52 animate-float-slow">
              <img
                src={STORYBOOK_ASSETS.teddyCelebration}
                alt="Teddy bear wearing a striped party hat holding a pink heart balloon"
                referrerPolicy="no-referrer"
                className="w-full h-auto storybook-blend drop-shadow-sm"
              />
            </div>
          </div>
        </>
      )}

      {/* ======= OPAQUE DARK ROOM & SLOW LIGHT-UP OVERLAY (HIDES EVERYTHING BENEATH UNTIL LIT) ======= */}
      {!isFullyLit && (
        <div
          className="fixed inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
          style={{
            background: 'radial-gradient(circle at 50% 44%, #252A4A 0%, #161A2E 52%, #0C0F1D 100%)',
          }}
        >
          {/* Twinkling stars */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
            style={{opacity: phase === 'dark' ? 1 : 0}}
          >
            {stars.map((star) => (
              <span
                key={star.id}
                className="absolute rounded-full bg-[#FFEAB0] animate-twinkle"
                style={{
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                  animationDelay: star.delay,
                  animationDuration: star.duration,
                }}
              />
            ))}
          </div>

          {/* Warm opaque light gradually filling the entire room from pitch dark -> cozy amber -> bright cream */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0"
            style={{
              backgroundColor: phase === 'brightening' ? '#FBF7EC' : '#3B2F26',
              opacity: phase === 'dark' ? 0 : phase === 'warming' ? 0.42 : 1,
              transition:
                phase === 'warming'
                  ? 'opacity 1050ms cubic-bezier(0.3, 0.05, 0.4, 1), background-color 1050ms ease'
                  : 'opacity 1400ms cubic-bezier(0.22, 1, 0.36, 1), background-color 1400ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />

          {/* Soft glowing overhead lamp bloom expanding as lights warm up */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-24 left-1/2 -translate-x-1/2 rounded-full"
            style={{
              width: phase === 'dark' ? '80px' : phase === 'warming' ? '62vmax' : '150vmax',
              height: phase === 'dark' ? '80px' : phase === 'warming' ? '62vmax' : '150vmax',
              background:
                'radial-gradient(circle, rgba(255,244,204,0.85) 0%, rgba(255,222,140,0.45) 38%, rgba(255,205,112,0.12) 68%, transparent 100%)',
              opacity: phase === 'dark' ? 0 : 1,
              transition: 'width 2000ms cubic-bezier(0.16, 1, 0.3, 1), height 2000ms cubic-bezier(0.16, 1, 0.3, 1), opacity 900ms ease',
            }}
          />

          {/* Dark room waiting prompt */}
          <div
            className={`relative z-10 flex max-w-lg flex-col items-center transition-all duration-700 ${
              phase === 'dark' ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3 pointer-events-none'
            }`}
          >
            <p className="font-display italic text-2xl sm:text-3xl text-[#FFE291] drop-shadow-[0_0_18px_rgba(255,226,145,0.45)] mb-3">
              Shhh...
            </p>

            <h2 className="font-display text-[clamp(2.35rem,5.5vw,3.75rem)] leading-[1.1] tracking-tight text-[#F7F5F2] text-balance">
              The room is
              <br />
              <span className="italic font-normal">waiting for you.</span>
            </h2>

            <p className="font-body mt-5 text-sm sm:text-base text-[#B6BDD6] max-w-sm leading-relaxed">
              Someone left the lights off on purpose.
            </p>

            <button
              type="button"
              onClick={handleTurnOnLights}
              disabled={phase !== 'dark'}
              className="btn-amber mt-10 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-9 py-3.5 text-sm sm:text-base font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#161A2E]"
            >
              <Sun className="h-4 w-4 shrink-0" />
              <span>Turn on the lights</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
