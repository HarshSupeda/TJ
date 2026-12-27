"use client";
import GuestGreeting from "./GuestGreeting";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useLanguage, type Phrase } from "@/lib/language";
import LanguageSwitch from "./LanguageSwitch";
import Lenis from "lenis";
import dynamic from "next/dynamic";
import {
  Crest,
  EventArt,
  Floral,
  Lotus,
  Pillar,
  Temple,
  CornerFiligree,
  FloralDefinitions,
  VenuePavilion,
} from "./Art";
import {
  countdown,
  events,
  venues,
  wedding,
  type InvitationVariant,
} from "@/lib/wedding";
import Opening from "./Opening";
import ExplorePrompt from "./ExplorePrompt";
import { AudioControls, useWeddingAudio } from "./WeddingAudio";
const Ambient = dynamic(() => import("./Ambient"), { ssr: false });

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0 : 0.8 }}
    >
      {children}
    </motion.div>
  );
}
function Tilt({
  children,
  className = "",
  disabled = false,
}: {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={(e) => {
        if (disabled || e.pointerType !== "mouse" || !ref.current) return;
        const b = ref.current.getBoundingClientRect(),
          x = (e.clientX - b.left) / b.width,
          y = (e.clientY - b.top) / b.height;
        ref.current.style.setProperty("--rx", `${(y - 0.5) * -6}deg`);
        ref.current.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
        ref.current.style.setProperty("--shine-offset", `${(x - 0.5) * 16}%`);
      }}
      onPointerLeave={() => {
        ref.current?.style.setProperty("--rx", "0deg");
        ref.current?.style.setProperty("--ry", "0deg");
      }}
    >
      {children}
    </div>
  );
}

function Countdown() {
  const { language, t } = useLanguage();
  const units = ["Days", "Hours", "Minutes", "Seconds"] as const;
  const digits = (v: number) =>
    String(v)
      .padStart(2, "0")
      .replace(/\d/g, (d) => (language === "gu" ? "૦૧૨૩૪૫૬૭૮૯"[Number(d)] : d));
  const [values, setValues] = useState<number[] | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const update = () => setValues(countdown(Date.now()));
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      className="countdown-values"
      role="timer"
      aria-label={
        values
          ? values.map((v, i) => digits(v) + " " + t(units[i])).join(", ")
          : t("Countdown")
      }
    >
      {units.map((label, i) => (
        <div className="time-unit" key={label}>
          <span className="time-number">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={values?.[i] ?? "load"}
                initial={{
                  opacity: reduced ? 1 : 0,
                  y: reduced ? 0 : 8,
                  rotateX: reduced ? 0 : -20,
                }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -8 }}
                transition={{ duration: 0.25 }}
              >
                {values ? digits(values[i]) : "—"}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="eyebrow">{t(label)}</span>
        </div>
      ))}
    </div>
  );
}

function Portrait({
  name,
  role,
  src,
  initial,
  caption,
  parents,
  disabled,
}: {
  name: Phrase;
  role: Phrase;
  src: string | null;
  initial: string;
  caption?: Phrase;
  parents: Phrase;
  disabled: boolean;
}) {
  const { t, language } = useLanguage();
  return (
    <Reveal className="portrait">
      <Tilt disabled={disabled} className="portrait-tilt">
        <div className="portrait-frame">
          <div className="portrait-inner">
            {src ? (
              <Image
                src={src}
                alt={t(name)}
                width="540"
                height="680"
                onError={(e) => {
                  e.currentTarget.hidden = true;
                }}
              />
            ) : null}
            <div className="portrait-placeholder">
              <Floral variant="spray" />
              <span className="portrait-initial script">
                {language === "gu" ? t(name).slice(0, 1) : initial}
              </span>
              <span className="eyebrow">{t("A PORTRAIT TO COME")}</span>
              <Lotus />
            </div>
          </div>
          <div className="frame-filigree">✧</div>
        </div>
      </Tilt>
      <p className="eyebrow portrait-role">{t(role)}</p>
      <h3 className="script">{t(name)}</h3>
      <p className="parent-attribution">{t(parents)}</p>
      {caption && <p className="portrait-caption">{t(caption)}</p>}
    </Reveal>
  );
}

