import {Volume2, VolumeX} from 'lucide-react';
import {SCENE_ORDER, type SceneId} from '../types/surprise';

interface AmbientChromeProps {
  currentScene: SceneId;
  muted: boolean;
  onToggleMute: () => void;
  onJumpScene: (scene: SceneId) => void;
  highestUnlockedIndex: number;
}

export function AmbientChrome({
  currentScene,
  muted,
  onToggleMute,
  onJumpScene,
  highestUnlockedIndex,
}: AmbientChromeProps) {
  const isDark = currentScene === 'dark-room';
  const currentIndex = SCENE_ORDER.indexOf(currentScene);

  return (
    <>
      {/* Subtle sound toggle */}
      <div className="fixed top-4 right-4 z-40">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          className={`inline-flex h-[42px] w-[42px] items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] ${
            isDark
              ? 'bg-white/10 text-amber-100 hover:bg-white/18 border border-white/15 backdrop-blur-sm'
              : 'bg-[#FFFCF6]/88 text-[#4E423C] hover:bg-white border border-[#2B2420]/10 shadow-sm backdrop-blur-sm'
          }`}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Subtle bottom chapter progress dots (unlocked steps are clickable) */}
      <nav
        aria-label="Surprise progress"
        className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
      >
        {SCENE_ORDER.map((scene, idx) => {
          const isCurrent = idx === currentIndex;
          const isUnlocked = idx <= highestUnlockedIndex;
          return (
            <button
              key={scene}
              type="button"
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onJumpScene(scene)}
              aria-label={`Step ${idx + 1} of ${SCENE_ORDER.length}`}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF5A82] ${
                isCurrent
                  ? isDark
                    ? 'w-6 bg-amber-300'
                    : 'w-6 bg-[#DF5A82]'
                  : isUnlocked
                    ? isDark
                      ? 'w-2 bg-white/45 hover:bg-white/75 cursor-pointer'
                      : 'w-2 bg-[#DF5A82]/35 hover:bg-[#DF5A82]/65 cursor-pointer'
                    : isDark
                      ? 'w-2 bg-white/15 cursor-default'
                      : 'w-2 bg-[#2B2420]/15 cursor-default'
              }`}
            />
          );
        })}
      </nav>
    </>
  );
}
