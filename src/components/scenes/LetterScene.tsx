import {ArrowRight} from 'lucide-react';

interface LetterSceneProps {
  recipientName: string;
  greeting: string;
  paragraphs: string[];
  closing: string;
  onContinue: () => void;
}

export function LetterScene({
  recipientName,
  greeting,
  paragraphs,
  closing,
  onContinue,
}: LetterSceneProps) {
  const dropLetter = greeting.trim().charAt(0) || 'H';
  const greetingRest = greeting.trim().slice(1);

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center bg-stationery-dots px-4 sm:px-6 py-20">
      <article className="animate-scene-enter relative w-full max-w-[660px] rounded-2xl border border-[#E6DACB] bg-ruled-paper px-7 sm:px-12 py-10 sm:py-12 shadow-[0_24px_48px_-20px_rgba(68,52,42,0.22)]">
        {/* Letter heading */}
        <h1 className="font-display italic font-bold text-[clamp(1.75rem,4vw,2.4rem)] leading-tight text-[#DF5A82] mb-6">
          For you, {recipientName}
        </h1>

        {/* Greeting with oversized storybook drop cap */}
        <p className="font-body text-[15.5px] sm:text-[17px] leading-[2.05] text-[#2B2420] mb-5">
          <span className="font-display float-left mr-2.5 mt-1 text-[3.3rem] leading-[0.82] font-bold text-[#DF5A82]">
            {dropLetter}
          </span>
          {greetingRest}
        </p>

        {/* Letter body paragraphs */}
        <div className="space-y-5 font-body text-[15.5px] sm:text-[17px] leading-[2.0] text-[#352C27]">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Closing */}
        <div className="mt-8 pt-4 border-t border-[#E6DACB]/70">
          <p className="font-hand text-3xl sm:text-4xl text-[#DF5A82]">
            {closing}
          </p>
        </div>
      </article>

      <button
        type="button"
        onClick={onContinue}
        className="btn-rose mt-8 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-9 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
      >
        <span>One last thing</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </button>
    </section>
  );
}
