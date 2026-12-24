import Image from "next/image";
﻿import { fraunces, karla, spaceMono } from "@/lib/fonts";

const links = [
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Gallery", href: "#gallery" },
  { label: "Get Involved", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return <footer className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} bg-[#302c24] text-[#fffbf2]`}>
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-16 lg:py-20">
      <div className="lg:col-span-6"><a href="#" aria-label="Vrindaavan Goshala home" className="inline-block"><Image src="/logo-devanagari.png" alt="Vrindaavan Goshala in Devanagari" width={1254} height={990} className="h-auto w-44" /></a><p className="mt-4 max-w-sm font-body text-sm leading-7 text-[#e3daca]">A sanctuary for cows in need of food, shelter and care.</p></div>
      <div className="lg:col-span-3"><p className="font-mono text-xs uppercase tracking-widest text-[#d0c3ad]">Explore</p><nav aria-label="Footer navigation" className="mt-5 grid gap-3">{links.map(link => <a key={link.href} href={link.href} className="font-body text-sm transition-colors hover:text-[#e8a33d]">{link.label}</a>)}</nav></div>
      <div className="lg:col-span-3"><p className="font-mono text-xs uppercase tracking-widest text-[#d0c3ad]">Get in touch</p><div className="mt-5 grid gap-3 font-body text-sm"><a href="mailto:vrindaavangoshala@gmail.com" className="transition-colors hover:text-[#e8a33d]">vrindaavangoshala@gmail.com</a><a href="tel:+919886310118" className="transition-colors hover:text-[#e8a33d]">+91 98863 10118</a><a href="tel:+919025613523" className="transition-colors hover:text-[#e8a33d]">+91 90256 13523</a><p>Tamil Nadu, India</p></div></div>
    </div>
    <div className="mx-auto max-w-7xl border-t border-[#ffffff30] px-5 py-6 font-body text-xs text-[#d0c3ad] sm:px-8 lg:px-16">© {new Date().getFullYear()} Virundhavan Trust</div>
  </footer>;
}