export default function Invitation({
  variant = "full",
}: {
  variant?: InvitationVariant;
}) {
  const short = variant === "short";
  const audio = useWeddingAudio();
  const { t, language } = useLanguage();
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false),
    [active, setActive] = useState("invitation");
  const finishOpening = useCallback(() => setOpened(true), []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("Jemini & Tejendra") + " | " + t("26 January 2027");
    const socialTitle =
      t("Jemini & Tejendra") + " · " + t("Wedding invitation");
    const socialDescription =
      t("26 January 2027") + " · " + t("BAPS Swaminarayan Mandir, Nadiad");
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", socialTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", socialDescription);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute("content", language === "gu" ? "gu_IN" : "en_IN");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        socialDescription +
          " · " +
          t("With love and blessings from the Supeda & Gor families"),
      );
  }, [language, t]);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const templeY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("invitation-title")?.focus({ preventScroll: true });
  }, [opened]);
  useEffect(() => {
    if (!opened || reduced) return;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.1,
      anchors: true,
      smoothWheel: true,
    });
    return () => lenis.destroy();
  }, [opened, reduced]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px" },
    );
    document
      .querySelectorAll("section[id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const motionOff = !!reduced;
  return (
    <div
      className={motionOff ? "motion-paused" : ""}
      data-variant={variant}
    >
      <FloralDefinitions />
      <Ambient paused={motionOff} shower={opened} />
      <div inert={!opened}>
        <a href="#invitation" className="skip-link">
          {t("Skip to invitation")}
        </a>
        <header className="site-header">
          <a
            href="#invitation"
            className="brand"
            aria-label={t("Jemini and Tejendra home")}
          >
            J<span>&</span>T
          </a>
          <nav aria-label={t("Wedding invitation")}>
            {(
              [
                ["invitation", "Invitation"],
                ["couple", "The Couple"],
                ["celebrations", "Celebrations"],
                ["venue", "The Venue"],
              ] as const
            ).filter(([id]) => !short || id !== "venue").map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                {t(label)}
              </a>
            ))}
          </nav>
          {opened && <LanguageSwitch />}
        </header>
        <main>
          <section className="hero" id="invitation" ref={hero}>
            <div className="hero-border" />
            <motion.div
              className="hero-canopy"
              style={{ y: motionOff ? 0 : y }}
            >
              <Floral />
            </motion.div>
            <div className="hero-side hero-side-left">
              <Pillar />
              <Floral variant="spray" />
            </div>
            <div className="hero-side hero-side-right">
              <Pillar />
              <Floral variant="spray" />
            </div>
            <div className="hero-copy">
              <p className="invocation">
                {t(
                  short
                    ? "|| Shree Ganeshaya Namah ||"
                    : "|| Shree Swaminarayanaya Namah ||",
                )}
              </p>
              <Lotus className="hero-lotus" />
              <Crest className="hero-crest" />
            <GuestGreeting />
              <p className="eyebrow wedding-intro">
                {t("THE WEDDING CELEBRATION OF")}
              </p>
              <h1 id="invitation-title" tabIndex={-1} className="script">
                {language === "gu" ? <>જેમિની{" "}<span className="gu-connector">સંગ</span>{" "}તેજેન્દ્ર</> : t("Jemini & Tejendra")}
              </h1>
              <p className="full-names">
                {language === "gu"
                  ? "ચિ. જેમિની અને ચિ. તેજેન્દ્ર"
                  : "Jemini Supeda & Tejendra Gor"}
              </p>
              <div className="hero-parents">
                {(["bride", "groom"] as const).map((role) => (
                  <p key={role}>
                    <span>
                      {t(role === "bride" ? "Jemini Supeda" : "Tejendra Gor")}
                    </span>
                    {t(wedding.parents[role])}
                  </p>
                ))}
              </div>
              <p className="invitation-copy">
                {t(
                  "Together with their families, request the pleasure of your company to celebrate their wedding on",
                )}
              </p>
              <div className="date-lockup">
                <span>{t("JANUARY")}</span>
                <strong>{t("26")}</strong>
                <span>{t("2027")}</span>
              </div>
              <p className="eyebrow weekday">{t("TUESDAY")}</p>
              <p className="gujarati-date">{t(wedding.gujaratiDate)}</p>
              <p className="held-at">{t("To be held at")}</p>
              <a
                className="hero-venue"
                href={wedding.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("BAPS Swaminarayan Mandir, Nadiad")}
              </a>
              <p className="hero-time">
                <span>{t("Wedding Jaan Start · 9:00 AM IST")}</span>
                <strong>{t("Wedding (Hast Melap) · 11:00 AM IST")}</strong>
              </p>
            </div>
            <motion.div
              className="hero-temple"
              style={{ y: motionOff ? 0 : templeY }}
            >
              <Temple />
            </motion.div>
            {!short && (
              <a className="scroll-cue eyebrow" href="#countdown">
                {t("THE BEGINNING OF FOREVER")}
                <span />
              </a>
            )}
          </section>
          <section className="countdown-section" id="countdown">
            <Reveal className="countdown-frame">
              <CornerFiligree />
              <Lotus className="section-lotus" />
              <h2 className="script section-title">{t("Countdown")}</h2>
              <p className="eyebrow">{t("UNTIL 26 JANUARY 2027")}</p>
              <p className="gujarati-date">{t(wedding.gujaratiDate)}</p>
              <p className="countdown-ceremony">
                {t("Wedding (Hast Melap) · 11:00 AM IST")}
              </p>
              <Countdown />
              <p className="section-aside">
                {t("Every moment brings us closer to forever.")}
              </p>
            </Reveal>
          </section>
          <section className="couple-section section-pad" id="couple">
            <Reveal className="section-heading">
              <p className="eyebrow">{t("TWO HEARTS · ONE SACRED JOURNEY")}</p>
              <h2 className="script section-title">{t("Meant to be")}</h2>
              <p>
                {t("With gratitude for yesterday and dreams for tomorrow.")}
              </p>
            </Reveal>
            <div className="portraits">
              <Portrait
                role="THE BRIDE"
                name="Jemini Supeda"
                initial="J"
                parents={wedding.parents.bride}
                src={wedding.portraits.bride}
                caption={
                  short ? undefined : "A beautiful beginning, a lifetime of togetherness."
                }
                disabled={motionOff}
              />
              <div className="couple-ampersand script">
                {language === "gu" ? "અને" : "&"}
                <span className="eyebrow">{t("TOGETHER, ALWAYS.")}</span>
              </div>
              <Portrait
                role="THE GROOM"
                name="Tejendra Gor"
                initial="T"
                parents={wedding.parents.groom}
                src={wedding.portraits.groom}
                caption={
                  short ? undefined : "A new chapter, with love at its heart."
                }
                disabled={motionOff}
              />
            </div>
          </section>
          <section
            className="celebrations-section section-pad"
            id="celebrations"
          >
            <Reveal className="section-heading">
              <Lotus className="section-lotus" />
              <p className="eyebrow">{t("MOMENTS TO CHERISH")}</p>
              <h2 className="script section-title">{t("The Celebrations")}</h2>
              <p>{t("Two days of tradition, joy, and the people we love.")}</p>
            </Reveal>
            <div className="event-grid">
              {events.map((event) => (
                <Reveal key={event.id}>
                  <Tilt
                    disabled={motionOff}
                    className={`event-card event-${event.id}`}
                  >
                    <CornerFiligree />
                    <div className="event-illustration">
                      <div className="event-header-arch" />
                      <EventArt kind={event.id} />
                    </div>
                    <p className="eyebrow event-time">
                      {short && event.id === "vivah" ? (
                        <>
                          <span>{t("Wedding (Hast Melap)")}</span>{" "}
                          <time>{t(event.time)}</time>
                        </>
                      ) : (
                        t(event.time)
                      )}
                    </p>
                    <h3>{t(event.name)}</h3>
                    <div className="ornament-divider" aria-hidden="true">
                      ✧
                    </div>
                    <div className="event-details">
                      <p className="eyebrow">{t("THE AUSPICIOUS DAY")}</p>
                      <p className="event-date">
                        {t(event.date)}
                        <br />
                        <span className="gujarati-date">
                          {t(event.gujaratiDate)}
                        </span>
                      </p>
                    </div>
                    {(!short || event.id === "vivah") && (
                      <p className="event-caption">{t(event.caption)}</p>
                    )}
                    {!short && event.schedule.length > 0 && (
                      <ol
                        className="ceremony-timeline"
                        aria-label={t(event.name)}
                      >
                        {event.schedule.map((item) => (
                          <li key={item.name}>
                            <span>{t(item.name)}</span>
                            <time>{t(item.time)}</time>
                          </li>
                        ))}
                      </ol>
                    )}
                    <div className="event-location">
                      <p className="eyebrow">{t("THE VENUE")}</p>
                      <a
                        href={event.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="event-map"
                      >
                        {t(event.venue)}
                        <span>{t("View on Google Maps")}</span>
                      </a>
                    </div>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </section>
          {!short && (
            <section className="venue-section section-pad" id="venue">
              <Reveal className="section-heading">
                <p className="eyebrow">{t("WHERE OUR FOREVER BEGINS")}</p>
                <h2 className="script section-title">{t("The Sacred Venues")}</h2>
                <p>
                  {t("Two beautiful settings. One unforgettable celebration.")}
                </p>
              </Reveal>
              <div className="venues-grid">
                {venues.map((venue) => (
                  <Reveal key={venue.id}>
                    <Tilt disabled={motionOff} className="venue-card">
                      <CornerFiligree />
                      <div className="venue-art">
                        <div className="venue-arch" />
                        {venue.id === "mandir" ? <Temple /> : <VenuePavilion />}
                        <span className="eyebrow">{t("NADIAD · GUJARAT")}</span>
                      </div>
                      <div className="venue-copy">
                        <Lotus className="section-lotus" />
                        <p className="eyebrow">
                          {venue.id === "mandir"
                            ? t("IN THE PRESENCE OF DIVINE BLESSINGS")
                            : t("SURROUNDED BY LOVE & TOGETHERNESS")}
                        </p>
                        <h3>{t(venue.name)}</h3>
                        <p className="venue-address">{t(venue.address)}</p>
                        <div className="venue-date">
                          <span>{t(venue.tag)}</span>
                          <strong>{t(venue.date)}</strong>
                        </div>
                        <div className="venue-actions">
                          <a
                            className="button button-gold"
                            href={venue.maps}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={
                              t("Get Directions") + " · " + t(venue.name)
                            }
                          >
                            {t("Get Directions")}{" "}
                            <span className="button-context">
                              {t("Google Maps")}
                            </span>
                          </a>
                        </div>
                        <p className="venue-note">{t(venue.note)}</p>
                      </div>
                    </Tilt>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </main>
        <footer>
          <Floral className="footer-floral" />
          <Crest />
          <p className="script">{t("Blessings for Jemini & Tejendra")}</p>
          <p className="footer-names">
            {t("Jemini & Tejendra")} <span>•</span> {t("26 January 2027")}
          </p>
          <p>{t("With love and blessings from the Supeda & Gor families")}</p>
          <button
            className="replay"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "instant" });
              setOpened(false);
            }}
          >
            {t("Open the invitation again")}
          </button>
          <span className="footer-blessing">
            {t(short ? "|| Jay Shree Ganesh ||" : "|| Jay Swaminarayan ||")}
          </span>
        </footer>
        <AudioControls audio={audio} />
        {opened && <ExplorePrompt />}
      </div>
      {!opened && (
        <Opening
          variant={variant}
          reduced={!!reduced}
          onStart={audio.start}
          onDone={finishOpening}
        />
      )}
    </div>
  );
}
