import type { PageType } from '@/types';
import { Pixels } from './parts';
import type { Skin } from './types';
import './retro-desktop.css';

/* 16×16 pixel icons, one letter per pixel */
const INK: Record<string, string> = { k: '#000', g: '#808080', l: '#c0c0c0', w: '#fff', b: '#0000a8', n: '#00a800', y: '#ffe14d', o: '#c99700', r: '#e01f1f' };
const ICONS = {
  pc: ['................', '.kkkkkkkkkkkkkk.', '.kllllllllllllk.', '.klkkkkkkkkkkgk.', '.klkbbbbbbbbkgk.', '.klkbwwbbbbbkgk.', '.klkbwbbbbbbkgk.', '.klkbbbbbbbbkgk.', '.klkbbbbbbbbkgk.', '.klkkkkkkkkkkgk.', '.kllllllllnlggk.', '.kkkkkkkkkkkkkk.', '....kllllllk....', '..kkkkkkkkkkkk..', '..klllllllllgk..', '..kkkkkkkkkkkk..'],
  bin: ['......kkkk......', '...kkkkwwkkkk...', '..kwwwwwwwwwwk..', '..kkkkkkkkkkkk..', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kwlwlwlwgk...', '...kkkkkkkkkk...', '................', '................'],
  folder: ['................', '................', '..kkkkk.........', '.kyyyyyk........', '.kyyyyyykkkkkkk.', '.kyyyyyyyyyyyyk.', '.kwwwwwwwwwwwok.', '.kwyyyyyyyyyyok.', '.kwyyyyyyyyyyok.', '.kwyyyyyyyyyyok.', '.kwyyyyyyyyyyok.', '.kwyyyyyyyyyyok.', '.kooooooooooook.', '.kkkkkkkkkkkkkk.', '................', '................'],
  mail: ['................', '................', '................', '.kkkkkkkkkkkkkk.', '.kwwwwwwwwwwwwk.', '.kwkwwwwwwwwkwk.', '.kwwkwwrrwwkwwk.', '.kwwwkrrrrkwwwk.', '.kwwkwkrrkwkwwk.', '.kwkwwwkkwwwkwk.', '.kkwwwwwwwwwwkk.', '.kkkkkkkkkkkkkk.', '................', '................', '................', '................'],
  cool: ['....kkkkkkkk....', '..kkyyyyyyyykk..', '.kyyyyyyyyyyyyk.', '.kyyyyyyyyyyyyk.', 'kyyyyyyyyyyyyyyk', 'kkkkkkkkkkkkkkkk', 'kykkwkkyykkwkkyk', 'kykkkkkyykkkkkyk', 'kyykkkyyyykkkyyk', 'kyyyyyyyyyyyyyyk', 'kyykyyyyyyyykyyk', '.kyykyyyyyykyyk.', '.kyyykkkkkkyyyk.', '..kkyyyyyyyykk..', '....kkkkkkkk....', '................'],
};
type Icon = keyof typeof ICONS;

const WINDOWS: Record<PageType, { title: string; icon: Icon; menu?: boolean }> = {
  welcome: { title: 'welcome.exe', icon: 'cool' },
  message: { title: 'message.txt - Notepad', icon: 'mail', menu: true },
  memories: { title: 'C:\\Memories', icon: 'folder', menu: true },
  wishes: { title: 'wishes.doc', icon: 'mail', menu: true },
  final: { title: 'surprise.exe', icon: 'cool' },
  custom: { title: 'untitled.txt', icon: 'folder' },
};

/** A 90s desktop: bevelled windows, a taskbar and last year in the recycle bin. */
const skin: Skin = {
  Scene: ({ year }) => (
    <div className="rd-icons">
      {([['pc', 'My Computer'], ['folder', 'Memories'], ['mail', 'Inbox (1)'], ['bin', String(Number(year) - 1)]] as [Icon, string][]).map(([icon, label]) => (
        <span key={icon}>
          <Pixels map={ICONS[icon]} ink={INK} />
          <b>{label}</b>
        </span>
      ))}
    </div>
  ),
  Chrome: () => <div className="rd-clock">12:00 AM</div>,
  Frame: ({ type, index, total, year, children }) => {
    const win = WINDOWS[type];
    return (
      <div className="rd-desk">
        <div className="rd-win">
          <div className="rd-title" aria-hidden>
            <Pixels map={ICONS[win.icon]} ink={INK} />
            <span>{win.title}</span>
            <i>_</i>
            <i>□</i>
            <i>×</i>
          </div>
          {win.menu && (
            <div className="rd-menu" aria-hidden>
              {['File', 'Edit', 'View', 'Help'].map((m) => (
                <span key={m}>
                  <u>{m[0]}</u>
                  {m.slice(1)}
                </span>
              ))}
            </div>
          )}
          <div className="rd-body">{children}</div>
          <div className="rd-status" aria-hidden>
            <span>
              Window {index + 1} of {total}
            </span>
            <span>{year}</span>
          </div>
        </div>
      </div>
    );
  },
  Ornament: ({ type, year }) =>
    type === 'welcome' ? (
      <div className="rd-load" aria-hidden>
        <span>Installing {year}…</span>
        <div>
          <i />
        </div>
      </div>
    ) : null,
};

export default skin;
