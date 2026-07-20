"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fraunces, karla, spaceMono } from "@/lib/fonts";

gsap.registerPlugin(ScrollTrigger);

const HIDE = "#6B4A32";
const CLAY = "#B5652D";
const TURMERIC = "#E8A33D";
const BANYAN = "#4B6043";
const BRASS = "#C9A227";
const INK = "#2E241C";
const MILK = "#FFFBF2";
const CREAM = "#F7EFDD";

type Stat = {
  id: string;
  label: string;
  value: number;
  format: (n: number) => string;
  path: string; // 32x32 viewBox icon
};

// TODO: wire these to real numbers from your data source.
const STATS: Stat[] = [
  {
    id: "rescued",
    label: "Cows Rescued",
    value:  240,
    format: (n) => n.toLocaleString("en-US"),
    path: "M11,13 a2.6,2.6 0 1,0 0.001,0 Z M21,13 a2.6,2.6 0 1,0 0.001,0 Z M15,9 a2.6,2.6 0 1,0 0.001,0 Z M17.5,10.5 a2.6,2.6 0 1,0 0.001,0 Z M16,17 C11,17 8,20.5 8,24 C8,27 11.5,27 16,27 C20.5,27 24,27 24,24 C24,20.5 21,17 16,17 Z",
  },
  {
    id: "sponsors",
    label: "Active Sponsors",
    value: 386,
    format: (n) => n.toLocaleString("en-US"),
    path: "M12,14 a4,4 0 1,0 0.001,0 Z M4,27 C4,21.5 7.5,18.5 12,18.5 C16.5,18.5 20,21.5 20,27 M21,15 a3.4,3.4 0 1,0 0.001,0 Z M20,19.5 C23.5,19.9 26,22.4 27,27",
  },
  {
    id: "locations",
    label: "Shelter Locations",
    value: 3,
    format: (n) => String(n),
    path: "M16,3 C10.5,3 6.5,7.2 6.5,12.3 C6.5,19 16,29 16,29 C16,29 25.5,19 25.5,12.3 C25.5,7.2 21.5,3 16,3 Z M16,16.2 a3.9,3.9 0 1,0 0.001,0 Z",
  },
  {
    id: "funds",
    label: "Funds Raised",
    value: 120,
    format: (n) => `$${n.toLocaleString("en-US")}`,
    path: "M16,4 a12,12 0 1,0 0.001,0 Z M16,9.5 L16,22.5 M12,13 C12,11.3 13.8,10 16,10 C18.4,10 20,11.2 20,13 C20,15 18,15.5 16,16 C14,16.5 12,17 12,19 C12,20.8 13.6,22 16,22 C18.2,22 20,20.7 20,19",
  },
];

const CARE_ITEMS = [
  {
    title: "Daily Care",
    description:
      "Providing nutritious meals, clean water, and comfortable shelter to all our residents",
    path: "M6,14 C6,14 6,25 6,25 C6,26.7 8.5,28 16,28 C23.5,28 26,26.7 26,25 L26,14 M4,14 C4,11 9,9 16,9 C23,9 28,11 28,14 C28,17 23,19 16,19 C9,19 4,17 4,14 Z",
  },
  {
    title: "Medical Support",
    description:
      "24/7 veterinary care with regular health checkups and immediate treatment for injuries",
    path: "M16,4 L16,14 M11,9 L21,9 M8,14 L24,14 L24,22 C24,25.5 20.5,28 16,28 C11.5,28 8,25.5 8,22 Z M13,20 L15,20 L15,18 L17,18 L17,20 L19,20 L19,22 L17,22 L17,24 L15,24 L15,22 L13,22 Z",
  },
  {
    title: "Community Outreach",
    description:
      "Educating communities about cow welfare and organizing rescue operations",
    path: "M5,13 L5,21 L9,21 L15,26 L15,8 L9,13 Z M20,11 C22.5,13 22.5,19 20,21 M23,8 C27,11.5 27,20.5 23,24",
  },
];

