// Place the supplied recording of Taylor Swift’s “Lover” at public/audio/Lover.mp3.
const track = "/audio/Lover.mp3";
const fadeSeconds = 2;
const volume = 0.55;

export class WeddingPlayer {
  private audio = new Audio();
  private context?: AudioContext;
  private gain?: GainNode;
  private generation = 0;
  private frame = 0;
  private retry?: AbortController;
  private manuallyPaused = false;

  constructor(
    private report: (playing: boolean, unavailable: boolean) => void,
  ) {
    this.audio.preload = "none";
    this.audio.loop = true;
    this.audio.src = track;
    this.audio.onplaying = () => this.status();
    this.audio.onpause = () => this.status();
    this.audio.onerror = () => {
      this.cancel();
      this.status(true);
    };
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
    const unavailable = failed || !!this.audio.error;
    this.report(!this.audio.paused && !unavailable, unavailable);
  }

  private cancel() {
    ++this.generation;
    cancelAnimationFrame(this.frame);
    this.retry?.abort();
    this.retry = undefined;
    if (this.context && this.gain) {
      this.gain.gain.cancelScheduledValues(this.context.currentTime);
    }
  }

  private fadeIn() {
    if (this.gain && this.context) {
      const now = this.context.currentTime;
      this.gain.gain.setValueAtTime(0, now);
      this.gain.gain.linearRampToValueAtTime(volume, now + fadeSeconds);
      return;
    }
    this.audio.volume = 0;
    const begin = performance.now();
    const step = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - begin) / (fadeSeconds * 1000)));
      this.audio.volume = volume * t;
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

  private play(fromScroll = false) {
    this.cancel();
    this.manuallyPaused = false;
    const generation = this.generation;
    if (this.audio.error) this.audio.load();
    if (fromScroll && this.context?.state === "suspended") this.onNextTap();
    // Start both calls synchronously to preserve the browser’s user activation.
    const resumed = this.context?.resume();
    this.fadeIn();
    void Promise.all([this.audio.play(), resumed])
      .then(() => {
        if (generation !== this.generation) return;
        this.retry?.abort();
        this.retry = undefined;
        this.status();
      })
      .catch((err: DOMException) => {
        if (generation !== this.generation) return;
        if (fromScroll && err.name === "NotAllowedError") this.onNextTap();
        else this.status(true);
      });
  }

  open(scroll: boolean) {
    if (this.audio.paused && !this.manuallyPaused) this.play(scroll);
  }

  toggle() {
    if (this.audio.paused || this.retry) {
      this.play();
      return;
    }
    this.cancel();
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
