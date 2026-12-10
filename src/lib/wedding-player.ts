import type { Language } from "./language";
const tracks = { en: "/audio/AngelBaby.mp3", gu: "/audio/saibo.mp3" } as const;

// A single media element owns both sources. A generation invalidates stale
// play promises and delayed swaps when a guest pauses or changes language.
export class WeddingPlayer {
  private audio = new Audio();
  private context?: AudioContext;
  private gain?: GainNode;
  private generation = 0;
  private timer = 0;
  private frame = 0;
  private retry?: AbortController;
  private wanted = false;
  private manuallyPaused = false;
  private selected: Language;
  private loaded?: Language;

  constructor(
    language: Language,
    private report: (
      playing: boolean,
      unavailable: boolean,
      source: Language,
    ) => void,
  ) {
    this.selected = language;
    this.audio.preload = "none";
    this.audio.loop = true;
    this.audio.onplaying = () => this.status();
    this.audio.onpause = () => this.status();
    this.audio.onerror = () => this.status(true);
    try {
      const Ctx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (Ctx) {
        this.context = new Ctx();
        this.gain = this.context.createGain();
        this.context
          .createMediaElementSource(this.audio)
          .connect(this.gain)
          .connect(this.context.destination);
      }
    } catch {
      this.gain = undefined;
    }
  }

  private status(failed = false) {
    this.report(
      !this.audio.paused && !failed,
      failed,
      this.loaded ?? this.selected,
    );
  }

  private cancel() {
    ++this.generation;
    clearTimeout(this.timer);
    cancelAnimationFrame(this.frame);
    this.retry?.abort();
    this.retry = undefined;
    if (this.gain && this.context) {
      const gain = this.gain.gain,
        now = this.context.currentTime,
        current = gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(current, now);
    }
  }

  private fade(target: number, duration: number, fromZero = false) {
    const gain = this.gain?.gain;
    if (gain && this.context) {
      const now = this.context.currentTime;
      const start = fromZero ? 0 : gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(start, now);
      gain.linearRampToValueAtTime(target, now + duration / 1000);
      return;
    }
    const start = fromZero ? 0 : this.audio.volume,
      begin = performance.now();
    this.audio.volume = start;
    const step = (now: number) => {
      const t = Math.min(1, (now - begin) / duration);
      this.audio.volume = start + (target - start) * t;
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private onNextTap() {
    if (this.retry) return;
    const controller = new AbortController();
    this.retry = controller;
    const unlock = (event: Event) => {
      if ((event.target as Element)?.closest(".audio-toggle")) return;
      if (
        event.type === "pointerdown" &&
        (event as PointerEvent).pointerType === "touch"
      )
        return;
      this.play();
    };
    for (const type of ["pointerdown", "click"])
      document.addEventListener(type, unlock, {
        capture: true,
        signal: controller.signal,
      });
  }

  play(fromScroll = false, duration = 2000) {
    this.cancel();
    this.wanted = true;
    this.manuallyPaused = false;
    const generation = this.generation;
    if (this.loaded !== this.selected) {
      this.audio.pause();
      this.loaded = this.selected;
      this.audio.src = tracks[this.selected];
    } else if (this.audio.error) this.audio.load();
    if (fromScroll && this.context?.state === "suspended") this.onNextTap();
    void this.context?.resume().catch(() => {});
    this.fade(0.55, duration, true);
    void this.audio
      .play()
      .then(() => {
        if (generation !== this.generation) return;
        if (!this.context || this.context.state === "running") {
          this.retry?.abort();
          this.retry = undefined;
        }
        this.status();
      })
      .catch((err: DOMException) => {
        if (generation !== this.generation) return;
        if (fromScroll && err.name === "NotAllowedError") this.onNextTap();
        else {
          this.wanted = false;
          this.status(true);
        }
      });
  }

  select(language: Language) {
    if (this.selected === language) return;
    this.selected = language;
    if (!this.wanted || this.retry) return;
    this.cancel();
    if (this.loaded === language && !this.audio.paused) {
      this.fade(0.55, 600);
      return;
    }
    if (this.audio.paused) {
      this.play(true, 600);
      return;
    }
    this.fade(0, 450);
    this.timer = window.setTimeout(() => this.play(true, 600), 450);
  }

  open(language: Language, scroll: boolean) {
    this.select(language);
    if (!this.wanted && !this.manuallyPaused) this.play(scroll);
  }
  toggle() {
    if (this.audio.paused) {
      this.play();
      return;
    }
    this.cancel();
    this.wanted = false;
    this.manuallyPaused = true;
    this.audio.pause();
    this.status();
  }
  dispose() {
    this.cancel();
    this.audio.onplaying = this.audio.onpause = this.audio.onerror = null;
    this.audio.pause();
    this.audio.removeAttribute("src");
    this.audio.load();
    void this.context?.close().catch(() => {});
  }
}
