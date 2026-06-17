"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import CakeSparks from "@/components/CakeSparks";
import GiftStars from "@/components/GiftStars";
import PetalCanvas from "@/components/PetalCanvas";
import StarCanvas from "@/components/StarCanvas";
import useAmbientMusic from "@/hooks/useAmbientMusic";
import { birthdayDate, languageOptions, translations, type Language } from "@/lib/translations";

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
    burstPetals?: () => void;
  }
}

const CELEBRATION_COUNT = 21;

type SparkPoint = {
  left: number;
  top: number;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function formatter(lang: Language, options: Intl.DateTimeFormatOptions) {
  const locale = lang === "ja" ? "ja-JP" : lang === "tl" ? "fil-PH" : "en-US";
  return new Intl.DateTimeFormat(locale, options);
}

function formatFullDate(date: Date, lang: Language) {
  return formatter(lang, { year: "numeric", month: "long", day: "numeric" }).format(date);
}

function formatShortDate(date: Date, lang: Language) {
  return formatter(lang, { month: "short", day: "numeric", weekday: "short" }).format(date);
}

function createDates() {
  const start = new Date(birthdayDate);
  start.setHours(0, 0, 0, 0);

  return Array.from({ length: CELEBRATION_COUNT }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, birthdayDate.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

function seededPoints(count: number, seed: number): SparkPoint[] {
  return Array.from({ length: count }, (_, index) => {
    const value = Math.sin(seed + index * 42.7) * 10000;
    const next = Math.sin(seed + index * 71.3) * 10000;
    return {
      left: 12 + (value - Math.floor(value)) * 76,
      top: 20 + (next - Math.floor(next)) * 58,
    };
  });
}

const cakePoints = seededPoints(18, 4.18);
const giftPoints = seededPoints(14, 6.18);

async function playWishTone() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  if (context.state === "suspended") await context.resume();

  const compressor = context.createDynamicsCompressor();
  compressor.threshold.value = -28;
  compressor.knee.value = 18;
  compressor.ratio.value = 8;
  compressor.attack.value = 0.01;
  compressor.release.value = 0.18;
  compressor.connect(context.destination);

  const gain = context.createGain();
  gain.gain.value = 0.14;
  gain.connect(compressor);

  const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 1046.5];
  notes.forEach((frequency, index) => {
    const start = context.currentTime + 0.08 + index * 0.22;
    const osc = context.createOscillator();
    const noteGain = context.createGain();
    osc.type = "triangle";
    osc.frequency.value = frequency;
    osc.connect(noteGain);
    noteGain.connect(gain);
    noteGain.gain.setValueAtTime(0, start);
    noteGain.gain.linearRampToValueAtTime(0.13, start + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
    osc.start(start);
    osc.stop(start + 0.55);
  });

  window.setTimeout(() => void context.close(), 2200);
}

function Bouquet({
  isOpen,
  onOpen,
  lines,
  signature,
  title,
}: {
  isOpen: boolean;
  onOpen: () => void;
  lines: string[];
  signature: string;
  title: string;
}) {
  const flowers = [
    { x: -68, y: -42, color: "var(--rose)", delay: 0 },
    { x: -25, y: -76, color: "#ffb7ce", delay: 0.08 },
    { x: 22, y: -82, color: "var(--peach)", delay: 0.16 },
    { x: 70, y: -48, color: "#f36f9d", delay: 0.24 },
    { x: 0, y: -36, color: "#ffd3df", delay: 0.32 },
  ];

  return (
    <div className={`bouquet-reveal ${isOpen ? "open" : ""}`}>
      <button type="button" className="bouquet-stage" onClick={onOpen} aria-expanded={isOpen} aria-label={title}>
        <span className="bouquet-wrap" />
        {flowers.map((flower, index) => (
          <motion.span
            key={`${flower.x}-${flower.y}`}
            className="bouquet-flower"
            initial={false}
            animate={{
              x: isOpen ? flower.x : 0,
              y: isOpen ? flower.y : 18,
              rotate: isOpen ? (index - 2) * 10 : 0,
              scale: isOpen ? 1 : 0.72,
            }}
            transition={{ type: "spring", stiffness: 130, damping: 14, delay: flower.delay }}
            style={{ "--flower-color": flower.color } as CSSProperties}
          >
            <i />
          </motion.span>
        ))}
        <span className="bouquet-stems">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.article
            className="bouquet-message"
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <p className="eyebrow">{title}</p>
            {lines.map((line, index) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.14 + index * 0.06 }}
              >
                {line}
              </motion.p>
            ))}
            <strong>{signature}</strong>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}

