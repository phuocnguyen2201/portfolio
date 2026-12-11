import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../context/useTheme";

const navItems = [
  { label: "Home", to: "/", end: true },
  { label: "Projects", to: "/projects", end: false },
  { label: "Accessibility", to: "/accessibility", end: true },
];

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

  const themeButton = (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={isDark}
      className="bp-hover-fill flex h-11 w-11 items-center justify-center border-2 border-border bp-line-text"
      style={{ background: "var(--bp-bg)" }}
    >
      {isDark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
    </button>
  );

  return (
    <header id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 bp-btn-primary"
      >
        Skip to content
      </a>
      <div className="bp-container">
        <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-dashed border-border py-3 md:py-6">
          <Link to="/" className="bp-hover-link bp-mono bp-ink py-3 text-sm font-medium no-underline md:text-base">
            BRUCE NG <span className="bp-line-text">/</span> <span className="hidden sm:inline">THE </span>BUILDER
          </Link>

          <div className="hidden items-center gap-5 md:flex">
            <nav aria-label="Main" className="flex items-center gap-3">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.end} className={desktopLink}>
                  {item.label}
                </NavLink>
              ))}
              <a href="#contact" className="bp-hover-fill bp-mono bp-line-text px-2 py-3 text-[13px] font-medium uppercase tracking-[0.08em] no-underline hover:underline hover:underline-offset-[6px]">
                Contact
              </a>
            </nav>
            {themeButton}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {themeButton}
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="bp-hover-fill flex h-11 w-11 items-center justify-center border-2 border-border"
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
          <nav id="mobile-nav" aria-label="Main" className="border-b-2 border-border pb-6 pt-2 md:hidden" style={{ background: "var(--bp-bg)" }}>
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={mobileLink} onClick={() => setMenuOpen(false)}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span aria-hidden="true">{isActive ? "●" : "→"}</span>
                  </>
                )}
              </NavLink>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className={mobileLink({ isActive: false }).replace("bp-ink", "bp-line-text")}>
              Contact
              <span aria-hidden="true">→</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
