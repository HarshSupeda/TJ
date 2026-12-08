"use client";
import { useEffect, useRef, useState } from "react";
import { Crest, Floral, Pillar } from "./Art";

import SilkRibbon from "./SilkRibbon";

type Stage = "sealed" | "seal" | "flap" | "transition" | "gates" | "tension" | "untying" | "parting";
const choreography: Record<
  Exclude<Stage, "sealed">,
  { duration: number; next?: Stage }
> = {
  seal: { duration: 900, next: "flap" },
  flap: { duration: 1500, next: "transition" },
  transition: { duration: 700, next: "gates" },
  gates: { duration: 400, next: "tension" },
  tension: { duration: 700, next: "untying" },
  untying: { duration: 1800, next: "parting" },
  parting: { duration: 2000 },
};

export default function Opening({
  onDone,
  onStart,
  reduced,
}: {
  onDone: () => void;
  onStart: () => void;
  reduced: boolean;
}) {
  const [stage, setStage] = useState<Stage>("sealed");
  const started = useRef(false);
  const seal = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    seal.current?.focus();
  }, []);
  useEffect(() => {
    if (stage === "sealed") return;
    const cue = choreography[stage];
    const timer = window.setTimeout(
      () => (cue.next ? setStage(cue.next) : onDone()),
      reduced ? 35 : cue.duration,
    );
    return () => window.clearTimeout(timer);
  }, [stage, reduced, onDone]);
  function begin() {
    if (started.current) return;
    started.current = true; // Synchronous guard: a double-tap cannot restart either timeline.
    onStart(); // audio.play() is called synchronously inside this trusted click gesture.
    setStage("seal");
  }
  const paperVisible = ["sealed", "seal", "flap", "transition"].includes(stage);
  return (
    <div
      className={`opening cinematic stage-${stage}`}
      role="dialog"
      aria-modal="true"
      aria-label="Open Tejendra and Jemini's wedding invitation"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === "Escape") onDone();
        if (event.key !== "Tab") return;
        event.preventDefault();
        const buttons = Array.from(
          event.currentTarget.querySelectorAll<HTMLButtonElement>(
            "button:not([disabled])",
          ),
        );
        if (!buttons.length) {
          event.currentTarget.focus();
          return;
        }
        const index = buttons.indexOf(
          document.activeElement as HTMLButtonElement,
        );
        buttons[
          (index + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length
        ]?.focus();
      }}
    >
      <div className="gate-scene">
        {["left", "right"].map((side) => (
          <div className={`gate gate-${side}`} key={side}>
            <div className="gate-carving" />
            <Pillar className="gate-pillar" />
            <Floral variant="spray" className="gate-flowers" />
          </div>
        ))}
        <div className="gate-heading">
          <span className="eyebrow">WITH LOVE & BLESSINGS</span>
          <p className="script">Tejendra & Jemini</p>
        </div>
        <div className="ribbon-display" aria-hidden="true">
          <SilkRibbon phase={stage} />
          <span className="eyebrow">A BEAUTIFUL BEGINNING</span>
        </div>
      </div>
      {paperVisible && (
        <div className="envelope">
          <div className="envelope-pattern">
            <Floral />
            <Floral className="lower-floral" />
          </div>
          <div className="envelope-flap" />
          <div className="envelope-fold envelope-fold-left" />
          <div className="envelope-fold envelope-fold-right" />
          <div className="envelope-bottom" />
          <div className="envelope-topline eyebrow">
            A CELEBRATION OF LOVE & TOGETHERNESS
          </div>
          <div className="envelope-center">
            <button
              ref={seal}
              className="wax-seal"
              onClick={begin}
              disabled={stage !== "sealed"}
              aria-label="Tap seal to open the wedding invitation"
            >
              <Crest />
            </button>
            <p className="script envelope-request">
              Requests the pleasure
              <br />
              of your company
            </p>
            <span className="eyebrow tap-prompt">TAP SEAL TO OPEN</span>
          </div>
          <div className="envelope-foot">
            <span>TEJENDRA & JEMINI</span>
            <span>26 · 01 · 2027</span>
          </div>
        </div>
      )}
      <button
        className="skip-opening"
        disabled={stage !== "sealed"}
        onClick={onDone}
      >
        Skip introduction
      </button>
    </div>
  );
}
