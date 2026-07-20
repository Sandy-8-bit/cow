"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CLAY = "#B5652D";

type GalleryImage = { name: string; url: string };

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cards = gsap.utils.toArray<HTMLDivElement>(".gallery-card");

      if (reduced) {
        gsap.set(cards, { autoAlpha: 1, rotationY: 0 });
        return;
      }

      gsap.set(cards, { autoAlpha: 0, rotationY: 90, transformPerspective: 800 });

      gsap.to(cards, {
        autoAlpha: 1,
        rotationY: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 85%", toggleActions: "play none none reverse" },
      });

      // 3D tilt-on-hover per card
      cards.forEach((card) => {
        const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3" });
        const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3" });

        const onMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          rotateY(relX * 18);
          rotateX(-relY * 18);
        };
        const onLeave = () => {
          gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "power3.out" });
        };

        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
      });
    }, gridRef);

    return () => ctx.revert();
  }, [images.length]);

  return (
    <div
      ref={gridRef}
      className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-4 px-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-4 lg:px-16"
      style={{ perspective: "1000px" }}
    >
      {images.map((image) => (
        <div
          key={image.name}
          className="gallery-card relative aspect-square overflow-hidden rounded-sm"
          style={{ transformStyle: "preserve-3d", boxShadow: `0 1px 0 ${CLAY}22` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.url} alt="A cow at the Virundhavan shelter" className="h-full w-full object-cover" />
        </div>
      ))}
    </div>
  );
}