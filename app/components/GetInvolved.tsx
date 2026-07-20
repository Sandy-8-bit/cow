"use client";

import { useLayoutEffect, useRef } from "react";
import { HandCoins, Users, PawPrint, Megaphone, type LucideIcon } from "lucide-react";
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
const CREAM = "#F7EFDD";
const MILK = "#FFFBF2";

type Way = {
  id: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: LucideIcon;
};

const WAYS: Way[] = [
  {
    id: "donate",
    title: "Make a Donation",
    description:
      "Your financial support helps us provide food, medical care, and shelter to rescued cows.",
    cta: "Donate Now",
    href: "#donate",
    icon: HandCoins,
  },
  {
    id: "volunteer",
    title: "Volunteer",
    description:
      "Join our team of compassionate volunteers and help with daily care and activities.",
    cta: "Get Involved",
    href: "#volunteer",
    icon: Users,
  },
  {
    id: "sponsor",
    title: "Sponsor a Cow",
    description:
      "Adopt a cow and receive regular updates on their health and happiness.",
    cta: "Learn More",
    href: "#sponsor",
    icon: PawPrint,
  },
  {
    id: "spread",
    title: "Spread the Word",
    description:
      "Share our mission with friends and family to help us reach more supporters.",
    cta: "Contact Us",
    href: "#contact",
    icon: Megaphone,
  },
];

export default function GetInvolved() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const cards = gsap.utils.toArray<HTMLDivElement>(".way-card");
      const iconWraps = gsap.utils.toArray<HTMLDivElement>(".way-icon-wrap");

      if (reduced) {
        gsap.set([".involved-eyebrow", ".involved-heading", ".involved-copy", cards, iconWraps], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        if (pathRef.current) gsap.set(pathRef.current, { strokeDashoffset: 0 });
        return;
      }

      gsap.set([".involved-eyebrow", ".involved-heading", ".involved-copy"], { autoAlpha: 0, y: 14 });
      gsap.set(cards, { autoAlpha: 0, y: 24 });
      gsap.set(iconWraps, { scale: 0 });

      let pathLen = 0;
      if (pathRef.current) {
        pathLen = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
      }

      const headTl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" },
      });
      headTl
        .to(".involved-eyebrow", { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to(".involved-heading", { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out" }, "-=0.25")
        .to(".involved-copy", { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.35");

      // path draws across the row; each icon pops as the line reaches its position
      const rowTl = gsap.timeline({
        scrollTrigger: { trigger: ".ways-row", start: "top 78%", end: "bottom 60%", toggleActions: "play none none reverse" },
      });

      if (pathRef.current) {
        rowTl.to(pathRef.current, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0);
      }
      cards.forEach((card, i) => {
        rowTl.to(card, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, i * 0.3);
        if (iconWraps[i]) {
          rowTl.to(iconWraps[i], { scale: 1, duration: 0.45, ease: "back.out(2)" }, i * 0.3 + 0.15);
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} py-24 sm:py-28`}
      style={{ backgroundColor: CREAM }}
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div
          className="involved-eyebrow inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em]"
          style={{ borderColor: `${HIDE}33`, color: HIDE }}
        >
          <span aria-hidden style={{ color: TURMERIC }}>●</span> Get Involved
        </div>

        <h2
          className="involved-heading mt-6 font-display text-[clamp(1.75rem,3vw+1rem,3rem)] font-semibold leading-[1.05]"
          style={{ color: HIDE }}
        >
          Ways You Can Help
        </h2>

        <p className="involved-copy mx-auto mt-4 max-w-xl font-body text-base leading-relaxed sm:text-lg" style={{ color: INK }}>
          There are many ways to support our mission and make a meaningful difference in the
          lives of cows.
        </p>
      </div>

      <div className="ways-row relative mx-auto mt-16 max-w-6xl px-5 sm:px-8 lg:px-16">
        {/* connecting path — desktop only */}
        <svg
          className="pointer-events-none absolute left-0 top-[38px] hidden w-full sm:block"
          height="4"
          viewBox="0 0 1000 4"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            ref={pathRef}
            d="M60,2 L940,2"
            fill="none"
            stroke={BRASS}
            strokeWidth="2"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS.map((way) => {
            const Icon = way.icon;
            return (
              <div
                key={way.id}
                className="way-card relative flex flex-col items-center rounded-sm px-6 py-8 text-center"
                style={{ backgroundColor: MILK }}
              >
                <div
                  className="way-icon-wrap flex h-16 w-16 items-center justify-center rounded-full border-2"
                  style={{ borderColor: BRASS, backgroundColor: `${TURMERIC}14` }}
                >
                  <Icon size={28} strokeWidth={1.75} style={{ color: BANYAN }} aria-hidden />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold" style={{ color: HIDE }}>
                  {way.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed" style={{ color: INK }}>
                  {way.description}
                </p>

                <a
                  href={way.href}
                  className="group mt-5 inline-flex items-center gap-1.5 font-body text-sm font-semibold"
                  style={{ color: CLAY }}
                >
                  {way.cta}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}