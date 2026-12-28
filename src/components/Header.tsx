import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import { useTheme } from "../context/useTheme";
import LanguageSwitcher from "./LanguageSwitcher";

const navItems = [
  { label: "home", to: "/", end: true },
  { label: "projects", to: "/projects", end: false },
  { label: "accessibility", to: "/accessibility", end: true },
] as const;

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `bp-hover-fill bp-mono text-[13px] tracking-[0.08em] uppercase px-2 py-3 ${
    isActive
      ? "bp-line-text underline underline-offset-[6px] decoration-2"
      : "bp-ink no-underline hover:underline hover:underline-offset-[6px]"
  }`;

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `bp-hover-row flex items-center justify-between min-h-[56px] px-2 border-b-[1.5px] border-dashed border-border bp-mono text-lg font-medium uppercase no-underline ${
    isActive ? "bp-line-text" : "bp-ink"
  }`;

const Header = () => {
  const { isDark, toggle } = useTheme();
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to its button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 bp-btn-primary"
      >
        {t.header.skip}
      </a>
      <div className="bp-container">
        <div className="relative flex items-center justify-between gap-4 border-b-[1.5px] border-dashed border-border py-3 md:py-6">
          <Link to="/" className="bp-hover-link bp-mono bp-ink py-3 text-sm font-medium no-underline md:text-base">
            BRUCE NG <span className="bp-line-text">/</span> <span className="hidden sm:inline">THE </span>BUILDER
          </Link>

          <nav aria-label={t.header.mainNav} className="ml-auto hidden items-center gap-3 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={desktopLink}>
                {t.header[item.label]}
              </NavLink>
            ))}
            <a href="#contact" className={desktopLink({ isActive: false })}>
              {t.header.contact}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={toggle}
              aria-label={t.header.darkMode}
              aria-pressed={isDark}
              className="bp-hover-fill flex h-11 w-11 items-center justify-center border-2 border-border bp-line-text"
              style={{ background: "var(--bp-bg)" }}
            >
              {isDark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={t.header.menu}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-nav" : undefined}
              className="bp-hover-fill flex h-11 w-11 items-center justify-center border-2 border-border lg:hidden"
              style={{
                background: menuOpen ? "var(--bp-line)" : "var(--bp-bg)",
                color: menuOpen ? "var(--bp-on-line)" : "var(--bp-line)",
              }}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" aria-label={t.header.mainNav} className="border-b-2 border-border pb-6 pt-2 lg:hidden" style={{ background: "var(--bp-bg)" }}>
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={mobileLink} onClick={() => setMenuOpen(false)}>
                {({ isActive }) => (
                  <>
                    {t.header[item.label]}
                    <span aria-hidden="true">{isActive ? "●" : "→"}</span>
                  </>
                )}
              </NavLink>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className={mobileLink({ isActive: false })}>
              {t.header.contact}
              <span aria-hidden="true">→</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
