"use client";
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
  VenuePavilion,
} from "./Art";
import { countdown, events, venues, wedding } from "@/lib/wedding";
import Opening from "./Opening";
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
      viewport={{ once: true, amount: 0.12 }}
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
        ref.current.style.setProperty("--shine", `${x * 100}%`);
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
          ? `${values[0]} days, ${values[1]} hours, ${values[2]} minutes until the wedding`
          : "Countdown loading"
      }
    >
      {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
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
                {values ? String(values[i]).padStart(2, "0") : "—"}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="eyebrow">{label}</span>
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
  name: string;
  role: string;
  src: string | null;
  initial: string;
  caption: string;
  parents: string;
  disabled: boolean;
}) {
  return (
    <Reveal className="portrait">
      <Tilt disabled={disabled} className="portrait-tilt">
        <div className="portrait-frame">
          <div className="portrait-inner">
            {src ? (
              <img
                src={src}
                alt={name}
                width="540"
                height="680"
                onError={(e) => {
                  e.currentTarget.hidden = true;
                }}
              />
            ) : null}
            <div className="portrait-placeholder">
              <Floral variant="spray" />
              <span className="portrait-initial script">{initial}</span>
              <span className="eyebrow">A PORTRAIT TO COME</span>
              <Lotus />
            </div>
          </div>
          <div className="frame-filigree">✧</div>
        </div>
      </Tilt>
      <p className="eyebrow portrait-role">{role}</p>
      <h3 className="script">{name}</h3>
      <p className="parent-attribution">{parents}</p>
      <p className="portrait-caption">{caption}</p>
    </Reveal>
  );
}

