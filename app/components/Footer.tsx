// components/Footer.tsx
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import gsap from "gsap";
import { fraunces, karla, spaceMono } from "@/lib/fonts";

const CLAY = "#B5652D";
const TURMERIC = "#E8A33D";
const BRASS = "#C9A227";
const MILK = "#FFFBF2";
const HIDE = "#6B4A32";

const QUICK_LINKS = [
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Gallery", href: "#gallery" },
  { label: "Donate", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

const RIBBON_TEXT = "Every cow deserves care  ·  Every rupee counts  ·  ";

export default function Footer() {
  const ribbonRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !ribbonRef.current) return;

      tweenRef.current = gsap.to(ribbonRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "none",
      });
    });

    return () => ctx.revert();
  }, []);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // TODO: wire to your newsletter provider / Web3Forms
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable}`}
      style={{ backgroundColor: HIDE }}
    >
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-20 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* brand + newsletter */}
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-bold" style={{ color: TURMERIC }}>
              Virundhavan
            </p>
            <p className="mt-3 max-w-sm font-body text-sm leading-relaxed" style={{ color: `${MILK}B3` }}>
              A sanctuary dedicated to the protection and welfare of cows — food, medical
              care, and shelter for every rescued life.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 flex max-w-sm gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="min-w-0 flex-1 rounded-full border px-4 py-2.5 font-body text-sm outline-none"
                style={{ borderColor: `${MILK}33`, backgroundColor: `${MILK}0D`, color: MILK }}
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: TURMERIC }}
              >
                <Send size={16} style={{ color: HIDE }} strokeWidth={2.25} />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 font-body text-xs" style={{ color: TURMERIC }}>
                Thanks — you&apos;re on the list.
              </p>
            )}
          </div>

          {/* quick links */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: `${MILK}80` }}>
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm transition-colors"
                    style={{ color: `${MILK}D9` }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = TURMERIC)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = `${MILK}D9`)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: `${MILK}80` }}>
              Get in Touch
            </p>
            <div className="mt-4 space-y-2 font-body text-sm" style={{ color: `${MILK}D9` }}>
              <p>contact@virundhavan.org</p>
              <p>+91 98765 43210</p>
              <p>Tamil Nadu, India</p>
            </div>
          </div>
        </div>
      </div>

      {/* marquee ribbon — signature footer element */}
      <div
        className="overflow-hidden border-y py-3"
        style={{ borderColor: `${BRASS}40`, backgroundColor: `${CLAY}` }}
        onMouseEnter={() => tweenRef.current?.timeScale(0)}
        onMouseLeave={() => tweenRef.current?.timeScale(1)}
      >
        <div ref={ribbonRef} className="flex w-max whitespace-nowrap">
          <span className="font-display text-sm font-medium tracking-wide" style={{ color: MILK }}>
            {RIBBON_TEXT.repeat(6)}
          </span>
          <span className="font-display text-sm font-medium tracking-wide" style={{ color: MILK }} aria-hidden>
            {RIBBON_TEXT.repeat(6)}
          </span>
        </div>
      </div>

      {/* bottom bar */}
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-mono text-xs" style={{ color: `${MILK}66` }}>
            © {new Date().getFullYear()} Virundhavan Trust. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="font-mono text-xs" style={{ color: `${MILK}66` }}>
              Privacy
            </a>
            <a href="#" className="font-mono text-xs" style={{ color: `${MILK}66` }}>
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}