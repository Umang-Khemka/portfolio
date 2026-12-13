"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./home.module.css";
import ProjectList from "@/components/ProjectList";
import ContactForm from "@/components/ContactForm";
 
const ROLES = [
  "Backend Engineer",
  "Open Source Contributor",
  "Full Stack Developer",
  "Problem Solver",
];

const CELL_LEVELS = [0, 0, 0, 1, 1, 2];
const COLS = 56;
const ROWS = 6;
const SCALE = 10;
const HERO_TEXT = "UMANGKHEMKA";

type ContribDay = { date: string; contributionCount: number };

const getLast336Days = (githubDays: ContribDay[]) => {
  const lookup = new Map(
    githubDays.map((day) => [day.date, day.contributionCount])
  );

  const result: ContribDay[] = [];
  const today = new Date();

  // Build exactly 56 × 6 = 336 days, ending today.
  // Using local date parts avoids timezone shifting around midnight.
  for (let i = 335; i >= 0; i--) {
    const date = new Date(today);
    date.setHours(12, 0, 0, 0);
    date.setDate(today.getDate() - i);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const dateString = `${year}-${month}-${day}`;

    result.push({
      date: dateString,
      contributionCount: lookup.get(dateString) ?? 0,
    });
  }

  return result;
};

const getContributionMonths = (days: ContribDay[]) => {
  if (!days.length) return [];

  const months: { label: string; index: number }[] = [];
  let previousMonth = "";

  days.forEach((day, index) => {
    const date = new Date(`${day.date}T12:00:00`);
    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (key !== previousMonth) {
      months.push({
        label: date.toLocaleString("en-US", {
          month: "short",
        }),
        index,
      });

      previousMonth = key;
    }
  });

  return months;
};

