import { useEffect, useSyncExternalStore } from 'react';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { hub } from '@/lib/audio';
import { music, useMusicState } from '@/lib/music';
import { sfx } from '@/lib/sfx';

/**
 * The visitor's sound button. Nothing plays by itself: the first tap turns sound on
 * (music if the greeting has it, and the sound effects), after that the buttons pause or mute.
 */
export default function MusicControl({ track, withMusic }: { track: string; withMusic: boolean }) {
  const { playing } = useMusicState();
  const audio = useSyncExternalStore(hub.subscribe, hub.getState, hub.getState);

  // Leaving the greeting silences everything.
  useEffect(
    () => () => {
      music.pause();
      hub.setOptIn(false);
    },
    [],
  );
  // The owner picked another track (or turned music off) while it was playing.
  useEffect(() => {
    if (!withMusic) {
      if (music.playing) music.pause();
    } else if (music.playing && music.trackId !== track) {
      void music.play(track);
    }
  }, [track, withMusic]);

  const start = async () => {
    try {
      hub.ensure();
      await hub.resume(); // must happen inside the tap on phones
      hub.setMuted(false);
      hub.setOptIn(true);
      if (withMusic) await music.play(track);
      else sfx.chime();
    } catch {
      /* audio not available on this device: stay silent */
    }
  };

  const toggleMusic = () => {
    if (music.playing) music.pause();
    else void start();
  };

  const soundOn = audio.optIn;
  const showMain = withMusic || !soundOn;

  return (
    <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
      {showMain && (
        <button
          onClick={withMusic ? toggleMusic : () => void start()}
          className="gs-nav-btn"
          style={{ minHeight: '2.4rem', paddingInline: playing ? '0.8rem' : '0.95rem' }}
          aria-label={withMusic ? (playing ? 'Pause music' : 'Play music') : 'Turn sound on'}
        >
          {withMusic ? playing ? <Pause size={15} /> : <Play size={15} /> : <Volume2 size={15} />}
          {!playing && (
            <span className="flex items-center gap-1">
              {withMusic ? <Music2 size={14} /> : null} {withMusic ? 'Play music' : 'Sound on'}
            </span>
          )}
        </button>
      )}
      {soundOn && (
        <button onClick={() => hub.setMuted(!audio.muted)} className="gs-nav-btn" style={{ minHeight: '2.4rem', paddingInline: '0.7rem' }} aria-label={audio.muted ? 'Unmute' : 'Mute'}>
          {audio.muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      )}
    </div>
  );
}
