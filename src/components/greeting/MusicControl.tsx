import { useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MusicEngine } from '@/lib/music';

/** Never autoplays: music starts only when the visitor presses Play. */
export default function MusicControl({ track }: { track: string }) {
  const engine = useRef<MusicEngine | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    return () => {
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  // Changing the track while playing restarts with the new one.
  useEffect(() => {
    if (engine.current?.playing) void engine.current.play(track);
  }, [track]);

  const toggle = async () => {
    if (!engine.current) engine.current = new MusicEngine();
    const e = engine.current;
    if (e.playing) {
      e.pause();
      setPlaying(false);
    } else {
      try {
        await e.play(track);
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (!engine.current) return;
    const m = !muted;
    engine.current.setMuted(m);
    setMuted(m);
  };

  return (
    <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
      <button onClick={toggle} className="gs-nav-btn" style={{ minHeight: '2.4rem', paddingInline: playing ? '0.8rem' : '0.95rem' }} aria-label={playing ? 'Pause music' : 'Play music'}>
        {playing ? <Pause size={15} /> : <Play size={15} />}
        {!playing ? (
          <span className="flex items-center gap-1">
            <Music2 size={14} /> Play music
          </span>
        ) : null}
      </button>
      {playing && (
        <button onClick={toggleMute} className="gs-nav-btn" style={{ minHeight: '2.4rem', paddingInline: '0.7rem' }} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      )}
    </div>
  );
}
