import {RotateCcw} from 'lucide-react';
import {STORYBOOK_ASSETS} from '../../types/surprise';

interface FinaleSceneProps {
  recipientName: string;
  senderName: string;
  year: string;
  finaleLine: string;
  onReplay: () => void;
}

export function FinaleScene({
  recipientName,
  senderName,
  year,
  finaleLine,
  onReplay,
}: FinaleSceneProps) {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-party-stripes px-6 py-16 text-center">
      {/* Decorative drifting confetti shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          {left: '10%', top: '18%', bg: '#F49BB5', rot: '18deg'},
          {left: '86%', top: '20%', bg: '#F7CB67', rot: '-24deg'},
          {left: '16%', top: '72%', bg: '#A5D4B2', rot: '38deg'},
          {left: '82%', top: '68%', bg: '#B9A3DE', rot: '-16deg'},
          {left: '28%', top: '14%', bg: '#8EC5E8', rot: '-32deg'},
          {left: '74%', top: '12%', bg: '#F8A97C', rot: '26deg'},
          {left: '6%', top: '44%', bg: '#F7CB67', rot: '48deg'},
          {left: '92%', top: '46%', bg: '#F49BB5', rot: '-42deg'},
        ].map((piece, idx) => (
          <span
            key={idx}
            className="absolute h-2.5 w-4 rounded-xs opacity-75 animate-float-slow"
            style={{
              left: piece.left,
              top: piece.top,
              backgroundColor: piece.bg,
              transform: `rotate(${piece.rot})`,
              animationDelay: `${idx * 0.35}s`,
            }}
          />
        ))}
      </div>

      <div className="animate-scene-enter relative z-10 flex w-full max-w-xl flex-col items-center">
        {/* Teddy holding heart balloon */}
        <div className="w-52 sm:w-64 animate-float-balloon">
          <img
            src={STORYBOOK_ASSETS.teddyCelebration}
            alt="Celebrating teddy bear wearing a party hat and holding a pink heart balloon"
            referrerPolicy="no-referrer"
            className="w-full h-auto storybook-blend drop-shadow-sm"
          />
        </div>

        <p className="font-display italic text-lg sm:text-xl text-[#DF5A82] mt-1">
          Cheers to {year}
        </p>

        <h1 className="font-display mt-1 text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.06] tracking-tight text-[#2B2420] text-balance">
          Happy New Year,
          <br />
          <span className="italic font-bold text-[#DF5A82]">{recipientName}!</span>
        </h1>

        <p className="font-body mt-4 text-sm sm:text-base text-[#5E524C] max-w-md leading-relaxed">
          {finaleLine}
        </p>

        <p className="font-display italic text-base sm:text-lg text-[#DF5A82] mt-4">
          — {senderName} 💌
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="btn-rose mt-9 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>Replay surprise</span>
        </button>
      </div>
    </section>
  );
}
