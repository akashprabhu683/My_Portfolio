"use client";

import { useState, useEffect, useMemo, useSyncExternalStore } from "react";

interface DataEntry {
  tag: string;
  content: string;
}

const DATA_ENTRIES: DataEntry[] = [
  { tag: "focus", content: "Websites for Small Businesses" },
  { tag: "clients", content: "Digital Experiences for Professionals" },
  { tag: "build", content: "Responsive Websites & Landing Pages" },
  { tag: "stack", content: "React & Next.js Development" },
  { tag: "role", content: "Frontend-Focused Full Stack Developer" },
];

type AnimationState = "empty" | "typing" | "pause" | "deleting";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function AnimatedCodePanel() {
  const [entryIndex, setEntryIndex] = useState(0);
  const [displayedLength, setDisplayedLength] = useState(0);
  const [animState, setAnimState] = useState<AnimationState>("empty");
  const [isVisible, setIsVisible] = useState(true);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const currentEntry = DATA_ENTRIES[entryIndex];
  const fullText = useMemo(() => {
    return `<${currentEntry.tag}>${currentEntry.content}</${currentEntry.tag}>`;
  }, [currentEntry]);

  // Pause animation when tab is inactive to save CPU and battery
  useEffect(() => {
    const handleVisibility = () => {
      setIsVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Main animation timer loop with natural human pacing and idle optimization
  useEffect(() => {
    if (prefersReducedMotion || !isVisible) return;

    let timeoutId: NodeJS.Timeout;

    if (animState === "empty") {
      // 1. Completely empty state with cursor briefly before typing begins
      timeoutId = setTimeout(() => {
        setDisplayedLength(0);
        setAnimState("typing");
      }, 750);
    } else if (animState === "typing") {
      // 2. Type character by character (~20% faster natural cadence)
      if (displayedLength < fullText.length) {
        const nextChar = fullText[displayedLength];
        const prevChar = displayedLength > 0 ? fullText[displayedLength - 1] : "";

        let delay = 50; // Baseline typing speed

        // Micro-pause right after closing the opening tag '>'
        if (prevChar === ">" && displayedLength === currentEntry.tag.length + 2) {
          delay = 185;
        }
        // Micro-pause after commas in lists
        else if (prevChar === ",") {
          delay = 155;
        }
        // Occasional natural keystroke variation
        else if (displayedLength % 7 === 0) {
          delay = 85;
        } else if (nextChar === "<" && displayedLength > 0) {
          delay = 145;
        }

        timeoutId = setTimeout(() => {
          setDisplayedLength((prev) => prev + 1);
        }, delay);
      } else {
        // Full entry typed: transition to readable pause
        timeoutId = setTimeout(() => {
          setAnimState("pause");
        }, 0);
      }
    } else if (animState === "pause") {
      // 3. Keep completed entry visible for 1.6s
      timeoutId = setTimeout(() => {
        setAnimState("deleting");
      }, 1600);
    } else if (animState === "deleting") {
      // 4. Reverse deletion (~21% faster: 30ms/char)
      if (displayedLength > 0) {
        timeoutId = setTimeout(() => {
          setDisplayedLength((prev) => prev - 1);
        }, 30);
      } else {
        // Returned to completely empty: move to next item and pause 1s
        timeoutId = setTimeout(() => {
          setEntryIndex((prev) => (prev + 1) % DATA_ENTRIES.length);
          setAnimState("empty");
        }, 0);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [animState, currentEntry.tag.length, displayedLength, fullText, isVisible, prefersReducedMotion]);

  // Render semantic tagged structure with syntax highlighting
  const renderContent = () => {
    if (prefersReducedMotion) {
      return (
        <span className="leading-relaxed">
          <span className="text-accent font-semibold tracking-tight">&lt;name&gt;</span>
          <span className="text-foreground font-normal mx-1">Akash Prabhu</span>
          <span className="text-accent font-semibold tracking-tight">&lt;/name&gt;</span>
        </span>
      );
    }

    // Completely empty state: shows clean blinking cursor without <></>
    if (animState === "empty" || displayedLength === 0) {
      return (
        <span className="inline-flex items-center min-h-[1.5em]" aria-hidden="true">
          <span className="inline-block w-2 h-4.5 bg-accent animate-pulse" />
        </span>
      );
    }

    const currentSubstr = fullText.slice(0, displayedLength);
    const openTagFull = `<${currentEntry.tag}>`;
    const openTagLen = openTagFull.length;
    const contentLen = currentEntry.content.length;

    let openTagPart = "";
    let contentPart = "";
    let closeTagPart = "";

    if (currentSubstr.length <= openTagLen) {
      openTagPart = currentSubstr;
    } else if (currentSubstr.length <= openTagLen + contentLen) {
      openTagPart = openTagFull;
      contentPart = currentSubstr.slice(openTagLen);
    } else {
      openTagPart = openTagFull;
      contentPart = currentEntry.content;
      closeTagPart = currentSubstr.slice(openTagLen + contentLen);
    }

    const showCursor = animState !== "pause";

    return (
      <span className="leading-relaxed break-words font-mono">
        {openTagPart && (
          <span className="text-accent font-semibold tracking-tight">
            {openTagPart}
          </span>
        )}
        {contentPart && (
          <span className="text-foreground font-normal mx-0.5">
            {contentPart}
          </span>
        )}
        {closeTagPart && (
          <span className="text-accent font-semibold tracking-tight">
            {closeTagPart}
          </span>
        )}
        {showCursor && (
          <span
            className="inline-block w-2 h-4.5 bg-accent ml-1 align-middle animate-pulse"
            aria-hidden="true"
          />
        )}
      </span>
    );
  };

  return (
    <div className="w-full min-h-[2rem] sm:min-h-[2.25rem] flex items-center text-sm sm:text-base font-medium">
      <div className="w-full" aria-hidden="true">
        {renderContent()}
      </div>
      {/* Accessible, screen-reader friendly summary of developer profile */}
      <span className="sr-only">
        Akash Prabhu P, Frontend-Focused Full Stack Developer building websites for small businesses, digital experiences for professionals, and responsive web applications with React and Next.js.
      </span>
    </div>
  );
}
