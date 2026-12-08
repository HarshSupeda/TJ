"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export function useWeddingAudio() {
  const element = useRef<HTMLAudioElement | null>(null);
  const context = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const frame = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const start = useCallback(() => {
    let audio = element.current;
    if (!audio) {
      // Place the supplied “Saibo” by Kirtidan Gadhvi recording at public/audio/saibo.mp3.
      audio = new Audio("/audio/saibo.mp3");
      audio.loop = true;
      audio.preload = "none";
      audio.volume = 0;
      audio.addEventListener("playing", () => {
        setPlaying(true);
        setUnavailable(false);
      });
      audio.addEventListener("pause", () => setPlaying(false));
      audio.addEventListener("error", () => {
        setPlaying(false);
        setUnavailable(true);
      });
      element.current = audio;
      try {
        const Constructor =
          window.AudioContext ||
          (
            window as typeof window & {
              webkitAudioContext?: typeof AudioContext;
            }
          ).webkitAudioContext;
        if (Constructor) {
          const ctx = new Constructor();
          const level = ctx.createGain();
          level.gain.value = 0;
          ctx.createMediaElementSource(audio).connect(level);
          level.connect(ctx.destination);
          context.current = ctx;
          gain.current = level;
          audio.volume = 1; // Web Audio gain supports smooth fades on iOS, where element volume may be fixed.
        }
      } catch {
        /* HTMLAudio volume fade remains available without Web Audio. */
      }
    }
    if (!audio.paused && !audio.error) return;
    setUnavailable(false);
    if (audio.error) audio.load();
    const ctx = context.current,
      level = gain.current;
    if (ctx && level) {
      void ctx.resume().catch(() => {});
      level.gain.cancelScheduledValues(ctx.currentTime);
      level.gain.setValueAtTime(0, ctx.currentTime);
      level.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 2.5);
    } else {
      cancelAnimationFrame(frame.current);
      audio.volume = 0;
      const started = performance.now();
      const fade = (now: number) => {
        if (!element.current) return;
        const progress = Math.min(1, (now - started) / 2500);
        element.current.volume = progress * 0.55;
        if (progress < 1) frame.current = requestAnimationFrame(fade);
      };
      frame.current = requestAnimationFrame(fade);
    }
    // Do not await anything before play(): this call must retain the envelope's user activation.
    void audio.play().catch(() => {
      setPlaying(false);
      setUnavailable(true);
    });
  }, []);

  const toggle = useCallback(() => {
    if (element.current && !element.current.paused) {
      element.current.pause();
      cancelAnimationFrame(frame.current);
    } else start();
  }, [start]);
  const toggleMute = useCallback(() => {
    if (!element.current) return;
    element.current.muted = !element.current.muted;
    setMuted(element.current.muted);
  }, []);
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      element.current?.pause();
      if (element.current) {
        element.current.removeAttribute("src");
        element.current.load();
      }
      void context.current?.close().catch(() => {});
    },
    [],
  );
  return { start, toggle, toggleMute, playing, muted, unavailable };
}

export function AudioControls({
  audio,
}: {
  audio: ReturnType<typeof useWeddingAudio>;
}) {
  return (
    <div className="audio-controls" aria-label="Background music controls">
      <span className="audio-status" role="status">
        {audio.unavailable ? "Music unavailable" : ""}
      </span>
      <button
        className={`audio-toggle ${audio.playing && !audio.muted ? "is-playing" : ""}`}
        onClick={audio.toggle}
        aria-pressed={audio.playing}
        aria-label={audio.playing ? "Pause Saibo" : "Play Saibo"}
        title={audio.playing ? "Pause Saibo" : "Play Saibo"}
      >
        <span className="soundwave" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} />
          ))}
        </span>
      </button>
      <button
        className="audio-mute"
        onClick={audio.toggleMute}
        disabled={!audio.playing}
        aria-pressed={audio.muted}
        aria-label={audio.muted ? "Unmute Saibo" : "Mute Saibo"}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M4 9h4l5-4v14l-5-4H4Z" />
          {audio.muted ? (
            <path d="m17 9 5 6m0-6-5 6" />
          ) : (
            <path d="M17 8q5 4 0 8" />
          )}
        </svg>
      </button>
    </div>
  );
}
