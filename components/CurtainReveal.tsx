"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";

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

function getRouteDisplay(route: string): {
  eyebrow: string;
  title: string;
  isHeroName: boolean;
} {
  switch (route) {
    case "/about":
      return { eyebrow: "Portfolio", title: "About Me", isHeroName: false };
    case "/projects":
      return { eyebrow: "Portfolio", title: "Projects", isHeroName: false };
    case "/achievements":
      return { eyebrow: "Portfolio", title: "Achievements", isHeroName: false };
    case "/":
    default:
      return {
        eyebrow: "Freelance Web Developer",
        title: "AKASH PRABHU P",
        isHeroName: true,
      };
  }
}

type CurtainPhase =
  | "closing"
  | "counting"
  | "splitting"
  | "morphing"
  | "glitching"
  | "done";

export function CurtainReveal() {
  const pathname = usePathname();
  const router = useRouter();

  const [phase, setPhase] = useState<CurtainPhase>("counting");
  const [curtainClosed, setCurtainClosed] = useState(true);
  const [instantCurtain, setInstantCurtain] = useState(true);
  const [textVisible, setTextVisible] = useState(true);
  const [targetRoute, setTargetRoute] = useState(pathname);
  const [progress, setProgress] = useState(0);
  const [morphStyle, setMorphStyle] = useState<{
    dx: number;
    dy: number;
    scale: number;
  }>({ dx: 0, dy: 0, scale: 1 });

  const nameRef = useRef<HTMLDivElement>(null);
  const initialCompletedRef = useRef(false);
  const prevPathnameRef = useRef(pathname);
  const isTransitioningRef = useRef(false);
  const pendingDestRef = useRef<string | null>(null);
  const countDoneRef = useRef(false);
  const timersRef = useRef<{
    raf: number;
    t1?: ReturnType<typeof setTimeout>;
    t2?: ReturnType<typeof setTimeout>;
    t3?: ReturnType<typeof setTimeout>;
    safety?: ReturnType<typeof setTimeout>;
  }>({ raf: 0 });

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const clearAllTimers = useCallback(() => {
    if (timersRef.current.raf) cancelAnimationFrame(timersRef.current.raf);
    if (timersRef.current.t1) clearTimeout(timersRef.current.t1);
    if (timersRef.current.t2) clearTimeout(timersRef.current.t2);
    if (timersRef.current.t3) clearTimeout(timersRef.current.t3);
    if (timersRef.current.safety) clearTimeout(timersRef.current.safety);
    timersRef.current = { raf: 0 };
  }, []);

  const finishReveal = useCallback(() => {
    clearAllTimers();
    initialCompletedRef.current = true;
    sessionStorage.setItem("ap_curtain_seen", "1");
    isTransitioningRef.current = false;
    pendingDestRef.current = null;
    countDoneRef.current = false;
    (window as Window & { __apCurtainActive?: boolean }).__apCurtainActive = false;
    setPhase("done");
    window.dispatchEvent(new Event("ap-curtain-done"));
  }, [clearAllTimers]);

  const startOpenAndMorph = useCallback(
    (destRoute: string) => {
      clearAllTimers();
      setInstantCurtain(false);
      setPhase("splitting");
      setCurtainClosed(false);

      // Measure destination target and simultaneously scale + translate
      timersRef.current.t1 = setTimeout(() => {
        const isHome = destRoute === "/";
        const targetEl = document.getElementById(
          isHome ? "hero-name-target" : "page-title-target"
        );
        const sourceEl = nameRef.current;

        if (targetEl && sourceEl) {
          const targetRect = targetEl.getBoundingClientRect();
          const sourceRect = sourceEl.getBoundingClientRect();
          const targetFontSize = parseFloat(getComputedStyle(targetEl).fontSize);
          const sourceFontSize = parseFloat(getComputedStyle(sourceEl).fontSize);
          const scale = isHome
            ? sourceFontSize > 0 && targetFontSize > 0
              ? targetFontSize / sourceFontSize
              : sourceRect.width > 0
              ? targetRect.width / sourceRect.width
              : 0.5
            : sourceRect.height > 0
            ? targetRect.height / sourceRect.height
            : 0.45;
          const dx = targetRect.left - sourceRect.left;
          const dy = targetRect.top - sourceRect.top;
          setMorphStyle({ dx, dy, scale });
        }

        setPhase("morphing");
        timersRef.current.t2 = setTimeout(finishReveal, 450);
      }, 220);
    },
    [clearAllTimers, finishReveal]
  );

  // Clean up all timers only when CurtainReveal unmounts
  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  // Initial mount & browser back/forward (popstate) handler
  useEffect(() => {
    if (typeof window === "undefined") return;

    const needsInitialRun = !initialCompletedRef.current;

    // Case 1: Transition was initiated by our click interceptor -> waiting for destination pathname
    if (pendingDestRef.current && pathname === pendingDestRef.current) {
      prevPathnameRef.current = pathname;
      if (countDoneRef.current) {
        const openTimer = setTimeout(() => startOpenAndMorph(pathname), 0);
        return () => clearTimeout(openTimer);
      }
      return;
    }

    const pathnameChangedExternally = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!needsInitialRun && !pathnameChangedExternally) {
      return;
    }

    if (document.querySelector("[data-not-found-page]")) {
      if (prefersReducedMotion) {
        const t = setTimeout(finishReveal, 0);
        return () => clearTimeout(t);
      }
      const glitchStart = setTimeout(() => setPhase("glitching"), 0);
      const glitchEnd = setTimeout(finishReveal, 1180);
      return () => {
        clearTimeout(glitchStart);
        clearTimeout(glitchEnd);
      };
    }

    if (prefersReducedMotion) {
      const t = setTimeout(finishReveal, 0);
      return () => clearTimeout(t);
    }

    // Initial load or browser back/forward: cover immediately, count, then open & morph
    clearAllTimers();
    isTransitioningRef.current = true;
    countDoneRef.current = false;
    (window as Window & { __apCurtainActive?: boolean }).__apCurtainActive = true;
    window.dispatchEvent(new Event("ap-curtain-start"));

    const initTimer = setTimeout(() => {
      initialCompletedRef.current = true;
      setTargetRoute(pathname);
      setInstantCurtain(true);
      setCurtainClosed(true);
      setTextVisible(true);
      setMorphStyle({ dx: 0, dy: 0, scale: 1 });
      setProgress(0);
      setPhase("counting");

      const duration = needsInitialRun ? 520 : 260;
      const start = performance.now();

      const tick = (now: number) => {
        const ratio = Math.max(0, Math.min((now - start) / duration, 1));
        const eased = 1 - (1 - ratio) * (1 - ratio);
        setProgress(Math.round(eased * 100));

        if (ratio < 1) {
          timersRef.current.raf = requestAnimationFrame(tick);
        } else {
          setProgress(100);
          countDoneRef.current = true;
          startOpenAndMorph(pathname);
        }
      };

      timersRef.current.raf = requestAnimationFrame(tick);
    }, 0);

    return () => {
      clearTimeout(initTimer);
    };
  }, [pathname, prefersReducedMotion, clearAllTimers, finishReveal, startOpenAndMorph]);

  // Global click capture for smooth 3-stage cross-route transitions
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleDocumentClick = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      // Same-route hash/query links do not trigger curtain transitions
      if (url.pathname === pathname) return;

      e.preventDefault();
      e.stopPropagation();

      if (isTransitioningRef.current) return;

      clearAllTimers();
      isTransitioningRef.current = true;
      pendingDestRef.current = url.pathname;
      countDoneRef.current = false;
      (window as Window & { __apCurtainActive?: boolean }).__apCurtainActive = true;
      window.dispatchEvent(new Event("ap-curtain-start"));

      // STAGE 1: Close curtain smoothly over the current page before navigating
      setInstantCurtain(false);
      setCurtainClosed(false);
      setTextVisible(false);
      setMorphStyle({ dx: 0, dy: 0, scale: 1 });
      setProgress(0);
      setPhase("closing");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setCurtainClosed(true);
        });
      });

      // STAGE 2: Once curtain is closed, show destination title & navigate behind curtain
      timersRef.current.t1 = setTimeout(() => {
        setTargetRoute(url.pathname);
        setTextVisible(true);
        setPhase("counting");

        router.push(`${url.pathname}${url.search}${url.hash}`);

        const countDuration = 300;
        const countStart = performance.now();

        const tick = (now: number) => {
          const ratio = Math.max(0, Math.min((now - countStart) / countDuration, 1));
          const eased = 1 - (1 - ratio) * (1 - ratio);
          setProgress(Math.round(eased * 100));

          if (ratio < 1) {
            timersRef.current.raf = requestAnimationFrame(tick);
          } else {
            setProgress(100);
            countDoneRef.current = true;
            if (prevPathnameRef.current === url.pathname) {
              startOpenAndMorph(url.pathname);
            }
          }
        };

        timersRef.current.raf = requestAnimationFrame(tick);

        // Safety fallback so overlay never remains stuck if navigation stalls
        timersRef.current.safety = setTimeout(() => {
          finishReveal();
        }, 2400);
      }, 290);
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => document.removeEventListener("click", handleDocumentClick, true);
  }, [pathname, prefersReducedMotion, router, clearAllTimers, finishReveal, startOpenAndMorph]);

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

  const isSplittingOrLater = phase === "splitting" || phase === "morphing";
  const isMorphing = phase === "morphing";
  const routeMeta = getRouteDisplay(targetRoute);

  const curtainTransition =
    prefersReducedMotion || instantCurtain
      ? "none"
      : phase === "closing"
      ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)"
      : "transform 440ms cubic-bezier(0.7, 0, 0.84, 0)";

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
          transform: curtainClosed ? "translateX(0%)" : "translateX(-105%)",
          transition: curtainTransition,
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
          transform: curtainClosed ? "translateX(0%)" : "translateX(105%)",
          transition: curtainTransition,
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

      {/* Base Stationary Text Layer (full viewport) */}
      {textVisible && (
        <>
          <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center px-4 sm:px-8 text-center">
            <div
              className="flex items-center gap-2.5 font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.35em] font-semibold text-white/90 mb-3 sm:mb-4"
              style={{
                opacity: isMorphing ? 0 : 1,
                transition: prefersReducedMotion ? "none" : "opacity 280ms ease-out",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-white" />
              <span>{routeMeta.eyebrow}</span>
            </div>

            <div
              ref={nameRef}
              className="inline-block font-black tracking-tighter uppercase whitespace-nowrap leading-none mb-6 sm:mb-8 will-change-transform"
              style={{
                fontSize: "clamp(1.75rem, 8.2vw, 7.5rem)",
                opacity: isMorphing && !routeMeta.isHeroName ? 0 : 1,
                transition: prefersReducedMotion
                  ? "none"
                  : "opacity 340ms ease-out, transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
                transformOrigin: "top left",
                transform: isMorphing
                  ? `translate3d(${morphStyle.dx}px, ${morphStyle.dy}px, 0) scale(${morphStyle.scale})`
                  : "translate3d(0, 0, 0) scale(1)",
              }}
            >
              <span className={!isSplittingOrLater ? "text-white" : "text-foreground"}>
                {routeMeta.title}
              </span>
            </div>

            <div
              className="flex flex-col items-center"
              style={{
                opacity: isMorphing ? 0 : 1,
                transition: prefersReducedMotion ? "none" : "opacity 280ms ease-out",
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
              transition: prefersReducedMotion ? "none" : "opacity 280ms ease-out",
            }}
          >
            <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.35em] font-semibold text-accent mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>{routeMeta.eyebrow}</span>
            </div>

            <div
              className="font-black tracking-tighter uppercase whitespace-nowrap leading-none mb-6 sm:mb-8 text-accent"
              style={{ fontSize: "clamp(1.75rem, 8.2vw, 7.5rem)" }}
            >
              {routeMeta.title}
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
        </>
      )}
    </div>
  );
}
