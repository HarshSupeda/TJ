"use client";
import { useLanguage } from "@/lib/language";
import { useCallback, useEffect, useRef, useState } from "react";
import { WeddingPlayer } from "@/lib/wedding-player";
export function useWeddingAudio() {
  const player = useRef<WeddingPlayer | null>(null);
  const [state, setState] = useState({ playing: false, unavailable: false });
  const getPlayer = useCallback(
    () =>
      (player.current ??= new WeddingPlayer((playing, unavailable) =>
        setState({ playing, unavailable }),
      )),
    [],
  );
  useEffect(
    () => () => {
      player.current?.dispose();
      player.current = null;
    },
    [],
  );
  return {
    ...state,
    start: (scroll = false) => getPlayer().open(scroll),
    toggle: () => getPlayer().toggle(),
  };
}
export function AudioControls({
  audio,
}: {
  audio: ReturnType<typeof useWeddingAudio>;
}) {
  const { t } = useLanguage();
  const label = t(audio.playing ? "Pause Lover" : "Play Lover");
  return (
    <div className="audio-controls" aria-label={t("Background music controls")}>
      <span className="sr-only" role="status">
        {audio.unavailable ? t("Music unavailable") : ""}
      </span>
      <button
        className={`audio-toggle ${audio.playing ? "is-playing" : ""}`}
        onClick={audio.toggle}
        aria-pressed={audio.playing}
        aria-label={label}
        title={label}
      >
        <span className="soundwave" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} />
          ))}
        </span>
      </button>
    </div>
  );
}
