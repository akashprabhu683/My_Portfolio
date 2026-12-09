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
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);

  // Track the active section and reveal the navbar according to scroll direction.
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;
      window.requestAnimationFrame(() => {
        const currentScrollY = Math.max(0, window.scrollY);
        const scrollPosition = currentScrollY + 140;
        let current = "";

        for (let i = navItems.length - 1; i >= 0; i--) {
          const section = document.getElementById(navItems[i].id);
          if (section && scrollPosition >= section.offsetTop) {
            current = navItems[i].id;
            break;
          }
        }

        if (currentScrollY < 200) current = "";

        setActiveSection(current);
        setScrolled(currentScrollY > 20);

        const scrollDelta = currentScrollY - lastScrollY.current;
        const focusIsInHeader = headerRef.current?.contains(document.activeElement) ?? false;

        if (currentScrollY <= 80 || isOpen || focusIsInHeader) {
          setIsHidden(false);
        } else if (scrollDelta > 8) {
          setIsHidden(true);
        } else if (scrollDelta < -8) {
          setIsHidden(false);
        }

        lastScrollY.current = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // Escape key closes mobile menu.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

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
          {/* Brand / Logo */}
          <a
            href="#hero"
            onClick={closeMenu}
            className="text-sm sm:text-base font-semibold tracking-tight uppercase hover:text-accent transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            aria-label={`${portfolioData.name} - Home`}
          >
            <span className="font-mono text-accent mr-1" aria-hidden="true">/</span>
            {portfolioData.name}
          </a>

          {/* Desktop Navigation */}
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
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
            <ThemeToggle />
          </nav>

          {/* Mobile: Theme toggle + Menu button */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none cursor-pointer"
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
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
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>
      {/* Spacer to preserve natural flow under the fixed navbar. */}
      <div className="h-16 shrink-0" aria-hidden="true" />
    </>
  );
}
