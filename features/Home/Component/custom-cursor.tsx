
// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// const INTERACTIVE_SELECTOR =
//   'a, button, input, textarea, select, [role="button"], [data-cursor="expand"], [data-cursor="button"]';

// export default function CursorGlass() {
//   const dotRef = useRef<HTMLDivElement>(null);
//   const blobRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const dot = dotRef.current;
//     const blob = blobRef.current;

//     if (!dot || !blob) return;

//     const finePointer = window.matchMedia(
//       "(hover: hover) and (pointer: fine)"
//     );

//     if (!finePointer.matches) return;

//     const reducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     let targetX = window.innerWidth / 2;
//     let targetY = window.innerHeight / 2;

//     let x = targetX;
//     let y = targetY;

//     let velocityX = 0;
//     let velocityY = 0;

//     let activeElement: Element | null = null;
//     let cursorVisible = false;

//     const setDotX = gsap.quickSetter(dot, "x", "px");
//     const setDotY = gsap.quickSetter(dot, "y", "px");

//     const setBlobX = gsap.quickSetter(blob, "x", "px");
//     const setBlobY = gsap.quickSetter(blob, "y", "px");
//     const setRotation = gsap.quickSetter(blob, "rotation", "deg");
//     const setScaleX = gsap.quickSetter(blob, "scaleX");
//     const setScaleY = gsap.quickSetter(blob, "scaleY");

//     const showCursor = () => {
//       if (cursorVisible) return;
//       cursorVisible = true;
//       blob.classList.add("cursor-visible");
//       dot.classList.add("cursor-visible");
//     };

//     const hideCursor = () => {
//       cursorVisible = false;
//       blob.classList.remove("cursor-visible");
//       dot.classList.remove("cursor-visible");
//     };

//     const handleMouseMove = (event: MouseEvent) => {
//       targetX = event.clientX;
//       targetY = event.clientY;

//       showCursor();

//       // The small dot follows the pointer immediately.
//       setDotX(targetX);
//       setDotY(targetY);
//     };

//     const handlePointerOver = (event: PointerEvent) => {
//       const target = event.target;

//       if (!(target instanceof Element)) return;

//       const interactive = target.closest(INTERACTIVE_SELECTOR);

//       if (interactive === activeElement) return;

//       activeElement = interactive;

//       blob.classList.toggle(
//         "cursor-expanded",
//         !!interactive && interactive.getAttribute("data-cursor") !== "button"
//       );

//       blob.classList.toggle(
//         "cursor-button",
//         interactive?.getAttribute("data-cursor") === "button"
//       );

//       dot.classList.toggle("cursor-dot-hidden", !!interactive);
//     };

//     const handlePointerOut = (event: PointerEvent) => {
//       const nextTarget = event.relatedTarget;

//       const nextInteractive =
//         nextTarget instanceof Element
//           ? nextTarget.closest(INTERACTIVE_SELECTOR)
//           : null;

//       if (nextInteractive === activeElement) return;

//       activeElement = nextInteractive;

//       blob.classList.toggle(
//         "cursor-expanded",
//         !!nextInteractive &&
//           nextInteractive.getAttribute("data-cursor") !== "button"
//       );

//       blob.classList.toggle(
//         "cursor-button",
//         nextInteractive?.getAttribute("data-cursor") === "button"
//       );

//       dot.classList.toggle("cursor-dot-hidden", !!nextInteractive);
//     };

//     const handleMouseDown = () => {
//       blob.classList.add("cursor-pressed");
//     };

//     const handleMouseUp = () => {
//       blob.classList.remove("cursor-pressed");
//     };

//     const handleWindowLeave = (event: MouseEvent) => {
//       if (!event.relatedTarget) {
//         hideCursor();
//       }
//     };

//     const handleWindowEnter = () => {
//       if (document.hasFocus()) showCursor();
//     };

//     const tick = () => {
//       const isButton =
//         activeElement?.getAttribute("data-cursor") === "button";

//       let desiredX = targetX;
//       let desiredY = targetY;

//       // Special morph: fit the blob around a selected CTA.
//       if (isButton && activeElement) {
//         const bounds = activeElement.getBoundingClientRect();

//         desiredX = bounds.left + bounds.width / 2;
//         desiredY = bounds.top + bounds.height / 2;
//       }

//       const dx = desiredX - x;
//       const dy = desiredY - y;

