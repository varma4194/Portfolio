import { useEffect, useRef, useState } from 'react';
import './AudioPlayer.css';

export interface Track {
  title: string;
  artist: string;
  emoji: string;
  src: string;
  art?: string;
}

function fmt(s: number) {
  if (isNaN(s) || !isFinite(s)) return '0:00';
  const m = Math.floor(s / 60),
    sec = Math.floor(s % 60);
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}

export function AudioPlayer({ tracks, label, tagline }: { tracks: Track[]; label: string; tagline: string }) {
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const progressRef = useRef<HTMLDivElement>(null);

  const track = tracks[idx];

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.8;

    function onTimeUpdate() {
      setCurrent(audio.currentTime);
    }
    function onLoadedMeta() {
      setDuration(audio.duration);
    }
    function onEnded() {
      setIdx((i) => (i + 1) % tracks.length);
    }
    function onPlay() {
      setPlaying(true);
    }
    function onPause() {
      setPlaying(false);
    }
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMeta);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load a track whenever idx changes; autoplay if we were already playing (e.g. skip/ended)
  const wasPlayingRef = useRef(false);
  useEffect(() => {
    const audio = audioRef.current;
    setCurrent(0);
    setDuration(0);
    if (track.src) {
      audio.src = track.src;
      audio.load();
      if (wasPlayingRef.current) {
        audio.play().catch(() => {});
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  function playPause() {
    const audio = audioRef.current;
    if (!track.src) return;
    wasPlayingRef.current = !playing;
    if (playing) audio.pause();
    else audio.play().catch(() => {});
  }
  function next() {
    wasPlayingRef.current = playing;
    setIdx((i) => (i + 1) % tracks.length);
  }
  function prev() {
    wasPlayingRef.current = playing;
    setIdx((i) => (i - 1 + tracks.length) % tracks.length);
  }
  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current;
    if (!audio.duration || !progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
  }

  const pct = duration ? (current / duration) * 100 : 0;

  return (
    <div className="fw-card bmp-card" id="bmp-card">
      <div className="bmp-listening-label">
        <i className="fas fa-headphones" />
        &nbsp; {label}
      </div>
      <div className="bmp-top-row">
        <div className={`bmp-art-wrap${playing ? ' playing' : ''}`} id="bmp-art-wrap">
          {track.art ? (
            <img className="bmp-art-img" id="bmp-art-img" alt="Album art" src={track.art} style={{ display: 'block' }} />
          ) : (
            <div className="bmp-emoji-inner" id="bmp-emoji">
              {track.emoji}
            </div>
          )}
          <div className="bmp-art-glow" />
        </div>
        <div className="bmp-track-info">
          <div className="bmp-title" id="bmp-title">
            {track.title}
          </div>
          <div className="bmp-artist" id="bmp-artist">
            {track.src ? track.artist : 'Add .mp3 src path to this track'}
          </div>
          <div className="bmp-controls">
            <button className="bmp-ctrl-btn" onClick={prev} title="Previous">
              <i className="fas fa-backward-step" />
            </button>
            <button className="bmp-play-btn" id="bmp-play-btn" onClick={playPause}>
              <i className={playing ? 'fas fa-pause' : 'fas fa-play'} id="bmp-play-ico" />
            </button>
            <button className="bmp-ctrl-btn" onClick={next} title="Next">
              <i className="fas fa-forward-step" />
            </button>
            <span className="bmp-tracknum-inline" id="bmp-tracknum">
              {idx + 1} / {tracks.length}
            </span>
          </div>
        </div>
      </div>
      <div className="bmp-progress-wrap">
        <div className="bmp-progress" id="bmp-progress" ref={progressRef} onClick={seek}>
          <div className="bmp-fill" id="bmp-fill" style={{ width: pct + '%' }} />
        </div>
        <div className="bmp-times">
          <span id="bmp-cur">{fmt(current)}</span>
          <span id="bmp-dur">{fmt(duration)}</span>
        </div>
      </div>
      <div className="bmp-tagline">{tagline}</div>
    </div>
  );
}