export default function Invitation() {
  const audio = useWeddingAudio();
  const finishOpening = useCallback(() => setOpened(true), []);
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false),
    [paused, setPaused] = useState(false),
    [active, setActive] = useState("invitation");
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
    window.scrollTo({ top: 0 });
    document.getElementById("invitation-title")?.focus({ preventScroll: true });
  }, [opened]);
  useEffect(() => {
    if (!opened || reduced || paused) return;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.1,
      anchors: true,
      smoothWheel: true,
    });
    return () => lenis.destroy();
  }, [opened, reduced, paused]);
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
  const motionOff = !!reduced || paused;
  return (
    <div className={motionOff ? "motion-paused" : ""}>
      <Ambient paused={motionOff} shower={opened} />
      <div inert={!opened}>
        <a href="#invitation" className="skip-link">
          Skip to invitation
        </a>
        <header className="site-header">
          <a
            href="#invitation"
            className="brand"
            aria-label="Tejendra and Jemini home"
          >
            T<span>&</span>J
          </a>
          <nav aria-label="Wedding invitation">
            {[
              ["invitation", "Invitation"],
              ["couple", "The Couple"],
              ["celebrations", "Celebrations"],
              ["venue", "The Venue"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <span className="header-date">26 JANUARY 2027</span>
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
              <p className="invocation">|| શ્રી સ્વામિનારાયણાય નમઃ ||</p>
              <Lotus className="hero-lotus" />
              <Crest className="hero-crest" />
              <p className="eyebrow wedding-intro">
                THE WEDDING CELEBRATION OF
              </p>
              <h1 id="invitation-title" tabIndex={-1} className="script">
                Tejendra <span>&</span> Jemini
              </h1>
              <p className="full-names">
                TEJENDRA GOR <span>&</span> JEMINI SUPEDA
              </p>
              <div className="hero-parents">
                <p>
                  <span>Tejendra Gor</span>
                  {wedding.parents.groom}
                </p>
                <p>
                  <span>Jemini Supeda</span>
                  {wedding.parents.bride}
                </p>
              </div>
              <p className="invitation-copy">
                Together with their families, request the pleasure of your
                company
                <br className="desktop-break" /> to celebrate their wedding on
              </p>
              <div className="date-lockup">
                <span>JANUARY</span>
                <strong>26</strong>
                <span>2027</span>
              </div>
              <p className="eyebrow weekday">TUESDAY</p>
              <p className="held-at">To be held at</p>
              <a
                className="hero-venue"
                href={wedding.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                BAPS Swaminarayan Mandir, Nadiad
              </a>
              <p className="hero-time">
                At Twelve O’Clock in the Afternoon <span>(12:00 PM IST)</span>
              </p>
            </div>
            <motion.div
              className="hero-temple"
              style={{ y: motionOff ? 0 : templeY }}
            >
              <Temple />
            </motion.div>
            <a className="scroll-cue eyebrow" href="#countdown">
              THE BEGINNING OF FOREVER
              <span />
            </a>
          </section>
          <section className="countdown-section" id="countdown">
            <div className="countdown-pillar left">
              <Pillar />
              <Floral variant="spray" />
            </div>
            <div className="countdown-pillar right">
              <Pillar />
              <Floral variant="spray" />
            </div>
            <Reveal>
              <Lotus className="section-lotus" />
              <h2 className="script section-title">Countdown</h2>
              <p className="eyebrow">UNTIL 26 JANUARY 2027</p>
              <Countdown />
              <p className="section-aside">
                Every moment brings us closer to forever.
              </p>
            </Reveal>
          </section>
          <section className="couple-section section-pad" id="couple">
            <Reveal className="section-heading">
              <p className="eyebrow">TWO HEARTS · ONE SACRED JOURNEY</p>
              <h2 className="script section-title">Meant to be</h2>
              <p>With gratitude for yesterday and dreams for tomorrow.</p>
            </Reveal>
            <div className="portraits">
              <Portrait
                role="THE GROOM"
                name="Tejendra Gor"
                initial="T"
                parents={wedding.parents.groom}
                src={wedding.portraits.groom}
                caption="A new chapter, with love at its heart."
                disabled={motionOff}
              />
              <div className="couple-ampersand script">
                &
                <span className="eyebrow">
                  TOGETHER,
                  <br />
                  ALWAYS.
                </span>
              </div>
              <Portrait
                role="THE BRIDE"
                name="Jemini Supeda"
                initial="J"
                parents={wedding.parents.bride}
                src={wedding.portraits.bride}
                caption="A beautiful beginning, a lifetime of togetherness."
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
              <p className="eyebrow">MOMENTS TO CHERISH</p>
              <h2 className="script section-title">The Celebrations</h2>
              <p>Two days of tradition, joy, and the people we love.</p>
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
                    <p className="eyebrow event-time">{event.time}</p>
                    <h3>{event.name}</h3>
                    <div className="ornament-divider" aria-hidden="true">
                      ✧
                    </div>
                    <div className="event-details">
                      <p className="eyebrow">DATE & TIME</p>
                      <p className="event-date">
                        {event.date}
                        <br />
                        <span>{event.time}</span>
                      </p>
                    </div>
                    <p className="event-caption">{event.caption}</p>
                    <div className="event-location">
                      <p className="eyebrow">THE VENUE</p>
                      <a
                        href={event.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="event-map"
                      >
                        {event.venue}
                        <span>View on Google Maps</span>
                      </a>
                    </div>
                    <div className="outfit">
                      <p className="eyebrow">THE OUTFIT PALETTE</p>
                      {event.id === "sangeet" && (
                        <span className="velvet-badge">
                          REGAL EVENING SHADES
                        </span>
                      )}
                      <div className="swatches" aria-label={event.theme}>
                        {event.colors.map((color) => (
                          <div className="swatch" key={color.hex}>
                            <span style={{ background: color.hex }} />
                            <small>{color.name}</small>
                          </div>
                        ))}
                      </div>
                      <p>{event.theme}</p>
                      <span className="attire">{event.attire}</span>
                    </div>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </section>
          <section className="venue-section section-pad" id="venue">
            <Reveal className="section-heading">
              <p className="eyebrow">WHERE OUR FOREVER BEGINS</p>
              <h2 className="script section-title">The Sacred Venues</h2>
              <p>Two beautiful settings. One unforgettable celebration.</p>
            </Reveal>
            <div className="venues-grid">
              {venues.map((venue) => (
                <Reveal key={venue.id}>
                  <Tilt disabled={motionOff} className="venue-card">
                    <CornerFiligree />
                    <div className="venue-art">
                      <div className="venue-arch" />
                      {venue.id === "mandir" ? <Temple /> : <VenuePavilion />}
                      <span className="eyebrow">NADIAD · GUJARAT</span>
                    </div>
                    <div className="venue-copy">
                      <Lotus className="section-lotus" />
                      <p className="eyebrow">
                        {venue.id === "mandir"
                          ? "IN THE PRESENCE OF DIVINE BLESSINGS"
                          : "SURROUNDED BY LOVE & TOGETHERNESS"}
                      </p>
                      <h3>{venue.name}</h3>
                      <p className="venue-address">{venue.address}</p>
                      <div className="venue-date">
                        <span>{venue.tag}</span>
                        <strong>{venue.date}</strong>
                      </div>
                      <div className="venue-actions">
                        <a
                          className="button button-gold"
                          href={venue.maps}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Get Directions to ${venue.name}`}
                        >
                          Get Directions{" "}
                          <span className="button-context">Google Maps</span>
                        </a>
                      </div>
                      <p className="venue-note">{venue.note}</p>
                    </div>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </section>
        </main>
        <footer>
          <Floral className="footer-floral" />
          <Crest />
          <p className="script">With love, always</p>
          <p className="footer-names">
            Tejendra & Jemini <span>·</span> 26 January 2027
          </p>
          <p>With love and blessings from the Gor & Supeda families</p>
          <button
            className="replay"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "instant" });
              setOpened(false);
            }}
          >
            Open the invitation again
          </button>
          <span className="footer-blessing">|| જય સ્વામિનારાયણ ||</span>
        </footer>
        <button
          className="motion-toggle"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Resume ambient motion" : "Pause ambient motion"}
          title={paused ? "Resume motion" : "Pause motion"}
        >
          <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
          <span className="motion-label">
            {paused ? "Motion off" : "Motion on"}
          </span>
        </button>
        <AudioControls audio={audio} />
      </div>
      {!opened && (
        <Opening
          reduced={!!reduced}
          onStart={audio.start}
          onDone={finishOpening}
        />
      )}
    </div>
  );
}
