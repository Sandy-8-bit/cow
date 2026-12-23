// components/Navbar.tsx
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { fraunces, karla } from "@/lib/fonts";

gsap.registerPlugin(ScrollTrigger, Draggable);

const TURMERIC = "#E8A33D";
const MILK = "#FFFBF2";
const INK = "#2E241C";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Gallery", href: "#gallery" },
  { label: "Donate", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const pillRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // solidify pill on scroll
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.set(pillRef.current, {
        backgroundColor: `${INK}26`,
        boxShadow: "0 0 0 rgba(0,0,0,0)",
      });

      ScrollTrigger.create({
        start: "top -40",
        end: 99999,
        onUpdate: (self) => {
          gsap.to(pillRef.current, {
            backgroundColor: self.progress > 0 || window.scrollY > 40 ? `${INK}CC` : `${INK}26`,
            boxShadow: window.scrollY > 40 ? "0 8px 30px rgba(0,0,0,0.25)" : "0 0 0 rgba(0,0,0,0)",
            duration: reduced ? 0.01 : 0.4,
            ease: "power2.out",
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  // mobile drawer: entrance + swipe-to-close
  useLayoutEffect(() => {
    if (!open) return;

    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.set(drawerPanelRef.current, { autoAlpha: 1, y: 0, scale: 1 });
      } else {
        gsap.fromTo(
          drawerPanelRef.current,
          { autoAlpha: 0, y: -16, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" }
        );
      }

      if (drawerPanelRef.current) {
        Draggable.create(drawerPanelRef.current, {
          type: "y",
          bounds: { minY: -40, maxY: 40 },
          inertia: true,
          onDragEnd: function () {
            if (Math.abs(this.y) > 24) {
              setOpen(false);
            } else {
              gsap.to(drawerPanelRef.current, { y: 0, duration: 0.35, ease: "elastic.out(1, 0.6)" });
            }
          },
        });
      }
    }, drawerRef);

    return () => ctx.revert();
  }, [open]);

  return (
    <header className={`${fraunces.variable} ${karla.variable} fixed inset-x-0 top-4 z-50 sm:top-6`}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          ref={pillRef}
          className="flex items-center justify-between gap-4 rounded-[2rem] px-3 py-2 backdrop-blur-md sm:px-4 md:rounded-full md:pr-7"
        >
          <a href="#" aria-label="Vrindaavan Goshala home" className="shrink-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <Image
              src="/logo-en-transparent.png"
              alt="Vrindaavan Goshala"
              width={1518}
              height={1036}
              priority
              className="h-14 w-auto sm:h-16"
            />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-[15px] font-medium transition-colors"
                style={{ color: MILK }}
                onMouseEnter={(e) => (e.currentTarget.style.color = TURMERIC)}
                onMouseLeave={(e) => (e.currentTarget.style.color = MILK)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full md:hidden"
            style={{ color: MILK }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* mobile drawer */}
        {open && (
          <div ref={drawerRef} className="mt-3 md:hidden">
            <div
              ref={drawerPanelRef}
              className="cursor-grab rounded-3xl px-6 py-6 active:cursor-grabbing"
              style={{ backgroundColor: `${INK}F0`, touchAction: "none" }}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full" style={{ backgroundColor: `${MILK}40` }} />
              <nav className="flex flex-col gap-1">
                {LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 font-body text-base font-medium"
                    style={{ color: MILK }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
