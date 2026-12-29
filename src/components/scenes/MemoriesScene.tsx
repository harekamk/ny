import {useEffect, useRef, useState, type TouchEvent} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight, Images, X} from 'lucide-react';
import type {MemoryItem} from '../../types/surprise';

interface MemoriesSceneProps {
  memories: MemoryItem[];
  onContinue: () => void;
}

const TAPE_COLORS = [
  'bg-[#F9CBD8]/85',
  'bg-[#F6DF9C]/85',
  'bg-[#D8CBF0]/85',
  'bg-[#C4E1CE]/85',
  'bg-[#BDD8F0]/85',
  'bg-[#F9D0B6]/85',
];

export function MemoriesScene({memories, onContinue}: MemoriesSceneProps) {
  const [focusedMemory, setFocusedMemory] = useState<MemoryItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const openMemory = (memory: MemoryItem) => {
    setFocusedMemory(memory);
    setActivePhotoIndex(0);
  };

  const closeMemory = () => {
    setFocusedMemory(null);
    setActivePhotoIndex(0);
  };

  const showPrev = () => {
    if (!focusedMemory || focusedMemory.images.length <= 1) {
      return;
    }
    setActivePhotoIndex((prev) =>
      prev === 0 ? focusedMemory.images.length - 1 : prev - 1,
    );
  };

  const showNext = () => {
    if (!focusedMemory || focusedMemory.images.length <= 1) {
      return;
    }
    setActivePhotoIndex((prev) =>
      prev === focusedMemory.images.length - 1 ? 0 : prev + 1,
    );
  };

  useEffect(() => {
    if (!focusedMemory) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMemory();
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev === 0 ? focusedMemory.images.length - 1 : prev - 1,
        );
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) =>
          prev === focusedMemory.images.length - 1 ? 0 : prev + 1,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedMemory]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) {
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = endX - touchStartXRef.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        showPrev();
      } else {
        showNext();
      }
    }
    touchStartXRef.current = null;
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-stationery-dots px-6 py-20 text-center">
      <div className="animate-scene-enter relative z-10 flex w-full max-w-5xl flex-col items-center">
        <h1 className="font-display text-[clamp(2.15rem,5vw,3.5rem)] leading-[1.1] tracking-tight text-[#2B2420] text-balance max-w-2xl">
          Some moments are
          <br />
          <span className="italic font-normal">worth keeping forever.</span>
        </h1>

        <p className="font-body mt-4 text-sm sm:text-base text-[#6E625B] max-w-md leading-relaxed">
          Tap any memory card to flip through all the photos inside.
        </p>

        {/* Expanded Polaroid scrapbook gallery */}
        <div className="mt-12 grid w-full grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 items-center">
          {memories.map((mem, idx) => {
            const cover = mem.images[0];
            const count = mem.images.length;
            const hasMultiple = count > 1;
            const isLastCentered = idx === memories.length - 1 && memories.length % 3 === 1;
            const isTabletSpan = idx === memories.length - 1 && memories.length % 2 === 1;

            return (
              <div
                key={mem.id}
                className={`relative mx-auto w-full max-w-[270px] ${
                  isTabletSpan ? 'sm:col-span-2 lg:col-span-1' : ''
                } ${isLastCentered ? 'lg:col-start-2' : ''}`}
                style={{transform: `rotate(${mem.tiltDeg}deg)`}}
              >
                {/* Stacked peeking Polaroid backing card when memory has multiple photos */}
                {hasMultiple && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-sm border border-[#E5D9CA] bg-[#FBF6EE] shadow-md transition-transform duration-300"
                    style={{
                      transform: idx % 2 === 0 ? 'rotate(6deg) translate(7px, 5px)' : 'rotate(-6deg) translate(-7px, 5px)',
                    }}
                  />
                )}

                <button
                  type="button"
                  onClick={() => openMemory(mem)}
                  className="group relative z-10 block w-full rounded-sm border border-[#ECE2D6] bg-[#FFFCF8] p-3 pb-4 shadow-[0_14px_30px_-10px_rgba(68,52,42,0.22)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-[1.03] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82]"
                >
                  {/* Washi tape strip */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-[2px] shadow-xs ${TAPE_COLORS[idx % TAPE_COLORS.length]} ${
                      idx % 2 === 1 ? 'rotate-2' : '-rotate-2'
                    }`}
                  />

                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#F3ECE2]">
                    <img
                      src={cover}
                      alt={mem.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <p className="font-hand mt-3 text-[1.35rem] leading-tight text-[#4D413B]">
                    {mem.caption}
                  </p>

                  {/* Clean unboxed photo count */}
                  {hasMultiple && (
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#8C7B72]">
                      <Images className="h-3 w-3" />
                      <span>{count} photos</span>
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="btn-rose mt-14 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] focus-visible:ring-offset-2"
        >
          <span>Read your letter</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>
      </div>

      {/* Multi-photo interactive memory viewer */}
      {focusedMemory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={focusedMemory.caption}
          onClick={closeMemory}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2420]/65 p-4 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-rise-in relative flex w-full max-w-lg flex-col rounded-md border border-[#ECE2D6] bg-[#FFFCF8] p-4 pb-6 shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeMemory}
              aria-label="Close memory"
              className="absolute -top-3.5 -right-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DAD0] bg-white text-[#2B2420] shadow-md hover:text-[#DF5A82] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Active photo viewport with swipe & prev/next controls */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex aspect-[4/5] max-h-[65vh] w-full items-center justify-center overflow-hidden rounded-xs bg-[#F3ECE2]"
            >
              <img
                key={`${focusedMemory.id}-${activePhotoIndex}`}
                src={focusedMemory.images[activePhotoIndex]}
                alt={`${focusedMemory.caption} — photo ${activePhotoIndex + 1} of ${focusedMemory.images.length}`}
                referrerPolicy="no-referrer"
                className="animate-scene-enter h-full w-full object-contain"
              />

              {focusedMemory.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFCF8]/90 text-[#2B2420] shadow-md backdrop-blur-xs transition-transform hover:scale-105 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFCF8]/90 text-[#2B2420] shadow-md backdrop-blur-xs transition-transform hover:scale-105 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + quiet counter */}
            <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
              <p className="font-hand text-left text-2xl sm:text-[1.7rem] leading-tight text-[#3E332D]">
                {focusedMemory.caption}
              </p>
              <span className="text-xs font-medium tabular-nums text-[#8C7B72] whitespace-nowrap shrink-0">
                {activePhotoIndex + 1} / {focusedMemory.images.length}
              </span>
            </div>

            {/* Thumbnail strip when a memory has 2+ photos */}
            {focusedMemory.images.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto pb-1">
                {focusedMemory.images.map((imgSrc, imgIdx) => {
                  const isActive = imgIdx === activePhotoIndex;
                  return (
                    <button
                      key={`${focusedMemory.id}-thumb-${imgIdx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(imgIdx)}
                      aria-label={`View photo ${imgIdx + 1}`}
                      className={`h-14 w-14 shrink-0 overflow-hidden rounded-xs transition-all cursor-pointer ${
                        isActive
                          ? 'ring-2 ring-[#DF5A82] ring-offset-2 opacity-100 scale-105'
                          : 'opacity-55 hover:opacity-85'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
