"use client";

import { useRef, type PointerEvent } from "react";
import { ArrowUpRight, HandHeart, HeartHandshake, Megaphone, PawPrint, type LucideIcon } from "lucide-react";
import { fraunces, karla, spaceMono } from "@/lib/fonts";
import styles from "./GetInvolved.module.css";

type Way = { title: string; description: string; cta: string; icon: LucideIcon; tone: string };

const WAYS: Way[] = [
  { title: "Make a Donation", description: "Your financial support helps us provide food, medical care, and shelter to rescued cows.", cta: "Donate Now", icon: HandHeart, tone: "clay" },
  { title: "Volunteer", description: "Join our team of compassionate volunteers and help with daily care and activities.", cta: "Get Involved", icon: HeartHandshake, tone: "sage" },
  { title: "Sponsor a Cow", description: "Adopt a cow and receive regular updates on their health and happiness.", cta: "Learn More", icon: PawPrint, tone: "gold" },
  { title: "Spread the Word", description: "Share our mission with friends and family to help us reach more supporters.", cta: "Contact Us", icon: Megaphone, tone: "rose" },
];

function HelpCard({ way, index }: { way: Way; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--rotate-x", `${(0.5 - y) * 10}deg`);
    card.style.setProperty("--rotate-y", `${(x - 0.5) * 10}deg`);
  }
  function reset() {
    cardRef.current?.style.setProperty("--rotate-x", "0deg");
    cardRef.current?.style.setProperty("--rotate-y", "0deg");
  }
  const Icon = way.icon;
  return <article ref={cardRef} className={`${styles.card} ${styles[way.tone]}`} onPointerMove={move} onPointerLeave={reset}>
    <div className={styles.cardTop}><span className={styles.number}>0{index + 1} / A WAY TO HELP</span></div>
    <div className={styles.iconStage}><span className={styles.iconDisc}><Icon size={28} strokeWidth={1.55} aria-hidden="true" /></span></div>
    <div className={styles.content}><h3>{way.title}</h3><p>{way.description}</p></div>
    <a className={styles.link} href="#contact"><span>{way.cta}</span><span className={styles.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span></a>
  </article>;
}

export default function GetInvolved() {
  return <section id="donate" className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} ${styles.section}`}>
    <div className={styles.inner}><div className={styles.heading}><span className={styles.eyebrow}>A LITTLE KINDNESS GOES A LONG WAY</span><h2>Ways You Can Help</h2><p>There are many ways to support our mission and make a meaningful difference in the lives of cows.</p></div>
      <div className={styles.grid}>{WAYS.map((way, index) => <HelpCard key={way.title} way={way} index={index} />)}</div>
      <p className={styles.note}>EVERY ACT OF KINDNESS MAKES A DIFFERENCE</p>
    </div>
  </section>;
}