function CherryMark() {
  return (
    <div className="cherry-mark" aria-hidden="true">
      <span />
      <span />
      <i />
    </div>
  );
}

function BirthdayCake({
  isCakeLit,
  onLight,
}: {
  isCakeLit: boolean;
  onLight: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onLight}
      aria-pressed={isCakeLit}
      aria-label="Light Cherry Mary's birthday candle"
      className="cake-stage group"
    >
      <CakeSparks isCakeLit={isCakeLit} points={cakePoints} />
      <span className="cake-candle">
        <AnimatePresence>
          {isCakeLit && (
            <motion.span
              className="cake-flame"
              initial={{ opacity: 0, scale: 0.4, y: 8 }}
              animate={{ opacity: 1, scale: [1, 1.1, 0.96, 1], y: 0 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.7, repeat: Infinity, repeatType: "mirror" }}
            />
          )}
        </AnimatePresence>
      </span>
      <span className="cake-top" />
      <span className="cake-body">
        <span />
        <span />
        <span />
      </span>
      <span className="cake-plate" />
    </button>
  );
}

function GiftBox({
  isOpen,
  onToggle,
  label,
}: {
  isOpen: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button type="button" className="gift-stage" onClick={onToggle} aria-expanded={isOpen} aria-label={label}>
      <GiftStars giftOpen={isOpen} points={giftPoints} />
      <motion.span
        className="gift-lid"
        animate={{ rotate: isOpen ? -12 : 0, y: isOpen ? -30 : 0, x: isOpen ? -10 : 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 15 }}
      />
      <motion.span
        className="gift-heart"
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? -95 : -35, scale: isOpen ? 1 : 0.5 }}
        transition={{ type: "spring", stiffness: 140, damping: 13 }}
      >
        Cherry
      </motion.span>
      <span className="gift-box" />
      <span className="gift-ribbon" />
    </button>
  );
}

