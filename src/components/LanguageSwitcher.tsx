import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import { langTag, languages, type Lang } from "../i18n/languages";
import Flag from "./Flag";

/**
 * Language dropdown: a button that opens a listbox (WAI-ARIA APG listbox pattern).
 * Focus moves onto the options themselves, so each name is read with its own `lang`.
 * Arrow keys only move focus; the page changes on Enter, Space or click (WCAG 3.2.2).
 */
const LanguageSwitcher = () => {
  const { lang, t, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "changed" | "failed">("idle");
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const options = useRef<(HTMLLIElement | null)[]>([]);
  const typed = useRef({ text: "", at: 0 });

  const currentIndex = languages.findIndex((l) => l.code === lang);

  // Opening puts focus on the current language.
  useEffect(() => {
    if (open) options.current[currentIndex]?.focus();
  }, [open, currentIndex]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  const choose = async (code: Lang) => {
    close();
    if (code === lang) return;
    setStatus("idle");
    try {
      await setLanguage(code);
      setStatus("changed");
    } catch {
      setStatus("failed");
    }
  };

  const onButtonKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onOptionKeyDown = (e: KeyboardEvent, index: number) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const focus = (i: number) => options.current[Math.max(0, Math.min(i, languages.length - 1))]?.focus();

    switch (e.key) {
      case "ArrowDown":
        focus(index + 1);
        break;
      case "ArrowUp":
        focus(index - 1);
        break;
      case "Home":
        focus(0);
        break;
      case "End":
        focus(languages.length - 1);
        break;
      case "Enter":
      case " ":
        void choose(languages[index].code);
        break;
      case "Escape":
        // Keep the mobile menu, which also listens for Escape, open.
        e.nativeEvent.stopImmediatePropagation();
        close();
        break;
      default: {
        if (e.key.length !== 1) return;
        // Type-ahead: letters typed within half a second are matched together.
        const previous = e.timeStamp - typed.current.at < 500 ? typed.current.text : "";
        const text = previous + e.key.toLowerCase();
        typed.current = { text, at: e.timeStamp };
        const start = previous ? index : index + 1;
        const order = languages.map((_, i) => (start + i) % languages.length);
        // Codes are the fallback, so "zh" finds 简体中文 on a Latin keyboard.
        const match =
          order.find((i) => languages[i].name.toLowerCase().startsWith(text)) ??
          order.find((i) => languages[i].code.startsWith(text));
        if (match !== undefined) focus(match);
      }
    }
    e.preventDefault();
  };

  return (
    <div
      ref={root}
      // On phones the list lines up with the header row instead, so it never runs off the left edge.
      className="sm:relative"
      // Tabbing out closes the list without pulling focus back.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        className="bp-hover-fill bp-mono flex h-11 min-w-11 items-center justify-center gap-2 border-2 border-border text-[13px] font-medium bp-line-text sm:px-2.5"
        style={{ background: "var(--bp-bg)" }}
      >
        <Flag lang={lang} />
        <span className="sr-only">
          {t.header.language}: {languages[currentIndex].name}
        </span>
        <span className="hidden sm:inline">{lang.toUpperCase()}</span>
        <ChevronDown size={16} aria-hidden="true" className="hidden sm:block" />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={t.header.language}
          className="absolute right-0 top-full z-40 m-0 mt-2 max-h-[70vh] w-56 list-none overflow-y-auto border-2 border-border p-0"
          style={{ background: "var(--bp-bg)" }}
        >
          {languages.map((l, i) => {
            const selected = l.code === lang;
            return (
              <li
                key={l.code}
                ref={(el) => {
                  options.current[i] = el;
                }}
                role="option"
                aria-selected={selected}
                lang={langTag(l.code)}
                tabIndex={-1}
                onClick={() => void choose(l.code)}
                onKeyDown={(e) => onOptionKeyDown(e, i)}
                className="bp-hover-row bp-ink flex min-h-11 cursor-pointer items-center gap-3 px-3 text-[15px] focus-visible:![outline-offset:-3px]"
              >
                <Flag lang={l.code} />
                <span className={selected ? "font-bold" : ""}>{l.name}</span>
                {selected && <Check size={18} aria-hidden="true" className="bp-line-text ml-auto" />}
              </li>
            );
          })}
        </ul>
      )}

      <span role="status" className={status === "failed" ? "absolute right-0 top-full z-40 mt-2 w-56 border-2 border-border p-3 text-sm" : "sr-only"} style={{ background: "var(--bp-bg)" }}>
        {status === "changed" && t.header.languageChanged}
        {status === "failed" && t.header.languageFailed}
      </span>
    </div>
  );
};

export default LanguageSwitcher;
