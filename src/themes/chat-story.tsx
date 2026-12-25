import type { Skin } from './types';
import './chat-story.css';

const first = (name: string) => [...name.trim()][0]?.toUpperCase() ?? '♥';

/** A chat thread. Bubbles arrive one after another; the typing dots disappear when everything has been said. */
const skin: Skin = {
  kit: true,
  Frame: ({ sender, recipient, index, children }) => (
    <div className="ch-thread">
      <div className="ch-head" aria-hidden>
        <span className="ch-avatar">{first(sender || recipient)}</span>
        <p><b>{sender || 'Someone who cares'}</b><small>online</small></p>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 10l5-3v10l-5-3zM4 6h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /></svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16.500v3a2 2 0 0 1-2.200 2A19 19 0 0 1 2.500 5.200 2 2 0 0 1 4.500 3h3a1.500 1.500 0 0 1 1.500 1.300l.7 3a1.500 1.500 0 0 1-.4 1.400L8 10a15 15 0 0 0 6 6l1.300-1.300a1.500 1.500 0 0 1 1.400-.4l3 .7a1.500 1.500 0 0 1 1.300 1.500z" /></svg>
      </div>
      <p className="ch-day" aria-hidden>{index === 0 ? '1 January · 00:00' : `00:0${Math.min(9, index)}`}</p>
      {children}
      <div className="ch-typing" aria-hidden><i /><i /><i /></div>
    </div>
  ),
};

export default skin;
