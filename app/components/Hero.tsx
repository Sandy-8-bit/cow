"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fraunces, karla, spaceMono } from "@/lib/fonts";

gsap.registerPlugin(ScrollTrigger);

const LINE_ONE = "Protecting Sacred Cows".split(" ");
const LINE_TWO = "With Love & Compassion".split(" ");

// Pulled straight from the palette so colors render correctly even if
// tailwind.config.ts hasn't been merged into the host project yet.
const MILK = "#FFFBF2";
const INK = "#2E241C";
const TURMERIC = "#E8A33D";
const ROSE = "#D9948C"; // dusty rose, sampled from the courtyard wall in the photo

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const donateRef = useRef<HTMLButtonElement>(null);
  const donateSealRef = useRef<HTMLSpanElement>(null);
  const heartRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const words = gsap.utils.toArray<HTMLSpanElement>(".word-inner");

      if (reduced) {
        gsap.set(
          [imageRef.current, scrimRef.current, ".hero-eyebrow", ".hero-copy p", ".hero-cta", words],
          { opacity: 1, scale: 1, y: 0, yPercent: 0, rotate: 0, x: 0 }
        );
        gsap.set(".hero-underline path", { strokeDashoffset: 0 });
        if (heartRef.current) {
          const len = heartRef.current.getTotalLength();
          gsap.set(heartRef.current, { strokeDasharray: len, strokeDashoffset: 0 });
        }
        return;
      }

      gsap.set(imageRef.current, { scale: 1.22, transformOrigin: "center" });
      gsap.set(scrimRef.current, { autoAlpha: 0 });
      gsap.set(words, { yPercent: 130 });
      gsap.set(".hero-eyebrow", { autoAlpha: 0, y: -12, rotate: -3 });
      gsap.set(".hero-copy p", { autoAlpha: 0, y: 16 });
      gsap.set(".hero-cta", { autoAlpha: 0, y: 20, scale: 0.92 });
      gsap.set(".hero-underline path", { strokeDasharray: 400, strokeDashoffset: 400 });
      gsap.set(donateSealRef.current, { x: 10, y: 10 });

      let heartLen = 0;
      if (heartRef.current) {
        heartLen = heartRef.current.getTotalLength();
        gsap.set(heartRef.current, { strokeDasharray: heartLen, strokeDashoffset: heartLen });
      }

      // --- Master load-in: the photo settles first, then the text arrives over it.
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to(imageRef.current, { scale: 1.06, duration: 2.6, ease: "power3.out" }, 0)
        .to(scrimRef.current, { autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 0.15)
        .to(".hero-eyebrow", { autoAlpha: 1, y: 0, rotate: 0, duration: 0.65, ease: "back.out(1.8)" }, 0.5)
        .to(words, { yPercent: 0, duration: 0.9, stagger: 0.055, ease: "expo.out" }, 0.65)
        .to(".hero-underline path", { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, "-=0.4")
        .to(".hero-copy p", { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.3")
        .to(".hero-cta", { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: "back.out(1.7)" }, "-=0.35")
        .to(donateSealRef.current, { x: 6, y: 6, duration: 0.5, ease: "power3.out" }, "-=0.5")
        .to(heartRef.current, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, "-=0.5");

      // Gentle heartbeat pulse on the button's hand-drawn heart — loops forever, small amplitude.
      if (heartRef.current) {
        gsap.to(heartRef.current, {
          scale: 1.18,
          transformOrigin: "center",
          duration: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 3.6,
        });
      }

      // Ambient: the photo keeps drifting in, very slowly, for as long as the hero is on screen.
      gsap.to(imageRef.current, {
        scale: 1.16,
        duration: 34,
        ease: "none",
        delay: 2.6,
      });

      // --- Scroll parallax: image drifts slower than the page, text drifts a touch faster.
      gsap.to(imageRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-copy", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });

      // --- Magnetic donate button (the seal shadow rides along underneath it) ---
      const btn = donateRef.current;
      if (btn) {
        const btnX = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
        const btnY = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });
        const onBtnMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          btnX(relX * 0.3);
          btnY(relY * 0.3);
        };
        const onBtnLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
        };
        const onBtnEnter = () => {
          gsap.to(donateSealRef.current, { x: 2, y: 2, duration: 0.3, ease: "power3.out" });
        };
        const onBtnLeaveSeal = () => {
          gsap.to(donateSealRef.current, { x: 6, y: 6, duration: 0.4, ease: "power3.out" });
        };
        btn.addEventListener("mousemove", onBtnMove);
        btn.addEventListener("mouseleave", onBtnLeave);
        btn.addEventListener("mouseenter", onBtnEnter);
        btn.addEventListener("mouseleave", onBtnLeaveSeal);
        return () => {
          btn.removeEventListener("mousemove", onBtnMove);
          btn.removeEventListener("mouseleave", onBtnLeave);
          btn.removeEventListener("mouseenter", onBtnEnter);
          btn.removeEventListener("mouseleave", onBtnLeaveSeal);
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[${INK}]`}
    >
      {/* full-bleed background photo */}
      <Image
        ref={imageRef}
        src="/cow3.jpg"
        alt="A rescued cow resting in the shelter courtyard"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center will-change-transform"
      />

      {/* scrim: directional darkening left-to-right, plus a soft top/bottom vignette,
          tuned against this specific photo so the copy stays legible on the pale wall too */}
      <div
        ref={scrimRef}
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: `
            linear-gradient(100deg, rgba(30,22,17,0.92) 0%, rgba(30,22,17,0.72) 34%, rgba(30,22,17,0.4) 58%, rgba(30,22,17,0.12) 82%, rgba(30,22,17,0.28) 100%),
            linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.45) 100%)
          `,
        }}
      />

      {/* paper-grain overlay, kept subtle so it reads as texture, not noise */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-[0.15] mix-blend-overlay" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-28 sm:px-8 lg:px-16">
        <div className="hero-copy max-w-2xl">
          <div
            className="hero-eyebrow inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] backdrop-blur-sm"
            style={{ borderColor: `${MILK}40`, backgroundColor: `${MILK}1A`, color: `${MILK}E6` }}
          >
            <span aria-hidden>🐄</span> Gau Seva Trust
          </div>

          <h1 className="mt-6 font-display font-semibold leading-[0.95]" style={{ color: MILK }}>
            <span className="block overflow-hidden text-[clamp(2.5rem,6vw+1rem,5.25rem)]">
              {LINE_ONE.map((w, i) => (
                <span key={i} className="mr-[0.28ch] inline-block overflow-hidden align-bottom">
                  <span className="word-inner inline-block">{w}</span>
                </span>
              ))}
            </span>

            <span
              className="relative mt-2 block overflow-visible text-[clamp(1.9rem,4vw+1rem,3.5rem)] font-medium italic"
              style={{ color: ROSE }}
            >
              <span className="inline-block overflow-hidden">
                {LINE_TWO.map((w, i) => (
                  <span key={i} className="mr-[0.28ch] inline-block overflow-hidden align-bottom">
                    <span className="word-inner inline-block">{w}</span>
                  </span>
                ))}
              </span>
              <svg
                className="hero-underline absolute -bottom-2 left-0 h-4 w-[92%]"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                aria-hidden
                style={{ color: ROSE }}
              >
                <path
                  d="M2,14 C60,4 100,18 150,10 C200,3 250,16 298,8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-md font-body text-lg leading-relaxed" style={{ color: `${MILK}D9` }}>
            Join us in our mission to rescue, shelter, and care for abandoned and injured
            cows across India.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-7">
            {/* Donate button — a hand-stamped seal: an offset shape rides behind it
                and the two settle together on load, and close in further on hover/press. */}
            <button
              ref={donateRef}
              className="hero-cta group relative inline-block focus-visible:outline-none"
            >
              <span
                ref={donateSealRef}
                aria-hidden
                className="absolute inset-0 rounded-[62%_38%_57%_43%/44%_56%_38%_62%]"
                style={{ backgroundColor: INK }}
              />
              <span
                className="relative flex items-center gap-2.5 rounded-[62%_38%_57%_43%/44%_56%_38%_62%] px-8 py-4 font-body font-semibold transition-transform duration-300 group-active:scale-[0.97]"
                style={{ backgroundColor: TURMERIC, color: INK }}
              >
                <svg
                  viewBox="0 0 32 28"
                  className="h-4 w-4 shrink-0"
                  style={{ color: INK }}
                  aria-hidden
                >
                  <path
                    ref={heartRef}
                    d="M16,25 C16,25 2,16.5 2,8.8 C2,3.9 6,1 10,1 C13,1 15.2,2.7 16,4.6 C16.8,2.7 19,1 22,1 C26,1 30,3.9 30,8.8 C30,16.5 16,25 16,25 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                </svg>
                Donate Now
              </span>
            </button>

            <a
              href="#about"
              className="hero-cta group inline-flex items-center gap-2 border-b-2 pb-1 font-body font-medium transition-colors"
              style={{ color: MILK, borderColor: `${MILK}66` }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = ROSE)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${MILK}66`)}
            >
              Learn More
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <p className="mt-8 font-mono text-xs tracking-wide" style={{ color: `${MILK}B3` }}>
            100% OF EVERY DONATION REACHES THE GOSHALA
          </p>
        </div>
      </div>

      {/* grass-tuft silhouette in front of the photo, grounding the frame */}
      <svg
        aria-hidden
        className="absolute bottom-0 left-0 z-10 h-14 w-full sm:h-20"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        style={{ color: "#4B6043" }}
      >
        <path
          d="M0,70 C60,40 90,85 140,55 C190,30 220,80 270,50 C320,25 350,78 400,48 C450,22 480,75 540,52 C600,28 630,80 690,50 C750,24 780,76 840,54 C900,30 930,78 990,50 C1050,26 1080,74 1140,52 C1200,30 1230,76 1290,54 C1340,36 1380,60 1440,44 L1440,100 L0,100 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
} 