//       if (reducedMotion) {
//         x = desiredX;
//         y = desiredY;
//         velocityX = 0;
//         velocityY = 0;
//       } else {
//         // Spring physics.
//         const stiffness = 0.18;
//         const damping = 0.72;

//         velocityX = (velocityX + dx * stiffness) * damping;
//         velocityY = (velocityY + dy * stiffness) * damping;

//         x += velocityX;
//         y += velocityY;
//       }

//       const speed = Math.hypot(velocityX, velocityY);
//       const angle =
//         Math.atan2(velocityY, velocityX) * (180 / Math.PI);

//       const stretch = reducedMotion
//         ? 0
//         : Math.min(speed * 0.012, 0.4);

//       const baseScale = activeElement && !isButton ? 80 / 44 : 1;

//       const button = isButton ? activeElement : null;
//       const buttonBounds = button?.getBoundingClientRect();

//       const buttonScaleX = buttonBounds
//         ? buttonBounds.width / 44
//         : 1;

//       const buttonScaleY = buttonBounds
//         ? buttonBounds.height / 44
//         : 1;

//       const scaleX = isButton
//         ? buttonScaleX
//         : baseScale * (1 + stretch);

//       const scaleY = isButton
//         ? buttonScaleY
//         : baseScale * (1 - stretch * 0.45);

//       setBlobX(x);
//       setBlobY(y);
//       setRotation(isButton ? 0 : angle);
//       setScaleX(scaleX);
//       setScaleY(scaleY);

//       blob.style.setProperty(
//         "--glass-speed",
//         String(Math.min(speed / 25, 1))
//       );
//     };

//     // Initial position.
//     gsap.set([dot, blob], {
//       x: targetX,
//       y: targetY,
//       xPercent: -50,
//       yPercent: -50,
//     });

//     document.body.classList.add("cursor-glass-enabled");

//     gsap.ticker.add(tick);

//     window.addEventListener("mousemove", handleMouseMove);
//     window.addEventListener("mouseout", handleWindowLeave);
//     window.addEventListener("mouseover", handleWindowEnter);

//     document.addEventListener("pointerover", handlePointerOver);
//     document.addEventListener("pointerout", handlePointerOut);

//     window.addEventListener("mousedown", handleMouseDown);
//     window.addEventListener("mouseup", handleMouseUp);
//     window.addEventListener("blur", hideCursor);

//     return () => {
//       document.body.classList.remove("cursor-glass-enabled");

//       gsap.ticker.remove(tick);

//       window.removeEventListener("mousemove", handleMouseMove);
//       window.removeEventListener("mouseout", handleWindowLeave);
//       window.removeEventListener("mouseover", handleWindowEnter);

//       document.removeEventListener("pointerover", handlePointerOver);
//       document.removeEventListener("pointerout", handlePointerOut);

//       window.removeEventListener("mousedown", handleMouseDown);
//       window.removeEventListener("mouseup", handleMouseUp);
//       window.removeEventListener("blur", hideCursor);

//       gsap.killTweensOf([dot, blob]);
//     };
//   }, []);

//   return (
//     <>
//       {/* SVG refraction filter: Chromium-first enhancement */}
//       <svg
//         aria-hidden="true"
//         className="pointer-events-none fixed h-0 w-0"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <defs>
//           <filter
//             id="glass-distortion"
//             x="-30%"
//             y="-30%"
//             width="160%"
//             height="160%"
//             colorInterpolationFilters="sRGB"
//           >
//             <feTurbulence
//               type="fractalNoise"
//               baseFrequency="0.035"
//               numOctaves="2"
//               seed="8"
//               result="noise"
//             />
//             <feDisplacementMap
//               in="SourceGraphic"
//               in2="noise"
//               scale="12"
//               xChannelSelector="R"
//               yChannelSelector="G"
//             />
//           </filter>
//         </defs>
//       </svg>

//       {/* Precise pointer dot */}
//       <div ref={dotRef} className="cursor-glass-dot" aria-hidden="true" />

//       {/* Trailing liquid glass bubble */}
//       <div
//         ref={blobRef}
//         className="cursor-glass-blob"
//         aria-hidden="true"
//       >
//         <div className="cursor-glass-surface">
//           <div className="cursor-glass-reflection" />
//           <div className="cursor-glass-highlight" />
//           <div className="cursor-glass-caustic" />
//           <div className="cursor-glass-rim" />
//         </div>
//       </div>
//     </>
//   );
// }
