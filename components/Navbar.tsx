"use client";

import { useState, useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Featured", href: "#featured-project", id: "featured-project" },
  { label: "Projects", href: "#other-projects", id: "other-projects" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Resume", href: "#resume", id: "resume" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const isOpenRef = useRef(false);
  const lastScrollY = useRef(0);
  const scrollDirection = useRef<1 | -1 | 0>(0);
  const scrollDistance = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const keyboardNavigation = useRef(false);

  // Keep menu state available to the scroll listener without rebinding it.
  useEffect(() => {
    isOpenRef.current = isOpen;
    if (isOpen) setIsHidden(false);
  }, [isOpen]);

  // Use one animation frame per scroll burst and always read the latest position.
  useEffect(() => {
    lastScrollY.current = Math.max(0, window.scrollY);

    const updateFromScroll = () => {
      frameRef.current = null;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY.current;
      const focusIsInHeader =
        keyboardNavigation.current &&
        (headerRef.current?.contains(document.activeElement) ?? false);

      let currentSection = "";
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const bounds = section.getBoundingClientRect();
        if (bounds.top <= 180 && bounds.bottom > 120) {
          currentSection = item.id;
        }
      }

      if (currentY < 200) currentSection = "";
      setActiveSection(currentSection);
      setScrolled(currentY > 20);

      if (currentY <= 80 || isOpenRef.current || focusIsInHeader) {
        setIsHidden(false);
        scrollDirection.current = 0;
        scrollDistance.current = 0;
      } else if (delta !== 0) {
        const nextDirection: 1 | -1 = delta > 0 ? 1 : -1;
        if (scrollDirection.current !== nextDirection) {
          scrollDirection.current = nextDirection;
          scrollDistance.current = 0;
        }
        scrollDistance.current += Math.abs(delta);

        // Accumulate small trackpad/touch deltas so slow scrolling still responds.
        if (scrollDistance.current >= 12) {
          setIsHidden(nextDirection === 1);
          scrollDistance.current = 0;
        }
      }

      lastScrollY.current = currentY;
    };

    const handleScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  // Keep keyboard-focused navigation visible without pinning it after mouse clicks.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") keyboardNavigation.current = true;
      if (event.key === "Escape" && isOpenRef.current) {
        isOpenRef.current = false;
        setIsOpen(false);
      }
    };
    const handlePointerDown = () => {
      keyboardNavigation.current = false;
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  // Close the mobile panel when resizing into the desktop navigation layout.
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      isOpenRef.current = false;
      setIsOpen(false);
      setIsHidden(false);
    };
    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () => desktopQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  const closeMenu = () => {
    isOpenRef.current = false;
    setIsOpen(false);
  };

  const toggleMenu = () => {
    const nextOpen = !isOpenRef.current;
    isOpenRef.current = nextOpen;
    setIsOpen(nextOpen);
    if (nextOpen) setIsHidden(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        onFocusCapture={() => setIsHidden(false)}
        className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-border transition-[transform,background-color,backdrop-filter] duration-300 ease-in-out ${
          isHidden && !isOpen ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "bg-background/85 backdrop-blur-sm"
            : "bg-background/95 backdrop-blur-none"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#hero"
            onClick={closeMenu}
            className="text-sm sm:text-base font-semibold tracking-tight uppercase hover:text-accent transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            aria-label={`${portfolioData.name} - Home`}
          >
            <span className="font-mono text-accent mr-1" aria-hidden="true">/</span>
            {portfolioData.name}
          </a>

          <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-sm" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`transition-colors py-1 text-xs tracking-wider uppercase focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                    isActive
                      ? "text-foreground font-medium border-b border-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
            <ThemeToggle />
          </nav>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none cursor-pointer"
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div id="mobile-nav" className="md:hidden bg-background border-b border-border px-5 py-6">
            <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={closeMenu}
                    className={`text-xs sm:text-sm tracking-wider uppercase py-2.5 transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                      isActive
                        ? "text-accent font-medium pl-3 border-l-2 border-accent bg-accent/5"
                        : "text-muted-foreground hover:text-foreground pl-2"
                    }`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>
      <div className="h-16 shrink-0" aria-hidden="true" />
    </>
  );
}
