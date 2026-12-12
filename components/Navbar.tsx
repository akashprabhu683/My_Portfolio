"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { Menu, X, ArrowUpRight, ArrowLeft, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavItem {
  label: string;
  href: string;
  id: string;
  isRoute?: boolean;
}

const dropdownItems: NavItem[] = [
  { label: "About Me", href: "/about", id: "about", isRoute: true },
  { label: "Projects", href: "/projects", id: "projects", isRoute: true },
  { label: "Achievements", href: "/achievements", id: "achievements", isRoute: true },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
    setDropdownOpen(false);
    setMobileMoreOpen(false);
    setNavVisible(true);
  }

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollYRef = useRef(0);

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearHoverCloseTimer();
  }, []);

  // Active-section scroll spy & scroll-based navbar visibility
  useEffect(() => {
    let ticking = false;
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = Math.max(0, window.scrollY);
          const delta = currentY - lastScrollYRef.current;

          setScrolled(currentY > 20);

          if (currentY <= 32) {
            setNavVisible(true);
            lastScrollYRef.current = currentY;
          } else if (Math.abs(delta) >= 8) {
            if (delta > 0 && currentY > 64) {
              setNavVisible(false);
            } else if (delta < 0) {
              setNavVisible(true);
            }
            lastScrollYRef.current = currentY;
          }

          if (pathname !== "/") {
            setActiveSection("");
            ticking = false;
            return;
          }

          const scrollPosition = currentY + 140;
          let current = "";
          const sectionIds = ["services", "contact"];

          for (let i = sectionIds.length - 1; i >= 0; i--) {
            const section = document.getElementById(sectionIds[i]);
            if (section && scrollPosition >= section.offsetTop) {
              current = sectionIds[i];
              break;
            }
          }

          if (currentY < 200) {
            current = "home";
          }

          setActiveSection(current);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Escape key closes mobile menu and desktop dropdown
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (dropdownOpen) {
          setDropdownOpen(false);
          dropdownButtonRef.current?.focus();
        }
        if (isOpen) {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, dropdownOpen]);

  // Click outside closes desktop dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  const closeAllMenus = () => {
    setIsOpen(false);
    setDropdownOpen(false);
    setMobileMoreOpen(false);
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!dropdownOpen) return;
    const links = Array.from(
      dropdownRef.current?.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]') ?? []
    );
    if (links.length === 0) return;

    const currentIndex = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = currentIndex < links.length - 1 ? currentIndex + 1 : 0;
      links[nextIndex]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : links.length - 1;
      links[prevIndex]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      links[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  const isDropdownActive = dropdownItems.some((item) => pathname === item.href);
  const isHeaderVisible = navVisible || dropdownOpen || isOpen;

  return (
    <>
      <header
        onFocus={() => setNavVisible(true)}
        className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-border transition-[transform,background-color,backdrop-filter] duration-300 ease-out motion-reduce:transition-none ${
          scrolled
            ? "bg-background/85 backdrop-blur-sm"
            : "bg-background/95 backdrop-blur-none"
        } ${
          isHeaderVisible
            ? "translate-y-0 pointer-events-auto"
            : "-translate-y-full pointer-events-none"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand / Logo */}
          <Link
            href="/"
            onClick={closeAllMenus}
            className="text-sm sm:text-base font-semibold tracking-tight uppercase hover:text-accent transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            aria-label={`${portfolioData.name} - Home`}
          >
            <span className="font-mono text-accent mr-1" aria-hidden="true">/</span>
            {portfolioData.name}
          </Link>

          {isHome ? (
            <>
              {/* Desktop Homepage Navigation */}
              <nav className="hidden lg:flex items-center gap-6 text-sm" aria-label="Main Navigation">
                <Link
                  href="/#hero"
                  className={`transition-colors py-1 text-xs tracking-wider uppercase whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                    activeSection === "" || activeSection === "home"
                      ? "text-foreground font-medium border-b border-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-current={activeSection === "" || activeSection === "home" ? "page" : undefined}
                >
                  Home
                </Link>

                <Link
                  href="/#services"
                  className={`transition-colors py-1 text-xs tracking-wider uppercase whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                    activeSection === "services"
                      ? "text-foreground font-medium border-b border-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Services
                </Link>

                {/* Single Dropdown for About Me, Projects, Achievements */}
                <div
                  ref={dropdownRef}
                  className="relative"
                  onKeyDown={handleDropdownKeyDown}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    clearHoverCloseTimer();
                    setDropdownOpen(true);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "mouse") return;
                    clearHoverCloseTimer();
                    hoverCloseTimerRef.current = setTimeout(() => {
                      setDropdownOpen(false);
                    }, 160);
                  }}
                >
                  <button
                    ref={dropdownButtonRef}
                    type="button"
                    onClick={() => {
                      clearHoverCloseTimer();
                      setDropdownOpen((prev) => !prev);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" && !dropdownOpen) {
                        e.preventDefault();
                        setDropdownOpen(true);
                        requestAnimationFrame(() => {
                          const firstLink = dropdownRef.current?.querySelector<HTMLAnchorElement>('[role="menuitem"]');
                          firstLink?.focus();
                        });
                      }
                    }}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    aria-controls="nav-more-dropdown"
                    className={`cursor-pointer inline-flex items-center gap-1 py-1 text-xs tracking-wider uppercase whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                      isDropdownActive || dropdownOpen
                        ? "text-foreground font-medium border-b border-accent"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>Explore</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 top-full pt-2.5 z-50">
                      <div
                        id="nav-more-dropdown"
                        role="menu"
                        aria-label="Portfolio pages"
                        className="w-48 border border-border bg-background shadow-lg py-1.5"
                      >
                        {dropdownItems.map((item) => (
                          <Link
                            key={item.id}
                            href={item.href}
                            role="menuitem"
                            onClick={closeAllMenus}
                            className="block px-4 py-2.5 text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-surface focus-visible:bg-surface focus-visible:text-foreground focus-visible:outline-none transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href="/#contact"
                  className={`transition-colors py-1 text-xs tracking-wider uppercase whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                    activeSection === "contact"
                      ? "text-foreground font-medium border-b border-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Contact
                </Link>

                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-accent text-accent-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                <ThemeToggle />
              </nav>

              {/* Mobile Homepage Controls */}
              <div className="lg:hidden flex items-center gap-1">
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
            </>
          ) : (
            /* Secondary Pages: Back to Home + ThemeToggle */
            <nav className="flex items-center gap-3 sm:gap-4" aria-label="Secondary Page Navigation">
              <Link
                href="/"
                onClick={closeAllMenus}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border bg-surface text-xs font-mono uppercase tracking-wider font-medium text-foreground hover:border-accent hover:text-accent transition-colors whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
              <ThemeToggle />
            </nav>
          )}
        </div>

        {/* Mobile Homepage Drawer */}
        {isHome && isOpen && (
          <div id="mobile-nav" className="lg:hidden bg-background border-b border-border px-5 py-6">
            <nav className="flex flex-col space-y-2.5" aria-label="Mobile Navigation">
              <Link
                href="/#hero"
                onClick={closeAllMenus}
                className={`text-xs sm:text-sm tracking-wider uppercase py-2.5 transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                  activeSection === "" || activeSection === "home"
                    ? "text-accent font-medium pl-3 border-l-2 border-accent bg-accent/5"
                    : "text-muted-foreground hover:text-foreground pl-2"
                }`}
                aria-current={activeSection === "" || activeSection === "home" ? "page" : undefined}
              >
                Home
              </Link>

              <Link
                href="/#services"
                onClick={closeAllMenus}
                className={`text-xs sm:text-sm tracking-wider uppercase py-2.5 transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                  activeSection === "services"
                    ? "text-accent font-medium pl-3 border-l-2 border-accent bg-accent/5"
                    : "text-muted-foreground hover:text-foreground pl-2"
                }`}
              >
                Services
              </Link>

              {/* Mobile Explore Dropdown */}
              <div className="border-y border-border/60 py-1">
                <button
                  type="button"
                  onClick={() => setMobileMoreOpen((prev) => !prev)}
                  aria-expanded={mobileMoreOpen}
                  aria-controls="mobile-explore-submenu"
                  className="w-full flex items-center justify-between text-xs sm:text-sm tracking-wider uppercase py-2.5 pl-2 pr-1 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none cursor-pointer"
                >
                  <span>Explore</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileMoreOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileMoreOpen && (
                  <div id="mobile-explore-submenu" className="flex flex-col pl-4 pb-2 space-y-1">
                    {dropdownItems.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={closeAllMenus}
                        className="text-xs tracking-wider uppercase py-2 pl-2 text-muted-foreground hover:text-foreground transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/#contact"
                onClick={closeAllMenus}
                className={`text-xs sm:text-sm tracking-wider uppercase py-2.5 transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                  activeSection === "contact"
                    ? "text-accent font-medium pl-3 border-l-2 border-accent bg-accent/5"
                    : "text-muted-foreground hover:text-foreground pl-2"
                }`}
              >
                Contact
              </Link>

              <Link
                href="/#contact"
                onClick={closeAllMenus}
                className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-accent text-accent-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </nav>
          </div>
        )}
      </header>
      {/* Spacer to preserve natural flow under the fixed navbar */}
      <div className="h-16 shrink-0" aria-hidden="true" />
    </>
  );
}
