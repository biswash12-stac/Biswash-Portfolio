
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroVisual from "./visual";

gsap.registerPlugin(ScrollTrigger);

const NAME = "BISWASH";
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function ScrambleLink({
  children,
  href,
}: {
  children: string;
  href: string;
}) {
  const textRef = useRef<HTMLSpanElement>(null);

  const scramble = () => {
    const element = textRef.current;
    if (!element) return;

    const original = children;
    let iteration = 0;

    const interval = window.setInterval(() => {
      element.textContent = original
        .split("")
        .map((char, index) => {
          if (index < iteration || char === " ") return char;
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");

      iteration += 0.5;

      if (iteration >= original.length) {
        element.textContent = original;
        window.clearInterval(interval);
      }
    }, 25);
  };

  return (
    <Link
      href={href}
      onMouseEnter={scramble}
      className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#F5F5F0] transition-colors duration-300 hover:text-[#E63946]"
    >
      <span ref={textRef}>{children}</span>
      <span className="text-[#E63946] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
        ↗
      </span>
    </Link>
  );
}

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const rippleLayerRef = useRef<HTMLDivElement>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const waveImpulseRef = useRef<
    ((x: number, y: number, strength?: number) => void) | null
  >(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Background physics-based wave simulation.
  // The simulation runs at one-quarter resolution and never touches the portrait.
  useEffect(() => {
    const root = rootRef.current;
    const canvas = waveCanvasRef.current;
    if (!root || !canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let columns = 0;
    let rows = 0;
    let current = new Float32Array(0);
    let previous = new Float32Array(0);
    let next = new Float32Array(0);
    let imageData: ImageData;
    let animationFrame = 0;
    let lastPointerX = -1000;
    let lastPointerY = -1000;

    const resize = () => {
      const rect = root.getBoundingClientRect();

      columns = Math.max(1, Math.floor(rect.width / 4));
      rows = Math.max(1, Math.floor(rect.height / 4));

      canvas.width = columns;
      canvas.height = rows;

      current = new Float32Array(columns * rows);
      previous = new Float32Array(columns * rows);
      next = new Float32Array(columns * rows);

      imageData = context.createImageData(columns, rows);
    };

    const addImpulse = (
      x: number,
      y: number,
      strength = 3
    ) => {
      if (!columns || !rows) return;

      const rect = root.getBoundingClientRect();

      const centerX = Math.round((x / rect.width) * columns);
      const centerY = Math.round((y / rect.height) * rows);
      const radius = 5;

      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const px = centerX + dx;
          const py = centerY + dy;

          if (
            px < 1 ||
            px >= columns - 1 ||
            py < 1 ||
            py >= rows - 1
          ) {
            continue;
          }

          const distance = dx * dx + dy * dy;
          const influence = Math.exp(-distance / 9);

          current[py * columns + px] += strength * influence;
        }
      }
    };

    waveImpulseRef.current = addImpulse;

    const render = () => {
      if (!columns || !rows) return;

      // Damped two-dimensional wave equation.
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < columns - 1; x++) {
          const index = y * columns + x;

          const neighbors =
            current[index - 1] +
            current[index + 1] +
            current[index - columns] +
            current[index + columns];

          next[index] =
            (neighbors * 0.5 - previous[index]) * 0.975;
        }
      }

      const oldPrevious = previous;
      previous = current;
      current = next;
      next = oldPrevious;

      const pixels = imageData.data;

      for (let i = 0; i < current.length; i++) {
        const value = Math.abs(current[i]);
        const pixel = i * 4;

        pixels[pixel] = 230;
        pixels[pixel + 1] = 57;
        pixels[pixel + 2] = 70;
        pixels[pixel + 3] = Math.min(
          65,
          Math.round(value * 13)
        );
      }

      context.putImageData(imageData, 0, 0);

      animationFrame = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const distance = Math.hypot(
        x - lastPointerX,
        y - lastPointerY
      );

      // Avoid flooding the simulation with tiny pointer movements.
      if (distance > 22) {
        addImpulse(x, y, 1.5);
        lastPointerX = x;
        lastPointerY = y;
      }
    };

    const onPointerLeave = () => {
      lastPointerX = -1000;
      lastPointerY = -1000;
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);

    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", onPointerLeave);

    animationFrame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);

      waveImpulseRef.current = null;
    };
  }, []);

  // Metadata decode animation.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const elements = root.querySelectorAll<HTMLElement>(
      ".hero-decode"
    );

    const timeouts: number[] = [];
    const intervals: number[] = [];

    elements.forEach((element, elementIndex) => {
      const original = element.textContent ?? "";

      const timeout = window.setTimeout(() => {
        let iteration = 0;

        const interval = window.setInterval(() => {
          element.textContent = original
            .split("")
            .map((char, index) => {
              if (char === " " || index < iteration) return char;

              return SCRAMBLE_CHARS[
                Math.floor(Math.random() * SCRAMBLE_CHARS.length)
              ];
            })
            .join("");

          iteration += 0.65;

          if (iteration >= original.length) {
            element.textContent = original;
            window.clearInterval(interval);
          }
        }, 24);

        intervals.push(interval);
      }, elementIndex * 130);

      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(window.clearTimeout);
      intervals.forEach(window.clearInterval);
    };
  }, []);

  // Existing GSAP entrance and scroll animations.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      intro
        .from(".hero-hud", {
          opacity: 0,
          y: 18,
          duration: 0.8,
          stagger: 0.12,
        })
        .from(
          ".hero-name-letter",
          {
            y: 40,
            opacity: 0,
            scale: 1.06,
            duration: 0.8,
            stagger: 0.04,
          },
          "-=0.4"
        )
        .from(
          portraitRef.current,
          {
            y: 50,
            opacity: 0,
            scale: 0.96,
            duration: 1.3,
          },
          "-=0.7"
        )
        .from(
          ".hero-heading-line-inner",
          {
            yPercent: 110,
            duration: 1,
            stagger: 0.1,
          },
          "-=0.75"
        )
        .from(
          ".hero-bottom",
          {
            opacity: 0,
            y: 22,
            duration: 0.8,
            stagger: 0.1,
          },
          "-=0.65"
        );

      gsap.to(typeRef.current, {
        yPercent: -12,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(portraitRef.current, {
        y: -65,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(headingRef.current, {
        y: -25,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "55% top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(scrollRef.current, {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "20% top",
          scrub: 1,
        },
      });
    }, root);

    const moveX = gsap.quickTo(typeRef.current, "x", {
      duration: 0.8,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(typeRef.current, "y", {
      duration: 0.8,
      ease: "power3.out",
    });

    const spotlightX = gsap.quickTo(spotlightRef.current, "x", {
      duration: 0.55,
      ease: "power3.out",
    });

    const spotlightY = gsap.quickTo(spotlightRef.current, "y", {
      duration: 0.55,
      ease: "power3.out",
    });

    // Magnetic movement for the letters of BISWASH.
    const letters = Array.from(
      nameRef.current?.querySelectorAll<HTMLElement>(
        ".hero-name-letter"
      ) ?? []
    );

    const magneticLetters = letters.map((letter) => ({
      element: letter,
      x: gsap.quickTo(letter, "x", {
        duration: 0.35,
        ease: "power3.out",
      }),
      y: gsap.quickTo(letter, "y", {
        duration: 0.35,
        ease: "power3.out",
      }),
    }));

    const resetMagneticLetters = () => {
      magneticLetters.forEach((letter) => {
        letter.x(0);
        letter.y(0);
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      moveX((x / rect.width - 0.5) * -12);
      moveY((y / rect.height - 0.5) * -8);

      spotlightX(x);
      spotlightY(y);

      root.style.setProperty("--pointer-x", `${x}px`);
      root.style.setProperty("--pointer-y", `${y}px`);

      // Nearby letters subtly follow the pointer.
      magneticLetters.forEach((letter) => {
        const letterRect = letter.element.getBoundingClientRect();

        const centerX =
          letterRect.left - rect.left + letterRect.width / 2;
        const centerY =
          letterRect.top - rect.top + letterRect.height / 2;

        const dx = x - centerX;
        const dy = y - centerY;
        const distance = Math.hypot(dx, dy);
        const radius = 155;

        if (distance < radius && distance > 0) {
          const strength = (1 - distance / radius) * 13;

          letter.x((dx / distance) * strength);
          letter.y((dy / distance) * strength);
        } else {
          letter.x(0);
          letter.y(0);
        }
      });
    };

    const onPointerLeave = () => {
      resetMagneticLetters();
    };

    const onPointerDown = (event: PointerEvent) => {
      const layer = rippleLayerRef.current;
      if (!layer) return;

      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      // Add a stronger wave impulse on click.
      waveImpulseRef.current?.(x, y, 5);

      // Preserve the existing visible click ripple.
      const ripple = document.createElement("span");

      ripple.className =
        "pointer-events-none absolute rounded-full border border-[#E63946]/50";

      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.width = "12px";
      ripple.style.height = "12px";
      ripple.style.transform = "translate(-50%, -50%)";

      layer.appendChild(ripple);

      gsap.fromTo(
        ripple,
        {
          width: 12,
          height: 12,
          opacity: 0.8,
          borderWidth: 1.5,
        },
        {
          width: 260,
          height: 260,
          opacity: 0,
          borderWidth: 0.5,
          duration: 1.1,
          ease: "power2.out",
          onComplete: () => ripple.remove(),
        }
      );
    };

    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointerleave", onPointerLeave);

    return () => {
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointerleave", onPointerLeave);
      ctx.revert();
    };
  }, []);

  // Kinetic headline interaction.
  const animateHeadlineHover = (active: HTMLElement | null) => {
    const words =
      headingRef.current?.querySelectorAll<HTMLElement>(
        ".hero-kinetic-word"
      );

    if (!words) return;

    words.forEach((word) => {
      if (active) {
        gsap.to(word, {
          color:
            word === active
              ? "#FFB703"
              : "rgba(245,245,240,0.24)",
          duration: 0.25,
          ease: "power2.out",
          overwrite: true,
        });
      } else {
        gsap.to(word, {
          color: word.dataset.baseColor || "#F5F5F0",
          duration: 0.35,
          ease: "power2.out",
          overwrite: true,
        });
      }
    });
  };

  return (
    <section
      ref={rootRef}
      className="relative isolate h-svh w-full overflow-hidden bg-[#0B0B0D] text-[#F5F5F0]"
    >
      {/* Atmospheric crimson lighting */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-1/2 top-[43%] h-162.5 w-162.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(180,20,30,0.14)] blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_15%,#0B0B0D_85%)]" />
      </div>

      {/* Physics-based background waves */}
      <canvas
        ref={waveCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-70"
      />

      {/* Cursor-following liquid light */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute left-0 top-0 z-[1] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(230,57,70,0.13)_0%,rgba(230,57,70,0.045)_35%,transparent_72%)] blur-2xl"
      />

      {/* Fine technical grid */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.035] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-size-[90px_90px]" />

      {/* Film grain */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.035] [background-image:url('data:image/svg+xml,%3Csvg viewBox=%220 0 180 180%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%22.5%22/%3E%3C/svg%3E')]" />

      {/* Click ripple layer */}
      <div
        ref={rippleLayerRef}
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      />

      {/* Giant background wordmark */}
      <div
        ref={typeRef}
        className="hero-big-type pointer-events-none absolute inset-x-0 top-[19%] z-[2] flex justify-center"
      >
        <div
          ref={nameRef}
          className="flex select-none whitespace-nowrap text-[clamp(5rem,20vw,19rem)] font-black leading-none tracking-[-0.085em] text-[#F5F5F0]/16 transition-colors duration-500 hover:text-[#FFB703]/25"
        >
          {NAME.split("").map((letter, index) => (
            <span
              className="hero-name-letter pointer-events-auto inline-block transition-colors duration-300 hover:text-[#FFB703]"
              key={`${letter}-${index}`}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Stable portrait — intentionally untouched */}
      <div className="pointer-events-none absolute inset-0 z-[3]">
        <div className="absolute inset-x-0 bottom-0 top-[8%] bg-[radial-gradient(ellipse_at_50%_65%,rgba(230,57,70,0.12),transparent_58%)] blur-2xl" />
        <div className="absolute inset-0 drop-shadow-[0_0_24px_rgba(230,57,70,0.12)]">
          <div
            ref={portraitRef}
            className="hero-portrait absolute inset-0"
          >
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Top HUD */}
      <div className="absolute left-5 right-5 top-24 z-10 flex items-start justify-between sm:left-10 sm:right-10">
        <div className="hero-hud">
          <p className="hero-decode text-xs font-bold tracking-[0.22em] text-[#E63946] transition-colors duration-300 hover:text-[#F5F5F0]">
            PORTFOLIO / 2026
          </p>
          <p className="hero-decode mt-2 text-[10px] tracking-[0.18em] text-white/45">
            FULL-STACK DEVELOPER
          </p>
        </div>

        <div className="hero-hud text-right">
          <p className="hero-decode text-xs font-semibold tracking-[0.16em] text-[#F5F5F0]">
            KATHMANDU, NEPAL
          </p>
          <p className="hero-decode mt-2 text-[10px] tracking-[0.18em] text-white/45">
            27°43&apos;N 85°19&apos;E
          </p>
        </div>
      </div>

      {/* Bottom gradient scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[36%] bg-linear-to-t from-[#0B0B0D] via-[#0B0B0D]/80 to-transparent" />

      {/* Left intro */}
      <div className="hero-bottom absolute bottom-[29%] left-5 z-[5] max-w-[230px] sm:bottom-[25%] sm:left-10 sm:max-w-[280px]">
        <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#E63946] transition-colors duration-300 hover:text-white">
          THE PERSON BEHIND THE PIXELS
        </p>
        <p className="text-sm leading-relaxed text-white/65 sm:text-base">
          I&apos;m a full-stack developer who designs and builds digital
          experiences, turning ambitious ideas into something real.
        </p>
        <div className="mt-5">
          <ScrambleLink href="/projects">Explore work</ScrambleLink>
        </div>
      </div>

      {/* Right intro */}
      <div className="hero-bottom absolute bottom-[29%] right-5 z-[5] flex flex-col items-end gap-5 sm:bottom-[25%] sm:right-10">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          <span className="text-[9px] font-semibold tracking-[0.15em] text-white/70">
            AVAILABLE FOR PROJECTS
          </span>
        </div>
        <a
          href="https://github.com/biswash12-stac"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#F5F5F0] transition-colors duration-300 hover:text-[#E63946]"
        >
          View GitHub
          <span className="text-[#E63946] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </a>
      </div>

      {/* Main kinetic headline */}
      <div
        ref={headingRef}
        id="hero-heading"
        className="absolute bottom-[12%] left-0 right-0 z-6 flex justify-center px-3 text-center"
      >
        <h1 className="font-black uppercase leading-[0.88] tracking-[-0.065em]">
          <span className="block overflow-hidden">
            <span className="hero-heading-line-inner block text-[clamp(1.6rem,4.8vw,4.4rem)]">
              <span
                className="hero-kinetic-word mr-[0.22em] inline-block cursor-default text-[#F5F5F0] transition-colors duration-300"
                data-base-color="#F5F5F0"
                onPointerEnter={(event) =>
                  animateHeadlineHover(event.currentTarget)
                }
                onPointerLeave={() => animateHeadlineHover(null)}
              >
                Building
              </span>
              <span
                className="hero-kinetic-word inline-block cursor-default text-[#F5F5F0] transition-colors duration-300"
                data-base-color="#F5F5F0"
                onPointerEnter={(event) =>
                  animateHeadlineHover(event.currentTarget)
                }
                onPointerLeave={() => animateHeadlineHover(null)}
              >
                digital
              </span>
            </span>
          </span>

          <span className="mt-1 block overflow-hidden">
            <span className="hero-heading-line-inner block text-[clamp(1.6rem,4.8vw,4.4rem)]">
              <span
                className="hero-kinetic-word inline-block cursor-default text-[#E63946] transition-colors duration-300"
                data-base-color="#E63946"
                onPointerEnter={(event) =>
                  animateHeadlineHover(event.currentTarget)
                }
                onPointerLeave={() => animateHeadlineHover(null)}
              >
                experiences.
              </span>
            </span>
          </span>
        </h1>
      </div>

      {/* Footer HUD */}
      <div className="hero-bottom absolute bottom-3 left-5 right-5 z-[7] flex items-end justify-between sm:left-10 sm:right-10">
        <p className="text-[9px] tracking-[0.18em] text-white/35">
          © BISWASH MAINALI
        </p>

        <div ref={scrollRef} className="flex flex-col items-center gap-1">
          <span className="text-[9px] tracking-[0.2em] text-white/45">
            SCROLL TO EXPLORE ↓
          </span>
          <div className="h-5 w-px bg-linear-to-b from-[#E63946] to-transparent" />
        </div>

        <p className="text-[9px] tracking-[0.18em] text-white/35">
          FULL STACK DEVELOPER
        </p>
      </div>
    </section>
  );
}
