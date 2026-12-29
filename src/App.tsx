/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useState} from 'react';
import {AmbientChrome} from './components/AmbientChrome';
import {ConfettiOverlay} from './components/ConfettiOverlay';
import {CakeCutScene} from './components/scenes/CakeCutScene';
import {EnvelopeScene} from './components/scenes/EnvelopeScene';
import {FinaleScene} from './components/scenes/FinaleScene';
import {LetterScene} from './components/scenes/LetterScene';
import {MemoriesScene} from './components/scenes/MemoriesScene';
import {RoomRevealScene} from './components/scenes/RoomRevealScene';
import {WishScene} from './components/scenes/WishScene';
import {
  DEFAULT_SURPRISE_CONFIG,
  SCENE_ORDER,
  type SceneId,
} from './types/surprise';
import {soundEngine} from './utils/sound';

export default function App() {
  const config = DEFAULT_SURPRISE_CONFIG;
  const [scene, setScene] = useState<SceneId>('envelope');
  const [highestUnlockedIndex, setHighestUnlockedIndex] = useState(0);
  const [muted, setMuted] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<'gentle' | 'big'>('big');

  const fireConfetti = useCallback((intensity: 'gentle' | 'big' = 'big') => {
    setConfettiIntensity(intensity);
    setConfettiKey((prev) => prev + 1);
  }, []);

  const goToScene = useCallback((next: SceneId) => {
    setScene(next);
    const nextIdx = SCENE_ORDER.indexOf(next);
    setHighestUnlockedIndex((prev) => Math.max(prev, nextIdx));
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  };

  const handleReplay = () => {
    soundEngine.playSoftPop();
    setScene('envelope');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <ConfettiOverlay burstKey={confettiKey} intensity={confettiIntensity} />

      <AmbientChrome
        currentScene={scene}
        muted={muted}
        onToggleMute={handleToggleMute}
        onJumpScene={(target) => {
          soundEngine.playSoftPop();
          goToScene(target);
        }}
        highestUnlockedIndex={highestUnlockedIndex}
      />

      {scene === 'envelope' && (
        <EnvelopeScene
          onOpen={() => {
            fireConfetti('gentle');
            goToScene('dark-room');
          }}
        />
      )}

      {(scene === 'dark-room' || scene === 'celebration') && (
        <RoomRevealScene
          recipientName={config.recipientName}
          year={config.year}
          initialLit={scene === 'celebration'}
          onLightsFullyOn={() => {
            fireConfetti('big');
            setScene('celebration');
            setHighestUnlockedIndex((prev) =>
              Math.max(prev, SCENE_ORDER.indexOf('celebration')),
            );
          }}
          onContinue={() => {
            soundEngine.playSoftPop();
            goToScene('cake');
          }}
        />
      )}

      {scene === 'cake' && (
        <CakeCutScene
          year={config.year}
          onCakeCut={() => {
            fireConfetti('big');
          }}
          onContinue={() => {
            soundEngine.playSoftPop();
            goToScene('wish');
          }}
        />
      )}

      {scene === 'wish' && (
        <WishScene
          onWishMade={() => {
            soundEngine.playWishStar();
            fireConfetti('gentle');
          }}
          onContinue={() => {
            soundEngine.playSoftPop();
            goToScene('memories');
          }}
        />
      )}

      {scene === 'memories' && (
        <MemoriesScene
          memories={config.memories}
          onContinue={() => {
            soundEngine.playSoftPop();
            goToScene('letter');
          }}
        />
      )}

      {scene === 'letter' && (
        <LetterScene
          recipientName={config.recipientName}
          greeting={config.letterGreeting}
          paragraphs={config.letterParagraphs}
          closing={config.letterClosing}
          onContinue={() => {
            soundEngine.playFinaleChord();
            fireConfetti('big');
            goToScene('finale');
          }}
        />
      )}

      {scene === 'finale' && (
        <FinaleScene
          recipientName={config.recipientName}
          senderName={config.senderName}
          year={config.year}
          finaleLine={config.finaleLine}
          onReplay={handleReplay}
        />
      )}
    </main>
  );
}
