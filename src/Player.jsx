import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { projects } from './content/site.js';

// Full-screen film player, opened only by a click, so sound never starts on its own.
const films = projects.filter((p) => p.media?.film);
const FRAMES = 12;
const SPEEDS = [1, 1.25, 1.5, 2];
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const icons = {
  close: 'M4 4l12 12M16 4L4 16',
  prev: 'M12 4l-6 6 6 6',
  next: 'M8 4l6 6-6 6',
  play: 'M6 4l10 6-10 6z',
  pause: 'M7 4v12M13 4v12',
  back: 'M10 5l-5 5 5 5M16 5l-5 5 5 5',
  forward: 'M4 5l5 5-5 5M10 5l5 5-5 5',
  sound: 'M3 8v4h3l4 3V5L6 8zM13 7.5a4 4 0 010 5M15.5 5a7 7 0 010 10',
  muted: 'M3 8v4h3l4 3V5L6 8zM13.5 8l4 4M17.5 8l-4 4',
  full: 'M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4',
};

// Keeping focus where it was on a mouse click means Space goes on pausing the film.
function Round({ icon, label, className = '', ...rest }) {
  return (
    <button type="button" className={`round ${className}`} aria-label={label} onMouseDown={(e) => e.preventDefault()} {...rest}>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d={icons[icon]} /></svg>
    </button>
  );
}

export default function Player({ slug, onClose }) {
  const dialog = useRef(null);
  const stage = useRef(null);
  const video = useRef(null);
  const glow = useRef(null);
  const [index, setIndex] = useState(() => films.findIndex((p) => p.slug === slug));
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const film = films[index];

  useEffect(() => {
    const d = dialog.current;
    const v = video.current;
    if (!d.open) d.showModal();
    d.querySelector('.player-play').focus();
    const ctx = glow.current.getContext('2d');
    let id = requestAnimationFrame(function draw() {
      if (v.readyState > 1) {
        ctx.drawImage(v, 0, 0, 32, 18);
        setTime(v.currentTime);
      }
      id = requestAnimationFrame(draw);
    });
    return () => {
      cancelAnimationFrame(id);
      v.pause();
    };
  }, []);

  useEffect(() => {
    video.current.play().catch(() => {});
  }, [index]);

  // The browser's own close event can arrive late, so stop the film right away.
  const leave = () => {
    dialog.current.close();
    onClose();
  };
  const toggle = () => {
    const v = video.current;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const seek = (t) => {
    const v = video.current;
    if (!v.duration) return;
    v.currentTime = Math.min(v.duration, Math.max(0, t));
    setTime(v.currentTime);
  };
  const skip = (s) => seek(video.current.currentTime + s);
  const go = (step) => {
    setTime(0);
    setIndex((i) => (i + step + films.length) % films.length);
  };
  const nextSpeed = () => {
    const s = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    video.current.playbackRate = s;
    setSpeed(s);
  };
  const full = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (stage.current.requestFullscreen) stage.current.requestFullscreen().catch(() => {});
    else video.current.webkitEnterFullscreen?.();
  };
  const scrub = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * video.current.duration);
  };
  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === ' ' && e.target.closest('button')) return;
    const act = { ' ': toggle, ArrowLeft: () => skip(-5), ArrowRight: () => skip(5), Home: () => seek(0), m: () => setMuted((x) => !x), f: full }[e.key];
    if (!act) return;
    e.preventDefault();
    act();
  };

  const done = length ? (time / length) * 100 : 0;
  const frames = Array.from({ length: FRAMES }, (_, i) => (
    <i key={i} style={{ backgroundImage: `url(${film.media.strip})`, backgroundPosition: `calc(50% + ${(FRAMES - 1) / 2 - i} * var(--fw)) 50%` }} />
  ));

  return createPortal(
    <dialog ref={dialog} className="player" aria-label={`${film.name} film`} data-lenis-prevent onCancel={(e) => { e.preventDefault(); leave(); }} onClose={onClose} onKeyDown={onKey}>
      <div className="player-stage" ref={stage}>
        <canvas className="player-glow" ref={glow} width="32" height="18" aria-hidden="true" />
        <div className="player-top">
          <p><strong>{film.name}</strong>{film.line}</p>
          <Round icon="close" label="Close" onClick={leave} />
        </div>
        <div className="player-mid">
          <Round icon="prev" label="Previous film" onClick={() => go(-1)} />
          <div className="player-screen">
            <video ref={video} src={film.media.film} poster={film.media.src} playsInline muted={muted} onClick={toggle}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
              onLoadedMetadata={(e) => { setLength(e.currentTarget.duration); e.currentTarget.playbackRate = speed; }} />
          </div>
          <Round icon="next" label="Next film" onClick={() => go(1)} />
        </div>
        <div className="player-bottom">
          <div className="strip" role="slider" tabIndex={0} aria-label="Film position" aria-valuemin={0} aria-valuemax={Math.round(length)} aria-valuenow={Math.round(time)} aria-valuetext={`${clock(time)} of ${clock(length)}`}
            style={{ '--p': `${done}%` }}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); scrub(e); }}
            onPointerMove={(e) => { if (e.buttons) scrub(e); }}>
            <div className="frames">{frames}</div>
            <div className="frames lit">{frames}</div>
          </div>
          <div className="player-controls">
            <Round icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Play'} className="player-play" onClick={toggle} />
            <Round icon="back" label="Back 5 seconds" className="wide-only" onClick={() => skip(-5)} />
            <Round icon="forward" label="Forward 5 seconds" className="wide-only" onClick={() => skip(5)} />
            <Round icon={muted ? 'muted' : 'sound'} label={muted ? 'Turn sound on' : 'Mute'} onClick={() => setMuted(!muted)} />
            <span className="player-time">{clock(time)} of {clock(length)}</span>
            <span className="player-hint">Space to pause, arrows to skip</span>
            <button type="button" className="round" aria-label={`Speed ${speed}×`} onMouseDown={(e) => e.preventDefault()} onClick={nextSpeed}>{speed}×</button>
            <Round icon="full" label="Full screen" onClick={full} />
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
