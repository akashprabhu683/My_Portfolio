"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function CurtainReveal() {
  const [phase, setPhase] = useState<
    "counting" | "splitting" | "morphing" | "repeat-fading" | "glitching" | "done"
  >("counting");
  const [progress, setProgress] = useState(0);
  const [morphStyle, setMorphStyle] = useState<{
    dx: number;
    dy: number;
    scale: number;
  }>({ dx: 0, dy: 0, scale: 1 });

  const nameRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finishReveal = () => {
      sessionStorage.setItem("ap_curtain_seen", "1");
      setPhase("done");
      window.dispatchEvent(new Event("ap-curtain-done"));
    };

    // Invalid routes use a short digital signal-corruption transition instead
    // of the portfolio's regular curtain loader.
    if (document.querySelector("[data-not-found-page]")) {
      if (prefersReducedMotion) {
        finishReveal();
        return;
      }

      // Defer the visual phase transition to the next task so the effect
      // does not synchronously schedule a React state update.
      const glitchStartTimer = setTimeout(() => setPhase("glitching"), 0);
      const glitchTimer = setTimeout(finishReveal, 1180);
      return () => {
        clearTimeout(glitchStartTimer);
        clearTimeout(glitchTimer);
      };
    }

    // Reduced-motion users should not receive the animated loader on either
    // first visits or reloads. Reveal immediately without moving the hero name.
    if (prefersReducedMotion) {
      finishReveal();
      return;
    }

    if (sessionStorage.getItem("ap_curtain_seen") === "1") {
      // Returning visits keep the hero name in its normal position. Run the
      // loader again, then split the curtain and fade only its overlay text.
      let rafId = 0;
      let doneTimer: ReturnType<typeof setTimeout>;
      const duration = 550;
      const start = performance.now();

      const tick = (now: number) => {
        const ratio = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - ratio) * (1 - ratio);
        setProgress(Math.round(eased * 100));

        if (ratio < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setProgress(100);
          setPhase("repeat-fading");
          doneTimer = setTimeout(finishReveal, 420);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => {
        cancelAnimationFrame(rafId);
        clearTimeout(doneTimer);
      };
    }

    let rafId = 0;
    let splitTimer: ReturnType<typeof setTimeout>;
    let morphTimer: ReturnType<typeof setTimeout>;
    let doneTimer: ReturnType<typeof setTimeout>;
    const duration = 550;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - ratio) * (1 - ratio);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        splitTimer = setTimeout(() => {
          setPhase("splitting");
          morphTimer = setTimeout(() => {
            const targetEl = document.getElementById("hero-name-target");
            const sourceEl = nameRef.current;
            if (targetEl && sourceEl) {
              const targetRect = targetEl.getBoundingClientRect();
              const sourceRect = sourceEl.getBoundingClientRect();
              const scale =
                sourceRect.width > 0
                  ? targetRect.width / sourceRect.width
                  : 0.5;
              const dx = targetRect.left - sourceRect.left;
              const dy = targetRect.top - sourceRect.top;
              setMorphStyle({ dx, dy, scale });
            }
            setPhase("morphing");
            doneTimer = setTimeout(finishReveal, 420);
          }, 480);
        }, 50);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(splitTimer);
      clearTimeout(morphTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (phase === "done") return null;

  if (phase === "glitching") {
    return (
      <div className="not-found-glitch-screen" aria-hidden="true">
        <div className="not-found-glitch-grid" />
        <div className="not-found-glitch-scanlines" />
        <div className="not-found-glitch-band not-found-glitch-band-one" />
        <div className="not-found-glitch-band not-found-glitch-band-two" />
        <div className="not-found-glitch-content">
          <span className="not-found-glitch-label">SYSTEM INTERRUPT / ROUTE ERROR</span>
          <strong className="not-found-glitch-code" data-text="404">404</strong>
          <span className="not-found-glitch-status">RECONSTRUCTING PAGE...</span>
        </div>
        <div className="not-found-glitch-pixels" />
      </div>
    );
  }

  const isSplittingOrLater =
    phase === "splitting" || phase === "morphing" || phase === "repeat-fading";
  const isMorphing = phase === "morphing";

  return (
    <div
      aria-hidden="true"
      className={`curtain-loader fixed inset-0 z-[9999] overflow-hidden select-none ${
        isSplittingOrLater ? "pointer-events-none" : ""
      }`}
    >
      {/* Left 75-deg diagonal curtain background */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: isSplittingOrLater ? "translateX(-105%)" : "translateX(0%)",
          transition: prefersReducedMotion
            ? "none"
            : "transform 480ms cubic-bezier(0.7, 0, 0.84, 0)",
        }}
      >
        <div
          className="absolute inset-0 bg-accent/70"
          style={{
            clipPath:
              "polygon(0 0, calc(57% + 2px) 0, calc(43% + 2px) 100%, 0 100%)",
          }}
        />
        <div
          className="absolute inset-0 bg-background"
          style={{
            clipPath: "polygon(0 0, 57% 0, 43% 100%, 0 100%)",
          }}
        />
      </div>

      {/* Right 75-deg diagonal curtain background */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: isSplittingOrLater ? "translateX(105%)" : "translateX(0%)",
          transition: prefersReducedMotion
            ? "none"
            : "transform 480ms cubic-bezier(0.7, 0, 0.84, 0)",
        }}
      >
        <div
          className="absolute inset-0 bg-accent/70"
          style={{
            clipPath:
              "polygon(calc(57% - 2px) 0, 100% 0, 100% 100%, calc(43% - 2px) 100%)",
          }}
        />
        <div
          className="absolute inset-0 bg-background"
          style={{
            clipPath: "polygon(57% 0, 100% 0, 100% 100%, 43% 100%)",
          }}
        />
      </div>

      {/* Base White Stationary Text Layer (full viewport) */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center px-4 sm:px-8 text-center">
        <div
          className="flex items-center gap-2.5 font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.35em] font-semibold text-white/90 mb-3 sm:mb-4"
          style={{
            opacity: isMorphing || phase === "repeat-fading" ? 0 : 1,
            transition: prefersReducedMotion ? "none" : "opacity 320ms ease-out",
          }}
        >
          <span className="w-2 h-2 rounded-full bg-white" />
          <span>Freelance Web Developer</span>
        </div>

        <div
          ref={nameRef}
          className="inline-block font-black tracking-tighter uppercase whitespace-nowrap leading-none mb-6 sm:mb-8 will-change-transform"
          style={{
            fontSize: "clamp(1.75rem, 8.2vw, 7.5rem)",
            opacity: phase === "repeat-fading" ? 0 : 1,
            transition: prefersReducedMotion
              ? "none"
              : "opacity 320ms ease-out, transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            transformOrigin: "top left",
            transform: isMorphing
              ? `translate3d(${morphStyle.dx}px, ${morphStyle.dy}px, 0) scale(${morphStyle.scale})`
              : "translate3d(0, 0, 0) scale(1)",
          }}
        >
          <span className={!isSplittingOrLater ? "text-white" : "text-foreground"}>
            AKASH PRABHU P
          </span>
        </div>

        <div
          className="flex flex-col items-center"
          style={{
            opacity: isMorphing || phase === "repeat-fading" ? 0 : 1,
            transition: prefersReducedMotion ? "none" : "opacity 320ms ease-out",
          }}
        >
          <div className="w-56 sm:w-80 md:w-96 h-1 bg-white/15 overflow-hidden mb-3 sm:mb-4">
            <div className="h-full bg-white" style={{ width: `${progress}%` }} />
          </div>

          <span className="font-mono text-xl sm:text-2xl md:text-3xl tracking-widest font-bold tabular-nums text-white">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>

      {/* Blue Overlay Text Layer clipped to the EXACT SAME full-viewport 75-deg line */}
      <div
        className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center px-4 sm:px-8 text-center"
        style={{
          clipPath: "polygon(57% 0, 100% 0, 100% 100%, 43% 100%)",
          opacity: isSplittingOrLater ? 0 : 1,
          transition: prefersReducedMotion ? "none" : "opacity 300ms ease-out",
        }}
      >
        <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.35em] font-semibold text-accent mb-3 sm:mb-4">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span>Freelance Web Developer</span>
        </div>

        <div
          className="font-black tracking-tighter uppercase whitespace-nowrap leading-none mb-6 sm:mb-8 text-accent"
          style={{ fontSize: "clamp(1.75rem, 8.2vw, 7.5rem)" }}
        >
          AKASH PRABHU P
        </div>

        <div className="flex flex-col items-center">
          <div className="w-56 sm:w-80 md:w-96 h-1 bg-white/15 overflow-hidden mb-3 sm:mb-4">
            <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
          </div>

          <span className="font-mono text-xl sm:text-2xl md:text-3xl tracking-widest font-bold tabular-nums text-accent">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
}
