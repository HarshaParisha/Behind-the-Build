'use client';
import { useState, useRef } from 'react';
import { Play, Pause, RotateCcw, Maximize, Minimize, X, Info } from 'lucide-react';
function time(s: number) {
  return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
}
export function StudioFilm() {
  const dialog = useRef<HTMLDialogElement>(null),
    film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false),
    [current, seek] = useState(0),
    [duration, setDuration] = useState(20),
    [info, setInfo] = useState(false),
    [wide, setWide] = useState(false),
    [error, setError] = useState(false);
  function toggle() {
    const v = film.current!;
    if (!v.paused) {
      v.pause();
      return;
    }
    if (v.error) v.load();
    setInfo(false);
    setError(false);
    void v.play().catch(() => {
      if (v.error) setError(true);
    });
  }
  function close() {
    dialog.current?.close();
  }
  async function expand() {
    const v = film.current! as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (v.webkitEnterFullscreen && !document.fullscreenEnabled) {
      v.webkitEnterFullscreen();
      return;
    }
    setWide((x) => !x);
  }
  return (
    <>
      <button
        className="film"
        onClick={() => {
          dialog.current?.showModal();
          toggle();
        }}
      >
        <span>
          <Play size={15} fill="currentColor" />
        </span>
        Play studio film
      </button>
      <dialog
        ref={dialog}
        className={'cinema' + (wide ? ' expanded' : '')}
        aria-label="Studio film"
        onClose={() => {
          film.current!.pause();
          film.current!.currentTime = 0;
          setInfo(false);
          setWide(false);
        }}
        onKeyDown={(e) => {
          if (e.key === ' ' && e.target === dialog.current) {
            e.preventDefault();
            toggle();
          }
          if (e.target instanceof HTMLInputElement) return;
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            film.current!.currentTime += e.key === 'ArrowRight' ? 5 : -5;
          }
        }}
      >
        <div className="reelTop">
          <strong>Behind the Build</strong>
          <span>Studio film</span>
          <button
            aria-label="Film description"
            aria-expanded={info}
            aria-controls="transcript"
            onClick={() => {
              film.current?.pause();
              setInfo(!info);
            }}
          >
            <Info size={19} />
          </button>
          <button aria-label="Close film" onClick={close}>
            <X />
          </button>
        </div>
        <div
          className="screen"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <video
            aria-label="Silent studio introduction"
            aria-describedby="transcript"
            ref={film}
            playsInline
            muted
            preload="none"
            src="/studio.mp4"
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => seek(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onError={() => setError(true)}
          />
          {!playing && !info && (
            <button
              className="replay"
              aria-label={error ? 'Retry film' : 'Resume film'}
              onClick={toggle}
            >
              {current >= duration || error ? <RotateCcw /> : <Play fill="currentColor" />}
            </button>
          )}
          {error && <span role="alert">Film unavailable. Reconnect and try again.</span>}
          <div id="transcript" hidden={!info}>
            <h2>Studio film</h2>
            <p>
              A camera crew and a sequence of photographs introduce the studio’s work in video
              editing, social media, brand design, tech events and digital marketing. The film
              closes on the studio logo and Hyderabad, India.
            </p>
            <button onClick={toggle}>Continue film</button>
          </div>
        </div>
        <div className="reelControls">
          <button onClick={toggle} aria-label={playing ? 'Pause film' : 'Play film'}>
            {playing ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" />
            )}
          </button>
          <span>{time(current)}</span>
          <input
            aria-label="Film position"
            type="range"
            min={0}
            max={duration}
            value={current}
            step={0.05}
            onChange={(e) => {
              film.current!.currentTime = e.target.valueAsNumber;
              seek(e.target.valueAsNumber);
            }}
          />
          <span>{time(duration)}</span>
          <button aria-label={wide ? 'Restore view' : 'Expand film'} onClick={expand}>
            {wide ? <Minimize size={19} /> : <Maximize size={19} />}
          </button>
        </div>
      </dialog>
    </>
  );
}
