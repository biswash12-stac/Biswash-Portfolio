"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/biswash12-stac", external: true },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
  { label: "Email", href: "mailto:mainalibiswas757@gmail.com", external: false },
];

const marqueeItems = [
  "Available for select builds",
  "Full-stack engineering",
  "Motion & interactive UI",
  "Kathmandu, Nepal",
];

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const magneticBtnRef = useRef<HTMLAnchorElement | null>(null);
  const webGraphicRef = useRef<SVGSVGElement | null>(null);

  const [nepalTime, setNepalTime] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());

    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kathmandu",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setNepalTime(formatted);
    };

    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let removeMagneticListeners: (() => void) | undefined;
    let removePointerListener: (() => void) | undefined;

    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: footer,
          start: "top 90%",
          once: true,
        },
      });

      gsap.to(".footer-marquee-track", {
        xPercent: -50,
        duration: 30,
        repeat: -1,
        ease: "none",
      });

      const btn = magneticBtnRef.current;
      if (btn) {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });

        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          xTo((e.clientX - (rect.left + rect.width / 2)) * 0.22);
          yTo((e.clientY - (rect.top + rect.height / 2)) * 0.22);
        };

        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        removeMagneticListeners = () => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        };
      }

      const webSvg = webGraphicRef.current;
      if (webSvg) {
        const rotateTo = gsap.quickTo(webSvg, "rotation", {
          duration: 1.2,
          ease: "power2.out",
        });

        const onPointerMove = (e: MouseEvent) => {
          const rect = footer.getBoundingClientRect();
          const normX = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
          rotateTo(normX * 14);
        };

        footer.addEventListener("mousemove", onPointerMove);
        removePointerListener = () => {
          footer.removeEventListener("mousemove", onPointerMove);
        };
      }
    }, footer);

    return () => {
      removeMagneticListeners?.();
      removePointerListener?.();
      ctx.revert();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mainalibiswas757@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative isolate overflow-hidden border-t border-[#FFF0DC]/12 bg-[#0B0B0D] text-[#FFF0DC] selection:bg-[#790B13] selection:text-[#FFF0DC]"
    >
      {/* Subtle ambient crimson & amber glow matching process section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#790B13]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-60 w-60 rounded-full bg-[#FFB703]/8 blur-[110px]"
      />

      {/* Watermarked ghost monogram */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[8rem] font-black leading-none tracking-tighter text-[#FFF0DC]/[0.035] sm:text-[11rem]"
      >
        BM
      </span>

      {/* Geometric web motif in corner */}
      <svg
        ref={webGraphicRef}
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-[#FFB703]/15"
      >
        <circle cx="160" cy="160" r="44" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="160" cy="160" r="84" fill="none" stroke="#790B13" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="160" cy="160" r="124" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1" />
        {Array.from({ length: 8 }).map((_, idx) => {
          const angle = (idx * Math.PI) / 4;
          const x2 = 160 + Math.cos(angle) * 140;
          const y2 = 160 + Math.sin(angle) * 140;
          return (
            <line
              key={idx}
              x1="160"
              y1="160"
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          );
        })}
      </svg>

      {/* Top crimson ribbon */}
      <div className="relative z-10 overflow-hidden border-b border-[#0B0B0D]/15 bg-[#FFB703] py-3 text-[#0B0B0D]">
  <div className="footer-marquee-track flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs font-black uppercase tracking-[0.26em] sm:text-[13px]">
    {Array.from({ length: 6 }).map((_, loopIdx) => (
      <span key={loopIdx} className="flex items-center gap-8">
        {marqueeItems.map((item) => (
          <span key={`${loopIdx}-${item}`} className="flex items-center gap-8">
            <span>{item}</span>
            <span className="text-[#790B13]">/</span>
          </span>
        ))}
      </span>
    ))}
  </div>
</div>

      {/* Main editorial footer body */}
      <div className="relative z-10 mx-auto max-w-330 px-6 pt-12 pb-8 sm:px-10 md:px-16 lg:px-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Headline + CTA */}
          <div className="footer-reveal lg:col-span-6">
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#FFB703]">
              <span className="size-1.5 rounded-full bg-[#FFB703]" />
              <span>Open for select projects</span>
            </div>

            <h2 className="font-display text-3xl font-black uppercase leading-[0.94] tracking-[-0.02em] text-[#FFF0DC] sm:text-4xl">
              Good ideas deserve
              <span className="block text-[#FFB703]">sharp execution.</span>
            </h2>

            <p className="mt-3 max-w-md text-xs leading-5 text-[#FFF0DC]/60 sm:text-sm sm:leading-6">
              Full-stack developer building fast, tactile web applications and thoughtful interfaces from Kathmandu.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                ref={magneticBtnRef}
                href="mailto:mainalibiswas757@gmail.com"
                className="group inline-flex items-center gap-2 rounded-full bg-[#e63946] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B0B0D] transition-colors hover:bg-[#FFF0DC]"
              >
                <span>Start a project</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF0DC]/20 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFF0DC]/75 transition hover:border-[#FFB703] hover:text-[#FFB703]"
              >
                {copied ? "Copied email" : "Copy email"}
              </button>
            </div>
          </div>

          {/* Right column: Index columns */}
          <div className="footer-reveal grid grid-cols-2 gap-8 border-t border-[#FFF0DC]/12 pt-8 sm:grid-cols-3 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#FFB703]">
                01 / Index
              </p>
              <ul className="space-y-2 text-sm text-[#FFF0DC]/70">
                {navLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 transition hover:text-[#FFF0DC]"
                    >
                      <span className="h-px w-0 bg-[#FFB703] transition-all duration-300 group-hover:w-3" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#FFB703]">
                02 / Links
              </p>
              <ul className="space-y-2 text-sm text-[#FFF0DC]/70">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-1.5 transition hover:text-[#FFB703]"
                    >
                      <span>{link.label}</span>
                      <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#FFB703]">
                03 / Base
              </p>
              <div className="space-y-1.5 text-xs text-[#FFF0DC]/55">
                <p className="font-semibold text-[#FFF0DC]/85">Kathmandu, Nepal</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFF0DC]/50">
                  {nepalTime ? `${nepalTime} NPT` : "Syncing NPT…"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom colophon bar */}
        <div className="footer-reveal mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#FFF0DC]/12 pt-5 text-xs text-[#FFF0DC]/45 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 font-mono text-[11px]">
            <span className="font-black tracking-tight text-[#FFF0DC]">
              BM<span className="text-[#FFB703]">.</span>
            </span>
            <span>© {year ?? ""} Biswash Mainali</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFF0DC]/70 transition hover:text-[#FFB703]"
          >
            <span>Back to top</span>
            <span className="flex size-6 items-center justify-center border border-[#FFF0DC]/20 transition group-hover:border-[#FFB703] group-hover:bg-[#FFB703] group-hover:text-[#0B0B0D]">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}