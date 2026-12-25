import type { CSSProperties } from 'react';
import { Pixels } from './parts';
import type { Skin } from './types';
import './pixel-quest.css';

const INK = { b: '#2f6fd1', s: '#ffcf9f', k: '#1a1c2c', p: '#e8657f', r: '#e0323c', g: '#3fae5a', w: '#ffffff', n: '#7a4a2a', y: '#ffd23f', o: '#e09a1a', l: '#d8dde6', c: '#cfe9f8', d: '#a9b3c4', m: '#ff9d4a' };
const HERO = ['...bbbbbb...', '..bbbbbbbb..', '..bbssssss..', '..bbskssks..', '..bbssssss..', '...bsspss...', '..rrrrrrrr..', '.r.gggggg...', '..sggggggs..', '..sggyyggs..', '...gggggg...', '...nnnnnn...', '...nn..nn...', '...kk..kk...'];
const COIN = ['..yyyy..', '.ywyyyo.', '.ywyyyo.', '.ywyyyo.', '.ywyyyo.', '.ywyyyo.', '.ywyyyo.', '..yyyy..'];
const HEART = ['.rr.rr.', 'rwrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'];
const CLOUD = ['.......wwwww........', '.....wwwwwwwww......', '...wwwwwwwwwwwww....', '..wwwwwwwwwwwwwwww..', '.wwwwwwwwwwwwwwwwww.', 'wwwwwwwwwwwwwwwwwwww', 'cccccccccccccccccccc'];
const CASTLE = ['....r............r....', '....rrr..........rrr..', '....l............l....', '..l.l.l........l.l.l..', '..lllll.l.l.l..lllll..', '..lkdkl.lllll..lkdkl..', '..llllllllllllllllll..', '..lllllllkkkklllllll..', '..lkdkllkkkkkkllkdkl..', '..llllllkkkkkkllllll..', '..ddddddkkkkkkdddddd..', '..llllllkkkkkkllllll..'];
const BUSH = ['....gggg....', '..gggggggg..', '.gggwggggwg.', 'gggggggggggg', 'gggggggggggg'];

/** One level per page. The hero runs to the next checkpoint with a jump; the last level has the castle. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total }) => {
    const p = total > 1 ? index / (total - 1) : 0;
    return (
      <div className="pq" data-jump={index % 2} style={{ '--p': p, '--i': index } as CSSProperties}>
        <Pixels map={CLOUD} ink={INK} className="pq-cloud pq-cloud-a" /><Pixels map={CLOUD} ink={INK} className="pq-cloud pq-cloud-b" /><Pixels map={CLOUD} ink={INK} className="pq-cloud pq-cloud-c" />
        <div className="pq-far" />
        {p === 1 && <Pixels map={CASTLE} ink={INK} className="pq-castle" />}
        <Pixels map={BUSH} ink={INK} className="pq-bush pq-bush-a" /><Pixels map={BUSH} ink={INK} className="pq-bush pq-bush-b" />
        <div className="pq-coins">{[0, 1, 2].map((i) => <div key={i} style={{ animationDelay: `${i * 0.16}s` }}><Pixels map={COIN} ink={INK} /></div>)}</div>
        <div className="pq-ground" />
        <div className="pq-run"><div className="pq-hero"><Pixels map={HERO} ink={INK} /></div></div>
      </div>
    );
  },
  Chrome: ({ index, total, year }) => (
    <div className="pq-hud">
      <span>{[0, 1, 2].map((i) => <Pixels key={i} map={HEART} ink={INK} />)}</span>
      <b>LV {index + 1}/{total}</b>
      <span><Pixels map={COIN} ink={INK} /><b>{year}</b></span>
    </div>
  ),
};

export default skin;