function OdometerValue({ value, format }: { value: number; format: (n: number) => string }) {
  const chars = format(value).split("");
  return (
    <span className="odometer-stat inline-flex font-mono tabular-nums">
      {chars.map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-baseline">
            <span
              className="odometer-col absolute left-0 top-0 flex w-full flex-col"
              data-digit={ch}
            >
              {Array.from({ length: 10 }).map((_, n) => (
                <span key={n} className="block h-[1em] leading-none">
                  {n}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} className="inline-block">
            {ch}
          </span>
        )
      )}
    </span>
  );
}

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const iconPaths = gsap.utils.toArray<SVGPathElement>(".stat-icon-path");
      const odometerCols = gsap.utils.toArray<HTMLElement>(".odometer-col");
      const careCards = gsap.utils.toArray<HTMLDivElement>(".care-card");
      const careBars = gsap.utils.toArray<HTMLDivElement>(".care-bar");
      const careIconWraps = gsap.utils.toArray<HTMLDivElement>(".care-icon-wrap");

      if (reduced) {
        gsap.set([".impact-eyebrow", ".impact-heading", ".impact-copy", ".stat-block"], {
          opacity: 1,
          y: 0,
        });
        odometerCols.forEach((col) => {
          const digit = Number(col.dataset.digit);
          gsap.set(col, { yPercent: -(digit * 10) });
        });
        iconPaths.forEach((p) => gsap.set(p, { strokeDashoffset: 0 }));
        gsap.set(careCards, { autoAlpha: 1, x: 0 });
        gsap.set(careBars, { scaleY: 1 });
        gsap.set(careIconWraps, { scale: 1 });
        return;
      }

      // --- initial states ---
      gsap.set([".impact-eyebrow", ".impact-heading", ".impact-copy"], { autoAlpha: 0, y: 16 });
      gsap.set(".stat-block", { autoAlpha: 0, y: 20 });
      gsap.set(odometerCols, { yPercent: 0 });

      const pathLens: number[] = [];
      iconPaths.forEach((p, i) => {
        pathLens[i] = p.getTotalLength();
        gsap.set(p, { strokeDasharray: pathLens[i], strokeDashoffset: pathLens[i] });
      });

      gsap.set(careCards, { autoAlpha: 0 });
      careCards.forEach((card, i) => {
        gsap.set(card, { x: i % 2 === 0 ? -36 : 36 });
      });
      gsap.set(careBars, { scaleY: 0, transformOrigin: "top" });
      gsap.set(careIconWraps, { scale: 0 });

      // --- header + stat blocks in ---
      const headTl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" },
      });
      headTl
        .to(".impact-eyebrow", { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to(".impact-heading", { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out" }, "-=0.25")
        .to(".impact-copy", { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.35")
        .to(".stat-block", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, "-=0.2");

      // --- odometer roll-up + icon draw, per stat block ---
      const statsTl = gsap.timeline({
        scrollTrigger: { trigger: ".stats-row", start: "top 78%", toggleActions: "play none none reverse" },
      });
      STATS.forEach((stat, statIndex) => {
        const cols = gsap.utils.toArray<HTMLElement>(`[data-stat="${stat.id}"] .odometer-col`);
        cols.forEach((col, colIndex) => {
          const digit = Number(col.dataset.digit);
          statsTl.to(
            col,
            { yPercent: -(digit * 10), duration: 0.9, ease: "power4.inOut" },
            statIndex * 0.15 + colIndex * 0.05
          );
        });
        if (iconPaths[statIndex]) {
          statsTl.to(
            iconPaths[statIndex],
            { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" },
            statIndex * 0.15
          );
        }
      });

      // --- care cards: alternating slide-in, accent bar draws, icon pops ---
      const careTl = gsap.timeline({
        scrollTrigger: { trigger: ".care-row", start: "top 82%", toggleActions: "play none none reverse" },
      });
      careCards.forEach((card, i) => {
        careTl.to(card, { autoAlpha: 1, x: 0, duration: 0.7, ease: "power3.out" }, i * 0.18);
        if (careBars[i]) careTl.to(careBars[i], { scaleY: 1, duration: 0.5, ease: "power2.inOut" }, i * 0.18 + 0.1);
        if (careIconWraps[i]) careTl.to(careIconWraps[i], { scale: 1, duration: 0.5, ease: "back.out(1.8)" }, i * 0.18 + 0.2);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} relative`}
    >
      {/* stats band — dark, ledger-style */}
      <div className="py-24 sm:py-28" style={{ backgroundColor: INK }}>
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <div
            className="impact-eyebrow inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em]"
            style={{ borderColor: `${MILK}33`, color: `${MILK}CC` }}
          >
            <span aria-hidden style={{ color: TURMERIC }}>●</span> Our Impact
          </div>

          <h2
            className="impact-heading mt-6 font-display text-[clamp(1.75rem,3vw+1rem,3rem)] font-semibold leading-[1.05]"
            style={{ color: MILK }}
          >
            Making a Difference Together
          </h2>

          <p
            className="impact-copy mx-auto mt-5 max-w-xl font-body text-base leading-relaxed sm:text-lg"
            style={{ color: `${MILK}B3` }}
          >
            Through your generous support, we&apos;ve been able to transform countless
            lives and provide a safe haven for cows in need.
          </p>

          <div className="stats-row mt-16 grid grid-cols-2 gap-y-12 sm:grid-cols-4 sm:gap-y-0">
            {STATS.map((stat) => (
              <div key={stat.id} className="stat-block flex flex-col items-center" data-stat={stat.id}>
                <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden style={{ color: TURMERIC }}>
                  <path
                    className="stat-icon-path"
                    d={stat.path}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div
                  className="mt-3 text-[clamp(1.75rem,3vw+1rem,2.75rem)] font-semibold"
                  style={{ color: MILK }}
                >
                  <OdometerValue value={stat.value} format={stat.format} />
                </div>
                <div
                  className="mt-2 font-body text-sm uppercase tracking-[0.14em]"
                  style={{ color: `${MILK}99` }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* care cards — light band */}
      <div className="py-20 sm:py-24" style={{ backgroundColor: CREAM }}>
        <div className="care-row mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:grid-cols-3 sm:px-8 lg:px-16">
          {CARE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="care-card relative overflow-hidden rounded-sm py-8 pl-7 pr-6"
              style={{ backgroundColor: MILK }}
            >
              <div className="care-bar absolute left-0 top-0 h-full w-[3px]" style={{ backgroundColor: CLAY }} />
              <div
                className="care-icon-wrap flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: `${BANYAN}1A` }}
              >
                <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden style={{ color: BANYAN }}>
                  <path
                    d={item.path}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold" style={{ color: HIDE }}>
                {item.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed" style={{ color: INK }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}