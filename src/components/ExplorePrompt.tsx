"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/language";
import styles from "./ExplorePrompt.module.css";

const storageKey = "wedding:explored";
let dismissedInPage = false;

function alreadyExplored() {
  try {
    return dismissedInPage || sessionStorage.getItem(storageKey) === "1";
  } catch {
    return dismissedInPage;
  }
}

// Mounted only once the opening overlay has left the DOM.
export default function ExplorePrompt() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"waiting" | "visible" | "dismissed">(
    "waiting",
  );

  const dismiss = useCallback(() => {
    dismissedInPage = true;
    setPhase("dismissed");
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // The in-page flag still covers invitation replays with storage disabled.
    }
  }, []);

  const dismissed = phase === "dismissed";
  useEffect(() => {
    if (dismissed || alreadyExplored()) return;
    const onScroll = () => {
      if (window.scrollY <= 35) return;
      dismiss();
    };
    const timer = window.setTimeout(() => {
      if (window.scrollY > 35) onScroll();
      else if (!dismissedInPage) setPhase("visible");
    }, 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dismiss, dismissed]);

  return (
    <AnimatePresence>
      {phase === "visible" && (
        <motion.button
          type="button"
          data-explore=""
          className={styles.prompt}
          initial={reduced ? false : { opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          exit={{
            opacity: 0,
            y: reduced ? 0 : 10,
            transition: { duration: reduced ? 0 : 0.25 },
          }}
          onClick={() => {
            dismiss();
            window.scrollBy({
              top: Math.min(window.innerHeight * 0.55, 520),
              behavior: reduced ? "instant" : "smooth",
            });
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M2.5 10.5 8 5l5.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t("Swipe up to explore")}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
