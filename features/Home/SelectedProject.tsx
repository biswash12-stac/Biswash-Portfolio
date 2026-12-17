"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ProjectDoc } from "@/features/project/projectModel";

gsap.registerPlugin(ScrollTrigger);

interface FeaturedProject extends ProjectDoc {
  year?: number;
  role?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  accent?: string;
  accentSoft?: string;
}

const PREVIEW_MODE = true;

const demoProjects: FeaturedProject[] = [
  {
    title: "HamalBazar",
    slug: "hamalbazar",
    category: "E-Commerce",
    description:
      "Nepalese grocery storefront with accounts and full-stack ordering.",
    status: "ongoing",
    year: 2026,
    role: "FULL-STACK",
    technologies: ["Next.js", "TypeScript", "MongoDB"],
    githubUrl: "https://github.com/biswash12-stac/malta-project",
    liveUrl: "https://hamalbazar.com",
    accent: "#FFB84D",
    accentSoft: "rgba(255, 184, 77, 0.2)",
  },
  {
    title: "Digital Experiences",
    slug: "digital-experiences",
    category: "Web",
    description:
      "Scroll-driven motion studies and interactive frontend experiments.",
    status: "completed",
    year: 2026,
    role: "FRONT-END",
    technologies: ["React", "GSAP", "Three.js"],
    githubUrl: "",
    liveUrl: "",
    accent: "#FF665B",
    accentSoft: "rgba(255, 102, 91, 0.2)",
  },
  {
    title: "Creative Studio",
    slug: "creative-studio",
    category: "Creative",
    description:
      "Editorial art direction and expressive typography studio concept.",
    status: "completed",
    year: 2025,
    role: "DEVELOPMENT",
    technologies: ["Next.js", "Tailwind", "GSAP"],
    githubUrl: "",
    liveUrl: "",
    accent: "#E5A1FF",
    accentSoft: "rgba(229, 161, 255, 0.2)",
  },
  {
    title: "Portfolio Experience",
    slug: "portfolio-experience",
    category: "Personal",
    description:
      "Personal portfolio blending motion choreography and interactive UI.",
    status: "ongoing",
    year: 2026,
    role: "PERSONAL",
    technologies: ["Next.js", "Three.js", "GSAP"],
    githubUrl: "",
    liveUrl: "",
    accent: "#FFCA63",
    accentSoft: "rgba(255, 202, 99, 0.2)",
  },
];

const fallbackAccents = [
  { accent: "#FFB84D", soft: "rgba(255,184,77,0.2)" },
  { accent: "#FF665B", soft: "rgba(255,102,91,0.2)" },
  { accent: "#E5A1FF", soft: "rgba(229,161,255,0.2)" },
  { accent: "#FFCA63", soft: "rgba(255,202,99,0.2)" },
];

