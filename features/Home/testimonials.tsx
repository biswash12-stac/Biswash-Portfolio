"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stages = [
  {
    number: "01",
    label: "THINK",
    title: ["Start with", "an idea."],
    description:
      "Understand the problem, explore possibilities and find the right direction before writing code.",
    detail: "CLARITY BEFORE CODE",
  },
  {
    number: "02",
    label: "DESIGN",
    title: ["Give ideas", "a direction."],
    description:
      "Shape concepts into thoughtful interfaces, clear layouts and meaningful interactions.",
    detail: "PURPOSE IN EVERY PIXEL",
  },
  {
    number: "03",
    label: "DEVELOP",
    title: ["Make it", "work."],
    description:
      "Bring frontend, backend and databases together to create something functional and reliable.",
    detail: "BUILT FROM THE GROUND UP",
  },
  {
    number: "04",
    label: "LAUNCH",
    title: ["Put it", "out there."],
    description:
      "Test, refine and ship the finished product so people can actually use it.",
    detail: "TESTED. REFINED. LIVE.",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".process-intro-line",
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".process-intro",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".process-intro-copy",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-intro",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".process-spine-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 75%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils
        .toArray<HTMLElement>(".process-stage")
        .forEach((stage) => {
          const words = stage.querySelectorAll(".process-word");
          const smalls = stage.querySelectorAll(".process-small");
          const ghostNum = stage.querySelector(".process-ghost-num");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top 90%",
              once: true,
            },
          });

          tl.fromTo(
            smalls,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power3.out" }
          )
            .fromTo(
              words,
              { yPercent: 110, rotateX: 8 },
              {
                yPercent: 0,
                rotateX: 0,
                duration: 0.75,
                stagger: 0.08,
                ease: "power4.out",
              },
              "-=0.2"
            )
            .fromTo(
              ghostNum,
              { opacity: 0, x: 18 },
              { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" },
              "-=0.5"
            );

          const onEnter = () => {
            gsap.to(stage, {
              backgroundColor: "rgba(121, 11, 19, 0.18)",
              duration: 0.3,
              ease: "power2.out",
            });
            gsap.to(ghostNum, {
              color: "rgba(255, 183, 3, 0.16)",
              duration: 0.3,
            });
          };
          const onLeave = () => {
            gsap.to(stage, {
              backgroundColor: "rgba(121, 11, 19, 0)",
              duration: 0.4,
              ease: "power2.out",
            });
            gsap.to(ghostNum, {
              color: "rgba(255, 240, 220, 0.04)",
              duration: 0.4,
            });
          };

          stage.addEventListener("mouseenter", onEnter);
          stage.addEventListener("mouseleave", onLeave);
        });

      gsap.fromTo(
        ".process-footer",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-footer",
            start: "top 96%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B0B0D] px-6 py-12 text-[#FFF0DC] sm:px-10 sm:py-14 md:px-16 lg:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-12 h-72 w-72 rounded-full bg-[#790B13]/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-[#FFB703]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Compact intro */}
        <div className="process-intro mb-8">
          <div className="mb-5 flex items-center justify-between border-b border-[#FFF0DC]/12 pb-2.5">
            <span className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.26em] text-[#FFB703]">
              <span className="size-1.5 rounded-full bg-[#FFB703]" />
              HOW I BUILD
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#FFF0DC]/35">
              MY PROCESS / 2026
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-[1.4fr_0.6fr] md:items-end">
            <div className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-black uppercase leading-[0.88] tracking-[-0.02em]">
              <div className="overflow-hidden">
                <span className="process-intro-line block text-[#FFF0DC]">
                  GOOD IDEAS.
                </span>
              </div>
              <div className="overflow-hidden">
                <span className="process-intro-line block text-[#790B13]">
                  REAL BUILDS<span className="text-[#FFB703]">.</span>
                </span>
              </div>
            </div>

            <div className="md:pb-1 md:border-l md:border-[#FFF0DC]/12 md:pl-5">
              <p className="process-intro-copy max-w-xs text-xs leading-5 text-[#FFF0DC]/55">
                From the first thought to the final product — structured,
                deliberate and built to ship.
              </p>
            </div>
          </div>
        </div>

        {/* Compact process list */}
        <div className="process-list relative border-t border-[#FFF0DC]/12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[22px] top-0 hidden h-full w-px bg-[#FFF0DC]/10 md:block"
          >
            <div className="process-spine-fill h-full w-full origin-top bg-linear-to-b from-[#790B13] via-[#FFB703] to-[#790B13]" />
          </div>

          {stages.map((stage) => (
            <article
              key={stage.number}
              className="process-stage group relative grid grid-cols-1 gap-3 border-b border-[#FFF0DC]/12 py-5 transition-colors sm:grid-cols-[54px_1fr_250px] sm:items-center sm:gap-6 md:py-6 md:pl-14"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[16px] top-1/2 hidden size-3 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF0DC]/25 bg-[#0B0B0D] transition-colors duration-300 group-hover:border-[#FFB703] md:flex"
              >
                <span className="size-1 rounded-full bg-[#790B13] transition-colors duration-300 group-hover:bg-[#FFB703]" />
              </span>

              <span
                aria-hidden="true"
                className="process-ghost-num pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 select-none font-display text-[5.5rem] font-black leading-none text-[#FFF0DC]/4 lg:block"
              >
                {stage.number}
              </span>

              <div className="flex items-center gap-3 sm:block">
                <span className="process-small font-display text-2xl font-black leading-none text-[#FFB703]">
                  {stage.number}
                </span>
                <span className="process-small text-[8px] font-bold uppercase tracking-[0.24em] text-[#FFF0DC]/45 sm:mt-1 sm:block">
                  {stage.label}
                </span>
              </div>

              <h3 className="text-2xl font-black leading-[1] tracking-[-0.04em] sm:text-3xl md:text-4xl">
                {stage.title.map((line, idx) => (
                  <span
                    key={line}
                    className="block overflow-hidden"
                    style={{ perspective: "600px" }}
                  >
                    <span
                      className={`process-word block ${
                        idx === 1 ? "text-[#FFF0DC]/45" : "text-[#FFF0DC]"
                      }`}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h3>

              <div className="relative z-10 sm:pl-3 md:border-l md:border-[#FFF0DC]/10">
                <p className="process-small max-w-xs text-[11px] leading-5 text-[#FFF0DC]/55">
                  {stage.description}
                </p>
                <p className="process-small mt-2 inline-flex items-center gap-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-[#FFB703]/80">
                  <span className="size-1 rounded-full bg-[#FFB703]" />
                  {stage.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Compact footer */}
        <div className="process-footer mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-lg font-black uppercase tracking-tight text-[#FFF0DC] sm:text-xl">
            LESS TALK. <span className="text-[#FFB703]">MORE BUILDING.</span>
          </p>

          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#FFF0DC]/35">
            THINK / DESIGN / DEVELOP / LAUNCH
          </span>
        </div>
      </div>
    </section>
  );
}