"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { HeartHandshake, ArrowRight, Heart } from "lucide-react";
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
  const donateRef = useRef<HTMLAnchorElement>(null);
  const donateSealRef = useRef<HTMLSpanElement>(null);
  const heartRef = useRef<SVGSVGElement>(null);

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

        return;
      }

      gsap.set(imageRef.current, { scale: 1.22, transformOrigin: "center" });
      gsap.set(scrimRef.current, { autoAlpha: 0 });
      gsap.set(words, { yPercent: 130 });
      gsap.set(".hero-eyebrow", { autoAlpha: 0, y: -12, rotate: -3 });
      gsap.set(".hero-copy p", { autoAlpha: 0, y: 16 });
      gsap.set(".hero-cta", { autoAlpha: 0, y: 20, scale: 0.92 });
      gsap.set(donateSealRef.current, { x: 10, y: 10 });



      // --- Master load-in: the photo settles first, then the text arrives over it.
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } }).timeScale(1.3);

      tl.to(imageRef.current, { scale: 1.06, duration: 2.6, ease: "power3.out" }, 0)
        .to(scrimRef.current, { autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 0.15)
        .to(".hero-eyebrow", { autoAlpha: 1, y: 0, rotate: 0, duration: 0.65, ease: "back.out(1.8)" }, 0.5)
        .to(words, { yPercent: 0, duration: 0.9, stagger: 0.055, ease: "expo.out" }, 0.65)
        .to(".hero-copy p", { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.3")
        .to(".hero-cta", { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: "back.out(1.7)" }, "-=0.35")
        .to(donateSealRef.current, { x: 6, y: 6, duration: 0.5, ease: "power3.out" }, "-=0.5");

      // Gentle heartbeat pulse on the button's hand-drawn heart — loops forever, small amplitude.
      if (heartRef.current) {
        gsap.to(heartRef.current, {
          scale: 1.18,
          transformOrigin: "center",
          duration: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2.8,
        });
      }

      // Ambient: the photo keeps drifting in, very slowly, for as long as the hero is on screen.
      gsap.to(imageRef.current, {
        scale: 1.16,
        duration: 34,
        ease: "none",
        delay: 2,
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
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#2E241C]`}
    >
      {/* full-bleed background photo */}
      <Image
        ref={imageRef}
        src="/cow-hero-hd.png"
        alt="A cow resting beside a pink wall"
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

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24 sm:pt-40 lg:px-16">
        <div className="hero-copy max-w-[47rem]">
          <div
            className="hero-eyebrow inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em]"
            style={{ color: `${MILK}E6` }}
          >
            <HeartHandshake size={15} aria-hidden /> Gau Seva Trust
          </div>

          <h1 aria-label="Protecting Sacred Cows With Love & Compassion" className="mt-6 max-w-[14ch] font-display text-[clamp(2.5rem,5.4vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.025em]" style={{ color: MILK }}>
            {[...LINE_ONE, ...LINE_TWO].map((word, index) => (
              <span key={index} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <span className="word-inner inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-md font-body text-base leading-relaxed sm:text-lg" style={{ color: `${MILK}E6` }}>
            Join us in our mission to rescue, shelter, and care for abandoned and injured
            cows across India.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            {/* Donate button — a hand-stamped seal: an offset shape rides behind it
                and the two settle together on load, and close in further on hover/press. */}
            <a
              ref={donateRef}
              href="#donate"
              className="hero-cta group relative inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span
                ref={donateSealRef}
                aria-hidden
                className="absolute inset-0 rounded-sm"
                style={{ backgroundColor: INK }}
              />
              <span
                className="relative flex items-center gap-2.5 rounded-sm px-8 py-4 font-body font-semibold transition-transform duration-300 group-active:scale-[0.97]"
                style={{ backgroundColor: TURMERIC, color: INK }}
              >
                <Heart ref={heartRef} className="h-4 w-4 shrink-0" aria-hidden strokeWidth={2} />
                Donate Now
              </span>
            </a>

            <a
              href="#about"
              className="hero-cta group inline-flex items-center gap-2 font-body font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={{ color: MILK }}
              onMouseEnter={(e) => (e.currentTarget.style.color = ROSE)}
              onMouseLeave={(e) => (e.currentTarget.style.color = MILK)}
            >
              Learn More
              <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

        </div>
      </div>

    </section>
  );
} 
