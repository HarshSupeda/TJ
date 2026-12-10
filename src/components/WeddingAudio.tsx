"use client";
import { useLanguage } from "@/lib/language";
import { useCallback, useEffect, useRef, useState } from "react";
import { WeddingPlayer } from "@/lib/wedding-player";
export function useWeddingAudio() {
  const { language } = useLanguage();
  const player = useRef<WeddingPlayer | null>(null);
  const [state, setState] = useState({
    playing: false,
    unavailable: false,
    source: language,
  });
  const getPlayer = useCallback(
    () =>
      (player.current ??= new WeddingPlayer(
        language,
        (playing, unavailable, source) =>
          setState({ playing, unavailable, source }),
      )),
    [language],
  );
  useEffect(() => {
    player.current?.select(language);
  }, [language]);
  useEffect(
    () => () => {
      player.current?.dispose();
      player.current = null;
    },
    [],
  );
  return {
    ...state,
    start: (scroll = false) => getPlayer().open(language, scroll),
    toggle: () => getPlayer().toggle(),
  };
}
export function AudioControls({
  audio,
}: {
  audio: ReturnType<typeof useWeddingAudio>;
}) {
  const { t, language } = useLanguage();
  const source = audio.playing ? audio.source : language;
  const label = t(
    source === "en"
      ? audio.playing
        ? "Pause AngelBaby"
        : "Play AngelBaby"
      : audio.playing
        ? "Pause Saibo"
        : "Play Saibo",
  );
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