export default function HomePage() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleFade, setRoleFade] = useState(true);
  const contributionsRef = useRef<HTMLDivElement>(null);
  const ghCardRef = useRef<HTMLDivElement>(null);

  const [contribDays, setContribDays] = useState<ContribDay[] | null>(null);
  const [contribFailed, setContribFailed] = useState(false);

  // Always display exactly 56 × 6 = 336 calendar days, ending today.
  const displayDays = contribDays ? getLast336Days(contribDays) : [];
  const contributionMonths = getContributionMonths(displayDays);

  /* Role rotator */
  useEffect(() => {
    const id = setInterval(() => {
      setRoleFade(false);
      setTimeout(() => {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setRoleFade(true);
      }, 180);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  /* Inject hero keyframes once */
  useEffect(() => {
    const id = "hero-keyframes";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      @keyframes heroFadeUp {
        from { opacity: 0; transform: translateY(28px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .hero-anim {
        opacity: 0;
        animation: heroFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      @keyframes cellPulse {
        0%, 100% { box-shadow: 0 0 4px 1px rgba(255,101,99,0.6); }
        50%       { box-shadow: 0 0 10px 3px rgba(255,101,99,0.95); }
      }
      .gh-cell-peak {
        animation: cellPulse 2.4s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);
  }, []);

  /* Fetch real GitHub contributions — falls back silently on failure */
  useEffect(() => {
    fetch("/api/github-contributions")
      .then((res) => {
        if (!res.ok) throw new Error("Bad response");
        return res.json();
      })
      .then((data) => {
        if (data.days && Array.isArray(data.days) && data.days.length > 0) {
          setContribDays(data.days);
        } else {
          setContribFailed(true);
        }
      })
      .catch((err) => {
        console.error("Failed to load GitHub contributions, using fallback grid:", err);
        setContribFailed(true);
      });
  }, []);

  /* GitHub contribution grid — real data if available, random fallback otherwise */
  useEffect(() => {
    const el = contributionsRef.current;
    if (!el) return;

    // Still waiting on the fetch to resolve one way or the other — don't render yet.
    const stillWaiting = !contribDays && !contribFailed;
    if (stillWaiting) return;

    el.innerHTML = ""; // clear in case this re-runs

    const buf = document.createElement("canvas");
    buf.width = COLS * SCALE;
    buf.height = ROWS * SCALE;
    const bctx = buf.getContext("2d")!;
    bctx.fillStyle = "#000";
    bctx.fillRect(0, 0, buf.width, buf.height);
    bctx.fillStyle = "#fff";
    bctx.textBaseline = "middle";
    bctx.textAlign = "center";

    let fontSize = ROWS * SCALE;
    do {
      fontSize--;
      bctx.font = `bold ${fontSize}px "DM Mono", monospace`;
    } while (bctx.measureText(HERO_TEXT).width > buf.width * 0.93 && fontSize > 4);

    bctx.fillText(HERO_TEXT, buf.width / 2, buf.height / 2 + 1);

    const pixels = bctx.getImageData(0, 0, buf.width, buf.height).data;

    // Prepare real-data lookup if we have it
    const recentDays = contribDays ? getLast336Days(contribDays) : null;

    const colors = [
      "#1a0a0b", // 0 contributions
      "#3f1517", // low
      "#7a292b", // medium
      "#e14d4b", // high
    ];

    const getRealLevel = (count: number) => {
      if (count === 0) return 0;
      if (count <= 2) return 1;
      if (count <= 5) return 2;
      return 3;
    };

    let dayIndex = 0;

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        let total = 0;
        for (let y = row * SCALE; y < (row + 1) * SCALE; y++) {
          for (let x = col * SCALE; x < (col + 1) * SCALE; x++) {
            total += pixels[(y * buf.width + x) * 4];
          }
        }
        const lit = total / (SCALE * SCALE) > 110;
        const c = document.createElement("i");

        const day = recentDays?.[dayIndex];
        const level = day ? getRealLevel(day.contributionCount) : 0;

        if (day) {
          c.title = `${day.date}: ${day.contributionCount} contributions`;
        }

        if (recentDays) {
          // Keep the existing UMANGKHEMKA pixel shape, but let real
          // contribution activity control the intensity of every day.
          if (lit) {
            c.style.background = level >= 3 ? "#ff625f" : "#a82c2e";
          } else {
            c.style.background = colors[level];
          }

          // Highest-contribution days get the visible glow.
          if (level === 3) {
            c.style.background = "#ff625f";
            c.style.boxShadow =
              "0 0 6px 2px rgba(255, 80, 80, 0.9), 0 0 14px 4px rgba(255, 60, 60, 0.45)";
            c.style.transform = "scale(1.08)";
            c.style.position = "relative";
            c.style.zIndex = "2";
            c.classList.add("gh-cell-peak");
          }
        } else {
          // Fallback: original random path
          const fallbackLevel =
            CELL_LEVELS[Math.floor(Math.random() * CELL_LEVELS.length)];
          c.style.background = colors[fallbackLevel];
        }
        dayIndex++;
        el.appendChild(c);
      }
    }

    const card = ghCardRef.current;
    if (!card) return;

    const handleMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${y * -14}deg) rotateY(${x * 16}deg) scale(1.035)`;
    };
    const handleLeave = () => { card.style.transform = ""; };

    card.addEventListener("pointermove", handleMove);
    card.addEventListener("pointerleave", handleLeave);
    return () => {
      card.removeEventListener("pointermove", handleMove);
      card.removeEventListener("pointerleave", handleLeave);
    };
  }, [contribDays, contribFailed]);

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero} id="home">
        <div className={styles.heroTitleRow}>
          <span className={`${styles.heroName} ${styles.heroNameLeft}`}>
            UMANG
          </span>
          <Image
            className={`${styles.heroPortrait} ${styles.heroPortraitIntro}`}
            src="/avatar.webp"
            alt="Portrait of Umang Khemka"
            width={260}
            height={340}
            priority
          />
          <span className={`${styles.heroName} ${styles.heroNameRight}`}>
            KHEMKA
          </span>
        </div>

        {/* ── Bottom row: copy + GitHub card, height-matched ── */}
        <div className={styles.heroBottomRow}>
          <div className={`${styles.heroCopy} ${styles.heroContentIntro}`}>
            <p className={styles.role} style={{ opacity: roleFade ? 1 : 0 }}>
              {ROLES[roleIndex]}
            </p>
            <h1>
              Building scalable backend platforms, AI-powered products with modern
              architecture, and crafting delightful digital experiences.
            </h1>
          </div>

          <div className={`${styles.ghWrap} ${styles.heroContentIntro}`}>
            <div ref={ghCardRef} className={styles.ghCard}>
              <div ref={contributionsRef} className={styles.contributions} />
              <div className={styles.months}>
                {contributionMonths.map((month) => (
                  <span key={`${month.label}-${month.index}`}>{month.label}</span>
                ))}
              </div>
            </div>

            {/* ── Stat cards ── */}
            <div className={styles.metrics}>
              {[
                { value: "500+", label: "Problems solved" },
                { value: "1600+", label: "Contest rating" },
                { value: "41", label: "POTD streak on GFG" },
                { value: "3", label: "Open Source Contributions" },
              ].map(({ value, label }) => (
                <div key={label} className={styles.metric}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Projects preview ─────────────────────────────── */}
      <section className={`section ${styles.projectsSection}`} id="projects">
        <ProjectList />
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section className={`section ${styles.contactSection}`} id="contact">
        <p className="eyebrow scroll-reveal reveal-up">Contact</p>
        <h2 className={`${styles.contactTitle} scroll-reveal reveal-up`}>
          Let&apos;s build something<br />Extraordinary.
        </h2>
        <ContactForm styles={styles} reveal />
      </section>

      {/* ── Quote ────────────────────────────────────────── */}
      <div className="quote-section scroll-reveal reveal-up">
        <p className="quote-text">&ldquo;Code is poetry written for machines to read.&rdquo;</p>
        <p className="quote-attribution">— Umang Khemka</p>
      </div>
    </main>
  );
}