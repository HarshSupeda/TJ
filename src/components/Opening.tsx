"use client";
import GuestGreeting from "./GuestGreeting";
import { useEffect, useRef, useState } from "react";
import { Crest, Floral, Pillar } from "./Art";

import { useLanguage } from "@/lib/language";
import type { InvitationVariant } from "@/lib/wedding";
import LanguageSwitch from "./LanguageSwitch";
import SilkRibbon from "./SilkRibbon";

type Stage =
  | "sealed"
  | "seal"
  | "flap"
  | "transition"
  | "gates"
  | "tension"
  | "untying"
  | "parting";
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
  parting: { duration: 2800 },
};

export default function Opening({
  variant = "full",
  onDone,
  onStart,
  reduced,
}: {
  variant?: InvitationVariant;
  onDone: () => void;
  onStart: (fromScroll?: boolean) => void;
  reduced: boolean;
}) {
  const short = variant === "short";
  const [stage, setStage] = useState<Stage>("sealed");
  const { t } = useLanguage();
  const touchY = useRef<number | null>(null);
  const started = useRef(false);
  const seal = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    seal.current?.focus();
  }, []);
  useEffect(() => {
    if (stage === "sealed") return;
    const cue = choreography[stage];
    const next = short && stage === "transition" ? undefined : cue.next;
    const timer = window.setTimeout(
      () => (next ? setStage(next) : onDone()),
      reduced ? 35 : cue.duration,
    );
    return () => window.clearTimeout(timer);
  }, [stage, short, reduced, onDone]);
  function begin(fromScroll = false) {
    if (started.current) return;
    started.current = true; // Synchronous guard: a double-tap cannot restart either timeline.
    onStart(fromScroll); // audio.play() is called synchronously inside this trusted click gesture.
    // Refresh can restore a previous scroll offset underneath the paper.
    if (window.scrollY) window.scrollTo({ top: 0, behavior: "instant" });
    setStage("seal");
  }
  const paperVisible = ["sealed", "seal", "flap", "transition"].includes(stage);
  return (
    <div
      className={`opening cinematic stage-${stage}`}
      role="dialog"
      aria-modal="true"
      aria-label={t("Open Jemini and Tejendra’s wedding invitation")}
      tabIndex={-1}
      onWheel={(event) => {
        if (event.deltaY > 15) begin(true);
      }}
      onTouchStart={(event) => {
        touchY.current =
          event.touches.length === 1 ? event.touches[0].clientY : null;
      }}
      onTouchMove={(event) => {
        if (
          touchY.current !== null &&
          event.touches.length === 1 &&
          touchY.current - event.touches[0].clientY > 25
        )
          begin(true);
      }}
      onKeyDown={(event) => {
        if (
          ["ArrowDown", " ", "Enter"].includes(event.key) &&
          !(event.target as Element).closest(".language-switch,.skip-opening")
        ) {
          event.preventDefault();
          begin();
          return;
        }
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
      <LanguageSwitch />
      {!short && (
        <div className="gate-scene">
          {["left", "right"].map((side) => (
            <div className={`gate gate-${side}`} key={side}>
              <div className="gate-carving" />
              <Pillar className="gate-pillar" />
              <Floral variant="spray" className="gate-flowers" />
            </div>
          ))}
          <div className="gate-heading">
            <span className="eyebrow">{t("WITH LOVE & BLESSINGS")}</span>
            <p className="script">{t("Jemini & Tejendra")}</p>
          </div>
          <div className="ribbon-display" aria-hidden="true">
            <SilkRibbon phase={stage} />
            <span className="eyebrow">{t("A BEAUTIFUL BEGINNING")}</span>
          </div>
        </div>
      )}
      {paperVisible && (
        <div className="envelope" onClick={() => begin()}>
          <div className="envelope-pattern">
            <Floral />
            <Floral className="lower-floral" />
          </div>
          <div className="envelope-flap" />
          <div className="envelope-fold envelope-fold-left" />
          <div className="envelope-fold envelope-fold-right" />
          <div className="envelope-bottom" />
          <div className="envelope-topline eyebrow">
            {t("A CELEBRATION OF LOVE & TOGETHERNESS")}
          </div>
          <div className="envelope-center">
            <GuestGreeting envelope />
            <button
              ref={seal}
              className="wax-seal"
              onClick={() => begin()}
              disabled={stage !== "sealed"}
              aria-label={t("Tap seal to open the wedding invitation")}
            >
              <Crest />
            </button>
            <p className="script envelope-request">
              {t("Requests the pleasure")}
              <br />
              {t("of your company")}
            </p>
            <span className="eyebrow tap-prompt">
              {t("Tap seal or scroll to open")}
            </span>
          </div>
          <div className="envelope-foot">
            <span>{t("Jemini & Tejendra")}</span>
            <span>{t("26 · 01 · 2027")}</span>
          </div>
        </div>
      )}
      <button
        className="skip-opening"
        disabled={stage !== "sealed"}
        onClick={onDone}
      >
        {t("Skip introduction")}
      </button>
    </div>
  );
}
