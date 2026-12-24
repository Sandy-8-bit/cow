"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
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

const CONTACT_DETAILS = [
  { id: "email", label: "Email", value: "vrindaavangoshala@gmail.com", href: "mailto:vrindaavangoshala@gmail.com", icon: Mail },
  { id: "phone-1", label: "Phone", value: "+91 98863 10118", href: "tel:+919886310118", icon: Phone },
  { id: "phone-2", label: "Phone", value: "+91 90256 13523", href: "tel:+919025613523", icon: Phone },
  { id: "location", label: "Location", value: "Tamil Nadu, India", href: null, icon: MapPin },
];

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const detailItems = gsap.utils.toArray<HTMLDivElement>(".detail-item");
      const fields = gsap.utils.toArray<HTMLDivElement>(".form-field");

      if (reduced) {
        gsap.set([".contact-eyebrow", ".contact-heading", ".contact-copy", detailItems, fields, ".contact-line"], {
          opacity: 1,
          y: 0,
          scaleY: 1,
        });
        return;
      }

      gsap.set([".contact-eyebrow", ".contact-heading", ".contact-copy"], { autoAlpha: 0, y: 14 });
      gsap.set(".contact-line", { scaleY: 0, transformOrigin: "top" });
      gsap.set(detailItems, { autoAlpha: 0, x: -16 });
      gsap.set(fields, { autoAlpha: 0, y: 12 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" },
      });

      tl.to(".contact-eyebrow", { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to(".contact-heading", { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out" }, "-=0.25")
        .to(".contact-copy", { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.35")
        // vertical brass line grows first, detail items appear as it passes each one
        .to(".contact-line", { scaleY: 1, duration: 0.9, ease: "power3.inOut" }, "-=0.1")
        .to(detailItems, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.18, ease: "power3.out" }, "-=0.7")
        .to(fields, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08, ease: "power2.out" }, "-=0.5");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY!);
    formData.append("subject", "New message from Virundhavan website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setStatus("success");
        form.reset();
        gsap.fromTo(
          ".submit-check",
          { scale: 0, rotate: -25 },
          { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(2.2)" }
        );
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} py-24 sm:py-28`}
      style={{ backgroundColor: CREAM }}
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div
          className="contact-eyebrow inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em]"
          style={{ borderColor: `${HIDE}33`, color: HIDE }}
        >
          Get in Touch
        </div>

        <h2
          className="contact-heading mt-6 font-display text-[clamp(1.75rem,3vw+1rem,3rem)] font-semibold leading-[1.05]"
          style={{ color: HIDE }}
        >
          Contact Us
        </h2>

        <p className="contact-copy mx-auto mt-4 max-w-xl font-body text-base leading-relaxed sm:text-lg" style={{ color: INK }}>
          Have questions or want to learn more? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
        {/* left: reach out + contact details */}
        <div>
          <h3 className="font-display text-xl font-semibold" style={{ color: HIDE }}>
            Reach Out to Us
          </h3>
          <p className="mt-3 font-body text-base leading-relaxed" style={{ color: INK }}>
            Whether you want to donate, volunteer, or simply learn more about our work,
            we&apos;re here to answer your questions and welcome your support.
          </p>

          <div className="relative mt-10 pl-8">
            <div
              className="contact-line absolute left-0 top-1 h-[calc(100%-2rem)] w-[2px]"
              style={{ backgroundColor: BRASS }}
            />
            <div className="space-y-8">
              {CONTACT_DETAILS.map((detail) => {
                const Icon = detail.icon;
                const content = (
                  <div className="detail-item flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${BANYAN}1A` }}
                    >
                      <Icon size={20} strokeWidth={1.75} style={{ color: BANYAN }} aria-hidden />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: `${HIDE}99` }}>
                        {detail.label}
                      </p>
                      <p className="mt-0.5 font-body text-base font-medium" style={{ color: INK }}>
                        {detail.value}
                      </p>
                    </div>
                  </div>
                );
                return detail.href ? (
                  <a key={detail.id} href={detail.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={detail.id}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>

        {/* right: form */}
        <form onSubmit={handleSubmit} className="rounded-sm p-7 sm:p-8" style={{ backgroundColor: MILK }}>
          <div className="form-field">
            <label className="font-body text-sm font-medium" style={{ color: INK }}>
              Name *
              <input
                type="text"
                name="name"
                required
                className="mt-1.5 w-full rounded-sm border bg-transparent px-3 py-2.5 font-body text-sm outline-none focus:ring-2"
                style={{ borderColor: `${HIDE}33` }}
              />
            </label>
          </div>

          <div className="form-field mt-4">
            <label className="font-body text-sm font-medium" style={{ color: INK }}>
              Email *
              <input
                type="email"
                name="email"
                required
                className="mt-1.5 w-full rounded-sm border bg-transparent px-3 py-2.5 font-body text-sm outline-none focus:ring-2"
                style={{ borderColor: `${HIDE}33` }}
              />
            </label>
          </div>

          <div className="form-field mt-4">
            <label className="font-body text-sm font-medium" style={{ color: INK }}>
              Phone
              <input
                type="tel"
                name="phone"
                className="mt-1.5 w-full rounded-sm border bg-transparent px-3 py-2.5 font-body text-sm outline-none focus:ring-2"
                style={{ borderColor: `${HIDE}33` }}
              />
            </label>
          </div>

          <div className="form-field mt-4">
            <label className="font-body text-sm font-medium" style={{ color: INK }}>
              Message *
              <textarea
                name="message"
                required
                rows={4}
                className="mt-1.5 w-full resize-none rounded-sm border bg-transparent px-3 py-2.5 font-body text-sm outline-none focus:ring-2"
                style={{ borderColor: `${HIDE}33` }}
              />
            </label>
          </div>

          {/* honeypot â€” spam trap, keep hidden */}
          <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

          <button
            type="submit"
            disabled={status === "submitting"}
            className="form-field mt-6 flex w-full items-center justify-center gap-2 rounded-sm py-3 font-body font-semibold transition-opacity disabled:opacity-60"
            style={{ backgroundColor: TURMERIC, color: INK }}
          >
            {status === "success" ? (
              <>
                <Check size={18} className="submit-check" strokeWidth={2.5} />
                Message Sent
              </>
            ) : (
              <>
                <Send size={16} strokeWidth={2} />
                {status === "submitting" ? "Sendingâ€¦" : "Send Message"}
              </>
            )}
          </button>

          {status === "error" && (
            <p className="form-field mt-3 font-body text-sm" style={{ color: "#B3261E" }}>
              Something went wrong â€” please try again or email us directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
