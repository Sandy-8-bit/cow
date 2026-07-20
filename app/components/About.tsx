"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fraunces, karla, spaceMono } from "@/lib/fonts";

gsap.registerPlugin(ScrollTrigger);

// Design-system tokens (see design-system.md §2)
const CREAM = "#F7EFDD";
const HIDE = "#6B4A32";
const CLAY = "#B5652D";
const TURMERIC = "#E8A33D";
const BANYAN = "#4B6043";
const BRASS = "#C9A227";
const INK = "#2E241C";
const MILK = "#FFFBF2";

// Jagged edge covering the left ~90% of the frame — slides off to reveal the photo.
const TORN_EDGE_CLIP =
  "polygon(0% 0%, 92% 0%, 96% 6%, 90% 11%, 97% 17%, 89% 23%, 98% 29%, 91% 35%, 96% 41%, 88% 47%, 99% 53%, 90% 59%, 97% 65%, 89% 71%, 96% 77%, 91% 83%, 98% 89%, 90% 95%, 94% 100%, 0% 100%)";

type Pillar = {
  title: string;
  description: string;
  path: string; // SVG path, 32x32 viewBox
};

const PILLARS: Pillar[] = [
  {
    title: "Compassion",
    description: "Every cow deserves love, care, and a safe home",
    path: "M16,27 C16,27 3,18.6 3,10.4 C3,5.4 7,2.4 11,2.4 C14,2.4 16.2,4.1 16,6.1 C15.8,4.1 18,2.4 21,2.4 C25,2.4 29,5.4 29,10.4 C29,18.6 16,27 16,27 Z",
  },
  {
    title: "Protection",
    description: "Rescuing cows from abandonment and harm",
    path: "M16,2 L28,6.5 C28,15.5 25,23.5 16,29 C7,23.5 4,15.5 4,6.5 Z M16,2 L16,29",
  },
  {
    title: "Community",
    description: "Building a network of supporters and volunteers",
    path: "M11,15 a5,5 0 1,0 0.001,0 Z M21,15 a4,4 0 1,0 0.001,0 Z M2,27 C2,21 6,18 11,18 C16,18 20,21 20,27 M17,19 C21,19 26,21.5 27.5,27",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const tornRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const iconPaths = gsap.utils.toArray<SVGPathElement>(".pillar-icon-path");
      const pillarCards = gsap.utils.toArray<HTMLDivElement>(".pillar-card");

      if (reduced) {
        gsap.set(
          [".about-eyebrow", ".about-heading", ".about-copy p", ".about-cta", pillarCards],
          { opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }
        );
        gsap.set(tornRef.current, { xPercent: -105 });
        gsap.set(dividerRef.current, { scaleX: 1 });
        iconPaths.forEach((p) => gsap.set(p, { strokeDashoffset: 0 }));
        return;
      }

      // --- initial states ---
      gsap.set(".about-eyebrow", { autoAlpha: 0, y: -10 });
      gsap.set(".about-heading", { clipPath: "inset(0 100% 0 0)" });
      gsap.set(".about-copy p", { autoAlpha: 0, y: 14 });
      gsap.set(".about-cta", { autoAlpha: 0, y: 12 });
      gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: "center" });
      gsap.set(pillarCards, { autoAlpha: 0, y: 26 });

      const pathLens: number[] = [];
      iconPaths.forEach((p, i) => {
        pathLens[i] = p.getTotalLength();
        gsap.set(p, { strokeDasharray: pathLens[i], strokeDashoffset: pathLens[i] });
      });

      // --- torn-paper reveal on the photo, tied to scroll entry ---
      gsap.to(tornRef.current, {
        xPercent: -105,
        duration: 1.1,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });

      // --- copy block: curtain-wipe heading, then paragraphs, then CTA ---
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".about-eyebrow", { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to(".about-heading", { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "expo.out" }, "-=0.15")
        .to(".about-copy p", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" }, "-=0.4")
        .to(".about-cta", { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" }, "-=0.2");

      // --- brass divider grows from center ---
      gsap.to(dividerRef.current, {
        scaleX: 1,
        duration: 0.7,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: dividerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // --- pillar cards: staggered rise, icon strokes draw in sync ---
      const pillarsTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".pillars-row",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      pillarCards.forEach((card, i) => {
        pillarsTl.to(
          card,
          { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" },
          i * 0.15
        );
        if (iconPaths[i]) {
          pillarsTl.to(
            iconPaths[i],
            { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" },
            i * 0.15 + 0.1
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} relative overflow-hidden py-24 sm:py-28 lg:py-32`}
      style={{ backgroundColor: CREAM }}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-16">
        {/* copy column */}
        <div className="lg:col-span-5 lg:flex lg:flex-col lg:justify-center">
          <div
            className="about-eyebrow inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em]"
            style={{ borderColor: `${HIDE}33`, color: HIDE }}
          >
            <span aria-hidden style={{ color: TURMERIC }}>●</span> About Virundhavan
          </div>

          <h2
            className="about-heading mt-6 font-display text-[clamp(1.75rem,3vw+1rem,3rem)] font-semibold leading-[1.05]"
            style={{ color: HIDE }}
          >
            A Sanctuary of{" "}
            <em className="font-medium not-italic" style={{ color: CLAY }}>
              Love &amp; Care
            </em>
          </h2>

          <div className="about-copy mt-6 space-y-4 font-body text-base leading-relaxed sm:text-lg" style={{ color: INK }}>
            <p>
              Virundhavan is a sacred sanctuary dedicated to the protection and welfare
              of cows. Founded on the principles of compassion and reverence for all
              life, we provide a safe haven for abandoned, injured, and elderly cows.
            </p>
            <p>
              Our dedicated team works tirelessly to ensure every cow receives
              nutritious food, medical care, and the love they deserve. Through your
              support, we continue to expand our mission and save more lives.
            </p>
          </div>

          <a
            href="#donate"
            className="about-cta group mt-8 inline-flex w-fit items-center gap-2 border-b-2 pb-1 font-body font-medium transition-colors"
            style={{ color: CLAY, borderColor: `${CLAY}66` }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = CLAY)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${CLAY}66`)}
          >
            See how your donation helps
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* image column — torn-paper reveal */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm sm:aspect-[16/11]">
            <Image
              src="/cow5.jpg"
              alt="A cow resting under care at the Virundhavan sanctuary"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-center"
            />
            <div
              ref={tornRef}
              aria-hidden
              className="absolute inset-0 z-10"
              style={{ backgroundColor: CREAM, clipPath: TORN_EDGE_CLIP }}
            />
          </div>
        </div>
      </div>

      {/* brass divider */}
      <div
        ref={dividerRef}
        aria-hidden
        className="mx-auto mt-20 h-[2px] w-24 sm:mt-24"
        style={{ backgroundColor: BRASS }}
      />

      {/* pillars */}
      <div className="pillars-row mx-auto mt-14 grid w-full max-w-7xl grid-cols-1 gap-8 px-5 sm:grid-cols-3 sm:px-8 lg:px-16">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="pillar-card rounded-sm px-6 py-8 text-center sm:text-left"
            style={{ backgroundColor: MILK }}
          >
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden style={{ color: BANYAN }}>
              <path
                className="pillar-icon-path"
                d={pillar.path}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3
              className="mt-4 font-display text-lg font-semibold"
              style={{ color: HIDE }}
            >
              {pillar.title}
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed" style={{ color: INK }}>
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}