import {useState} from 'react';
import {ArrowRight, Sparkles} from 'lucide-react';
import {STORYBOOK_ASSETS} from '../../types/surprise';

interface WishSceneProps {
  onWishMade: () => void;
  onContinue: () => void;
}

export function WishScene({onWishMade, onContinue}: WishSceneProps) {
  const [wishText, setWishText] = useState('');
  const [wished, setWished] = useState(false);

  const handleMakeWish = () => {
    if (wished) {
      return;
    }
    setWished(true);
    onWishMade();
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-stationery-dots px-6 py-16 text-center">
      {/* Golden shooting star soaring across on wish */}
      {wished && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[22%] left-1/2 z-20 animate-shooting-star"
        >
          <div className="h-[3px] w-28 rounded-full bg-gradient-to-r from-transparent via-[#F7CA6E] to-[#FFFFFF] shadow-[0_0_16px_rgba(247,202,110,0.9)]" />
        </div>
      )}

      {/* Soft ambient bokeh sparkles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-[20%] h-3 w-3 rounded-full bg-[#F7CA6E]/45 animate-twinkle"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[30%] right-[22%] h-2.5 w-2.5 rounded-full bg-[#DF5A82]/30 animate-twinkle"
        style={{animationDelay: '0.9s'}}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[24%] right-[16%] h-3 w-3 rounded-full bg-[#F7CA6E]/40 animate-twinkle"
        style={{animationDelay: '1.5s'}}
      />

      <div className="animate-scene-enter relative z-10 flex w-full max-w-lg flex-col items-center">
        {/* Wishing teddy bear illustration */}
        <div
          className={`w-56 sm:w-64 transition-transform duration-700 ease-out ${
            wished ? 'scale-105 -translate-y-1' : 'animate-float-slow'
          }`}
        >
          <img
            src={STORYBOOK_ASSETS.teddyWishing}
            alt="Teddy bear with eyes gently closed and paws clasped making a wish"
            referrerPolicy="no-referrer"
            className="w-full h-auto storybook-blend drop-shadow-sm"
          />
        </div>

        <h1 className="font-display mt-3 text-[clamp(2.25rem,5vw,3.4rem)] leading-[1.1] tracking-tight text-[#2B2420] text-balance">
          {wished ? 'Your wish is on its way' : 'Close your eyes...'}
        </h1>

        <p className="font-body mt-3 text-sm sm:text-base text-[#6E625B] max-w-sm leading-relaxed">
          {wished
            ? 'Somewhere, a tiny star just said yes.'
            : 'Make a little wish for the year ahead.'}
        </p>

        {!wished ? (
          <div className="mt-7 flex w-full max-w-sm flex-col items-center gap-4">
            <input
              type="text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Whisper your wish here (optional)…"
              aria-label="Optional New Year wish"
              className="w-full rounded-full border border-[#DF5A82]/25 bg-[#FFFCF6]/95 px-5 py-3 text-center text-sm text-[#2B2420] placeholder:text-[#A39287] shadow-sm focus:border-[#DF5A82] focus:outline-none focus:ring-2 focus:ring-[#DF5A82]/20"
            />

            <button
              type="button"
              onClick={handleMakeWish}
              className="btn-rose inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
            >
              <span>I made my wish</span>
              <Sparkles className="h-4 w-4 shrink-0" />
            </button>
          </div>
        ) : (
          <div className="animate-rise-in mt-7 flex flex-col items-center gap-3">
            {wishText.trim() && (
              <p className="font-hand text-xl text-[#C43E67] max-w-xs">
                &ldquo;{wishText.trim()}&rdquo;
              </p>
            )}
            <button
              type="button"
              onClick={onContinue}
              className="btn-rose inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
            >
              <span>See our memories</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