function ProjectStatus({ ongoing }: { ongoing: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 backdrop-blur-md">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          ongoing ? "animate-pulse bg-[#FFB703]" : "bg-white/50"
        }`}
      />
      <span className="font-mono text-[7.5px] font-semibold tracking-[0.12em] text-white/85">
        {ongoing ? "ONGOING" : "DONE"}
      </span>
    </span>
  );
}

/* -------------------------------------------------------
   COMPACT SQUARE PREVIEWS
------------------------------------------------------- */

function HamalPreview() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[#F5F0E7] p-2.5 text-[#24221E]">
      <div className="flex items-center justify-between border-b border-black/10 pb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-[#A52C24] text-[8px] font-black text-white">
            H
          </span>
          <span className="text-[9px] font-black tracking-tight">
            Hamal<span className="text-[#A52C24]">Bazar</span>
          </span>
        </div>
        <span className="rounded-full bg-[#A52C24] px-1.5 py-0.5 text-[5.5px] font-bold text-white">
          SHOP
        </span>
      </div>

      <div className="my-auto flex items-center justify-between gap-2">
        <div>
          <p className="text-[5.5px] font-bold uppercase tracking-[0.14em] text-[#A52C24]">
            DAILY ESSENTIALS
          </p>
          <p className="mt-0.5 text-[13px] font-black leading-[1.05] tracking-tight">
            Fresh picks
            <br />
            for you.
          </p>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E9D6B8] text-2xl">
          🥑
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {[
          { emoji: "🍎", name: "Fruits", bg: "#F3D9C7" },
          { emoji: "🥛", name: "Dairy", bg: "#E1E7D8" },
          { emoji: "🥬", name: "Veggies", bg: "#DDE7CF" },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-md py-1 text-center"
            style={{ backgroundColor: item.bg }}
          >
            <div className="text-sm leading-none">{item.emoji}</div>
            <p className="mt-0.5 text-[6px] font-bold">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DigitalPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[#171316] p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[7px] tracking-[0.18em] text-white/45">
          MOTION / 01
        </span>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
      </div>

      <div className="relative my-auto flex h-24 items-center justify-center">
        <div
          className="absolute h-20 w-20 rounded-full border"
          style={{ borderColor: `${accent}65` }}
        />
        <div
          className="absolute h-14 w-14 rotate-45 border"
          style={{ borderColor: `${accent}95` }}
        />
        <span className="relative text-2xl font-black tracking-[-0.07em] text-white">
          MOVE<span style={{ color: accent }}>.</span>
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-1.5 font-mono text-[7px] text-white/50">
        <span>SCROLL · INTERACT</span>
        <span>↗</span>
      </div>
    </div>
  );
}

function StudioPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[#E8E0D4] p-3 text-[#211C1B]">
      <div className="flex items-center justify-between border-b border-black/15 pb-1.5 font-mono text-[7px] tracking-[0.18em]">
        <span>STUDIO / 2025</span>
        <span>✳</span>
      </div>

      <p className="my-auto text-[27px] font-black leading-[0.86] tracking-[-0.09em]">
        MAKE
        <br />
        <span style={{ color: accent }}>SOMETHING</span>
        <br />
        MATTER.
      </p>

      <div className="flex items-center justify-between font-mono text-[7px] tracking-[0.14em]">
        <span>ART &amp; TYPE</span>
        <span className="h-3 w-3 rounded-full" style={{ background: accent }} />
      </div>
    </div>
  );
}

function PortfolioPreview({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[#121113] p-3">
      <div className="flex items-center justify-between font-mono text-[7px] tracking-[0.18em] text-white/45">
        <span>PORTFOLIO</span>
        <span>MENU +</span>
      </div>

      <p className="my-auto text-[26px] font-black leading-[0.88] tracking-[-0.08em] text-white">
        BUILDING
        <br />
        WHAT&apos;S
        <br />
        <span style={{ color: accent }}>NEXT.</span>
      </p>

      <div className="flex items-center justify-between border-t border-white/15 pt-1.5 font-mono text-[7px] text-white/45">
        <span>CODE × MOTION</span>
        <span>↗</span>
      </div>
    </div>
  );
}

function ProjectVisual({
  project,
  number,
  accent,
}: {
  project: FeaturedProject;
  number: string;
  accent: string;
}) {
  if (project.coverImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.coverImage}
        alt={`${project.title} project preview`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  switch (project.slug) {
    case "hamalbazar":
      return <HamalPreview />;
    case "digital-experiences":
      return <DigitalPreview accent={accent} />;
    case "creative-studio":
      return <StudioPreview accent={accent} />;
    case "portfolio-experience":
      return <PortfolioPreview accent={accent} />;
    default:
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#171316]">
          <span
            className="text-5xl font-black tracking-[-0.08em]"
            style={{ color: accent }}
          >
            {number}
          </span>
        </div>
      );
  }
}

/* -------------------------------------------------------
   SQUARISH PROJECT CARD WITH GSAP TILT & MOTION
------------------------------------------------------- */

function ProjectCard({
  project,
  index,
  selected,
  onSelect,
}: {
  project: FeaturedProject;
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const visualInnerRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLSpanElement | null>(null);

  const number = String(index + 1).padStart(2, "0");
  const accent =
    project.accent ?? fallbackAccents[index % fallbackAccents.length].accent;
  const accentSoft =
    project.accentSoft ??
    fallbackAccents[index % fallbackAccents.length].soft;

  const cardStyle = {
    "--project-accent": accent,
    "--project-glow": accentSoft,
  } as CSSProperties;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    gsap.to(card, {
      rotateY: (x - 0.5) * 11,
      rotateX: (0.5 - y) * 9,
      duration: 0.25,
      ease: "power2.out",
      transformPerspective: 1000,
      overwrite: "auto",
    });

    if (visualInnerRef.current) {
      gsap.to(visualInnerRef.current, {
        x: (x - 0.5) * -8,
        y: (y - 0.5) * -6,
        scale: 1.03,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    glow.style.setProperty("--glow-x", `${x * 100}%`);
    glow.style.setProperty("--glow-y", `${y * 100}%`);
    gsap.to(glow, {
      opacity: selected ? 0.75 : 0.45,
      duration: 0.2,
      overwrite: "auto",
    });
  };

  const handleMouseEnter = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      y: selected ? -10 : -5,
      duration: 0.3,
      ease: "power3.out",
      overwrite: "auto",
    });

    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 3,
        y: -3,
        rotation: 12,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    const tags = card.querySelectorAll(".project-tech-tag");
    if (tags.length) {
      gsap.fromTo(
        tags,
        { y: 0 },
        {
          y: -2.5,
          duration: 0.18,
          stagger: 0.04,
          yoyo: true,
          repeat: 1,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      y: selected ? -8 : 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.7)",
      overwrite: "auto",
    });

    if (visualInnerRef.current) {
      gsap.to(visualInnerRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    gsap.to(glow, {
      opacity: selected ? 0.25 : 0,
      duration: 0.3,
      overwrite: "auto",
    });
  };

  return (
    <article
      ref={cardRef}
      data-project-card={project.slug}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={cardStyle}
      className={`project-card group relative flex aspect-[4/4.2] w-[270px] shrink-0 flex-col justify-between overflow-hidden rounded-[20px] border bg-[#121113] [transform-style:preserve-3d] transition-[border-color,background-color] duration-300 sm:w-[290px] ${
        selected
          ? "border-white/45 bg-[#1A1516]"
          : "border-white/[0.11] hover:border-white/30"
      }`}
    >
      {/* Top accent bar */}
      <div
        className="absolute left-0 top-0 z-30 h-[2px] transition-all duration-500"
        style={{
          width: selected ? "100%" : "28%",
          backgroundColor: accent,
        }}
      />

      {/* Pointer glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0"
        style={{
          background:
            "radial-gradient(280px circle at var(--glow-x, 50%) var(--glow-y, 50%), var(--project-glow), transparent 70%)",
        }}
      />

      {/* Top row: Index + Status */}
      <div className="relative z-10 flex items-center justify-between px-3.5 pt-3.5">
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[10px] font-bold"
            style={{ color: accent }}
          >
            {number}
          </span>
          <span className="font-mono text-[8px] text-white/35">
            {project.year ?? 2026}
          </span>
        </div>
        <ProjectStatus ongoing={project.status === "ongoing"} />
      </div>

      {/* Compact Square Preview */}
      <div className="relative mx-3.5 mt-2.5 h-32 overflow-hidden rounded-xl border border-white/10 bg-[#1C181A] [transform:translateZ(14px)]">
        <div ref={visualInnerRef} className="relative h-full w-full">
          <ProjectVisual
            project={project}
            number={number}
            accent={accent}
          />
        </div>
      </div>

      {/* Tight Bottom Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between px-3.5 pb-3.5 pt-3 transform-[translateZ(10px)]">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[19px] font-bold leading-tight tracking-[-0.04em] text-white">
              {project.title}
              <span style={{ color: accent }}>.</span>
            </h3>
            <span
              ref={arrowRef}
              className="font-mono text-xs text-white/55"
              aria-hidden="true"
            >
              ↗
            </span>
          </div>

          <p className="mt-1 line-clamp-2 text-[11px] leading-[1.5] text-white/60">
            {project.description}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
          <div className="flex flex-wrap gap-1">
            {(project.technologies ?? []).slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="project-tech-tag rounded border border-white/10 bg-white/[0.035] px-1.5 py-0.5 font-mono text-[7.5px] text-white/65"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live site`}
                className="rounded-md px-2 py-1 font-mono text-[7.5px] font-bold text-[#141113] transition hover:brightness-110"
                style={{ backgroundColor: accent }}
              >
                LIVE ↗
              </a>
            )}
            <button
              type="button"
              aria-pressed={selected}
              onClick={onSelect}
              className={`rounded-md border px-2 py-1 font-mono text-[7.5px] font-bold transition ${
                selected
                  ? "border-white/50 bg-white/15 text-white"
                  : "border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white"
              }`}
            >
              {selected ? "ACTIVE" : "SELECT"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------
   MAIN SECTION
------------------------------------------------------- */

export default function SelectedProjects({
  projects,
}: {
  projects: ProjectDoc[];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const readoutRef = useRef<HTMLDivElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const displayProjects: FeaturedProject[] =
    projects.length > 0
      ? (projects as FeaturedProject[])
      : PREVIEW_MODE
        ? demoProjects
        : [];

  const selectedProjectData = displayProjects.find(
    (project) => project.slug === selectedProject
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const headingWords = gsap.utils.toArray<HTMLElement>(
        ".projects-heading-word",
        section
      );
      if (headingWords.length) {
        gsap.fromTo(
          headingWords,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>(".project-card", section);
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section.querySelector(".project-deck"),
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [displayProjects.length]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      "[data-project-card]",
      section
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      cards.forEach((card) => {
        const isSelected = card.dataset.projectCard === selectedProject;
        card.style.opacity = isSelected || !selectedProject ? "1" : "0.65";
      });
      return;
    }

    cards.forEach((card, index) => {
      const isSelected = card.dataset.projectCard === selectedProject;
      gsap.to(card, {
        scale: selectedProject ? (isSelected ? 1.03 : 0.97) : 1,
        y: selectedProject ? (isSelected ? -8 : 3) : 0,
        opacity: selectedProject ? (isSelected ? 1 : 0.58) : 1,
        duration: 0.4,
        delay: index * 0.02,
        ease: "power3.out",
        overwrite: "auto",
      });
    });

    if (readoutRef.current) {
      gsap.fromTo(
        readoutRef.current,
        { y: 6, opacity: 0.5 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }
  }, [selectedProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative isolate overflow-hidden bg-[#0B0B0D] px-6 py-20 text-white md:px-12 md:py-24 lg:px-20"
    >
      {/* Heading */}
      <div className="relative z-10 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FFB703]">
            <span className="h-px w-8 bg-[#FFB703]" />
            A selection of my work
          </p>

          <h2 className="flex flex-wrap text-5xl font-black tracking-[-0.06em] md:text-7xl">
            <span className="overflow-hidden pb-1">
              <span className="projects-heading-word inline-block">Selected</span>
            </span>
            <span className="ml-3 overflow-hidden pb-1">
              <span className="projects-heading-word inline-block">projects</span>
            </span>
            <span className="projects-heading-word text-[#FFB703]">.</span>
          </h2>
        </div>

        <span className="font-mono text-[10px] tracking-wider text-white/35">
          2025 — 2026
        </span>
      </div>

      {displayProjects.length === 0 ? (
        <div className="relative z-10 rounded-2xl border border-dashed border-white/15 px-7 py-10">
          <p className="text-lg font-semibold text-white">
            Nothing featured just yet.
          </p>
        </div>
      ) : (
        <>
          {/* Compact Horizontal Deck */}
          <div className="project-deck relative z-10 -mx-2 flex items-stretch gap-4 overflow-x-auto overflow-y-hidden px-2 pb-6 pt-5 [perspective:1200px] [scrollbar-color:#75402C_transparent] [scrollbar-width:thin]">
            {displayProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                selected={selectedProject === project.slug}
                onSelect={() =>
                  setSelectedProject((current) =>
                    current === project.slug ? null : project.slug
                  )
                }
              />
            ))}
          </div>

          {/* Readout Strip */}
          <div
            ref={readoutRef}
            className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-3 border-y border-white/10 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: selectedProjectData?.accent ?? "#FFB703",
                }}
              />
              <p className="font-mono text-[9px] tracking-[0.13em] text-white/65">
                {selectedProjectData
                  ? `SELECTED / ${selectedProjectData.title.toUpperCase()}`
                  : "CHOOSE A PROJECT TO EXPLORE"}
              </p>
            </div>

            <a
              href="/projects"
              className="font-mono text-[9px] font-semibold tracking-[0.16em] text-white/65 transition hover:text-[#FFB703]"
            >
              VIEW ALL ({displayProjects.length}) ↗
            </a>
          </div>
        </>
      )}
    </section>
  );
}