function ForeverBouquet({
  title,
  hint,
  items,
  details,
}: {
  title: string;
  hint: string;
  items: string[];
  details: string[];
}) {
  const [activeBloom, setActiveBloom] = useState(0);
  const blooms = [
    { x: -98, y: -74, size: 1.05, color: "#ff7aa3", rotate: -22 },
    { x: -52, y: -118, size: 1.15, color: "#ffc1d5", rotate: -10 },
    { x: 0, y: -138, size: 1.28, color: "#ff9fba", rotate: 0 },
    { x: 54, y: -116, size: 1.12, color: "#ffd0a6", rotate: 12 },
    { x: 100, y: -72, size: 1.05, color: "#f36f9d", rotate: 22 },
    { x: -26, y: -72, size: 0.92, color: "#fff0f5", rotate: -6 },
    { x: 30, y: -70, size: 0.92, color: "#ffd8e4", rotate: 7 },
  ];

  const handleBloom = (index: number) => {
    setActiveBloom(index % items.length);
    window.burstPetals?.();
  };

  return (
    <div className="forever-bouquet">
      <div className="forever-copy">
        <p className="eyebrow">{title}</p>
        <h3>{hint}</h3>
      </div>

      <div className="forever-stage" aria-label={title}>
        <div className="forever-stems" aria-hidden="true">
          {blooms.map((bloom, index) => (
            <span key={`stem-${index}`} style={{ "--stem-rotate": `${bloom.rotate}deg` } as CSSProperties} />
          ))}
        </div>
        {blooms.map((bloom, index) => (
          <motion.button
            key={`${bloom.x}-${bloom.y}`}
            type="button"
            className={`forever-bloom ${activeBloom === index % items.length ? "active" : ""}`}
            aria-label={items[index % items.length]}
            onClick={() => handleBloom(index)}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.55 }}
            whileInView={{ opacity: 1, x: bloom.x, y: bloom.y, scale: bloom.size }}
            whileHover={{ scale: bloom.size * 1.08 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 120, damping: 14, delay: index * 0.06 }}
            style={{ "--flower-color": bloom.color } as CSSProperties}
          >
            <span />
          </motion.button>
        ))}
        <span className="forever-wrap" aria-hidden="true" />
        <span className="forever-ribbon" aria-hidden="true" />
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={items[activeBloom]}
          className="forever-note"
          initial={{ opacity: 0, y: 18, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -12, rotate: 1.5 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <span>{String(activeBloom + 1).padStart(2, "0")}</span>
          <h3>{items[activeBloom]}</h3>
          <p>{details[activeBloom]}</p>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

export default function BirthdayExperience() {
  const [language, setLanguage] = useState<Language>("ja");
  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    if (typeof window === "undefined") return null;
    const storedDate = window.localStorage.getItem("cherry-celebration-date");
    if (!storedDate) return null;
    const date = new Date(storedDate);
    return Number.isNaN(date.getTime()) ? null : date;
  });
  const [isCakeLit, setIsCakeLit] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [bouquetOpen, setBouquetOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("cherry-birthday-theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
      return;
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());
  const { musicOn, toggleMusic, stopMusic } = useAmbientMusic();
  const reduceMotion = useReducedMotion();

  const copy = translations[language];
  const dates = useMemo(() => createDates(), []);
  const selectedLabel = selectedDate ? formatFullDate(selectedDate, language) : copy.sections.calendarPlaceholder;

  useEffect(() => {
    window.localStorage.setItem("cherry-birthday-theme", theme);
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => stopMusic, [stopMusic]);

  const transition = reduceMotion ? { duration: 0 } : { duration: 0.75, ease: "easeOut" as const };

  const handleCake = useCallback(() => {
    void playWishTone();

    if (!isCakeLit) {
      setIsCakeLit(true);
      window.burstPetals?.();
    }
  }, [isCakeLit]);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    window.localStorage.setItem("cherry-celebration-date", date.toISOString());
  };

  return (
    <main className="birthday-shell">
      <PetalCanvas />
      <nav className="topbar" aria-label="Birthday controls">
        <a className="brand" href="#hero" aria-label="Cherry Mary's birthday home">
          <CherryMark />
          <span>Cherry Mary</span>
        </a>
          <div className="control-cluster">
          <button type="button" className="icon-button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            <span>{mounted ? (theme === "dark" ? "Light" : "Night") : ""}</span>
          </button>
          <button type="button" className="icon-button" aria-pressed={musicOn} onClick={toggleMusic}>
            <span>{mounted ? (musicOn ? "Music On" : "Music") : ""}</span>
          </button>
        </div>
        <div className="language-tabs" role="group" aria-label="Choose language">
          {languageOptions.map((option) => (
            <button
              key={option.code}
              type="button"
              aria-pressed={language === option.code}
              onClick={() => setLanguage(option.code)}
              className={language === option.code ? "active" : ""}
            >
              {option.label}
            </button>
          ))}
        </div>
      </nav>

      <section id="hero" className="hero-section">
        <div className="hero-media" aria-hidden="true">
          <div className="moon" />
          <div className="torii">
            <span />
            <span />
            <span />
          </div>
          <div className="mountain" />
          <div className="sakura-branch" />
        </div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={transition} className="hero-copy">
          <p className="eyebrow">{copy.hero.greeting}</p>
          <h1>{copy.hero.headline}</h1>
          <p className="jp-line">{copy.hero.subline}</p>
          <div className="hero-lines">
            {copy.hero.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <button type="button" className="primary-button" onClick={() => document.getElementById("garden")?.scrollIntoView({ behavior: "smooth" })}>
            {copy.hero.button}
          </button>
        </motion.div>
      </section>

      <section className="countdown-band" aria-label={copy.sections.countdownTitle}>
        <div>
          <p className="eyebrow">{copy.sections.countdownLabel}</p>
          <h2>{copy.sections.countdownTitle}</h2>
        </div>
        <div className="countdown-grid">
          {([timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds] as const).map((value, index) => (
            <div key={copy.sections.countdownUnits[index]} className="time-tile">
              <strong>{String(value).padStart(2, "0")}</strong>
              <span>{copy.sections.countdownUnits[index]}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="garden" className="content-section">
        <div className="section-heading">
          <p className="eyebrow">{copy.sections.gardenTitle}</p>
          <h2>{copy.sections.gardenSubtitle}</h2>
        </div>
        <ForeverBouquet
          title={copy.sections.gardenForeverTitle}
          hint={copy.sections.gardenForeverHint}
          items={copy.sections.gardenItems}
          details={copy.sections.gardenDetails}
        />
      </section>

      <section className="split-section">
        <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={transition} className="wish-panel">
          <p className="eyebrow">{copy.sections.cakePrompt}</p>
          <h2>{copy.sections.cakeHint}</h2>
          <p>{copy.sections.cakeBody}</p>
          <BirthdayCake isCakeLit={isCakeLit} onLight={handleCake} />
        </motion.article>

        <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={transition} className="calendar-panel">
          <p className="eyebrow">{copy.sections.calendarTitle}</p>
          <h2>{copy.sections.calendarSubtitle}</h2>
          <p>{copy.sections.calendarHint}</p>
          <div className="date-grid">
            {dates.map((date) => {
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  className={isSelected ? "selected" : ""}
                  onClick={() => handleDateSelect(date)}
                >
                  <span>{formatShortDate(date, language)}</span>
                  <strong>{formatFullDate(date, language)}</strong>
                </button>
              );
            })}
          </div>
          <div className="selected-date">
            <span>{copy.sections.selectedLabel}</span>
            <strong>{selectedLabel}</strong>
          </div>
          <p className="calendar-note">
            {copy.sections.calendarNoteA}
            <br />
            {copy.sections.calendarNoteB} {selectedLabel}
          </p>
        </motion.article>
      </section>

      <section className="letter-section">
        <div className="section-heading bouquet-heading">
          <p className="eyebrow">{copy.sections.letterTitle}</p>
          <h2>{copy.sections.gardenSubtitle}</h2>
        </div>
        <Bouquet
          isOpen={bouquetOpen}
          onOpen={() => {
            setBouquetOpen(true);
            window.burstPetals?.();
          }}
          lines={copy.sections.letterLines}
          signature={copy.sections.letterSignature}
          title={copy.sections.letterTitle}
        />
      </section>

      <section className="gift-section">
        <div className="gift-copy">
          <p className="eyebrow">{copy.sections.giftTitle}</p>
          <h2>{copy.sections.giftHint}</h2>
          <button type="button" className="secondary-button" onClick={() => setGiftOpen((open) => !open)}>
            {giftOpen ? copy.sections.giftButtonOpen : copy.sections.giftButtonClosed}
          </button>
        </div>
        <GiftBox isOpen={giftOpen} onToggle={() => setGiftOpen((open) => !open)} label={copy.sections.giftTitle} />
        <AnimatePresence mode="wait">
          {giftOpen ? (
            <motion.div
              key="promise-list"
              className="promise-list"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35 }}
            >
              {copy.sections.giftItems.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                >
                  {item}
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="gift-placeholder"
              className="gift-placeholder"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <span>Wrapped for Cherry Mary</span>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="ending-section">
        <StarCanvas />
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={transition} className="ending-card">
          <p className="eyebrow">{copy.sections.endingLineA}</p>
          <h2>{copy.sections.endingLineB}</h2>
          <p>{copy.sections.endingLineC}</p>
        </motion.div>
      </section>
    </main>
  );
}
