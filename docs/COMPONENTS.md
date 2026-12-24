# Component Reference

Fast lookup for every component in `src/`. Nothing in this project takes props except
`NavLink` — components read data from module-level constants, `useParams`, or `useTheme`.

Line numbers are where the component is defined; they drift as files change, so treat them as
a starting point.

---

## Layout

### `Header` — [src/components/Header.tsx:6](../src/components/Header.tsx#L6)
Fixed top bar (`z-50`, `h-16`), shown on every page except `ProjectDetailsPage` and `NotFound`.

- **State:** `menuOpen` (mobile drawer). **Context:** `useTheme()` → `isDark`, `toggle`.
- **Nav source:** `navItems` array at [line 11](../src/components/Header.tsx#L11) — Home,
  Projects, Skills Lab, Accessibility. **Add new routes here.**
- Active link detected with `location.pathname === item.path`; active gets `bg-accent text-black`
  on desktop, `bg-primary` on mobile.
- Desktop nav is `hidden md:flex`; the mobile cluster is `flex md:hidden`, drawer renders below
  the bar when `menuOpen`.
- Icon-only buttons carry `aria-label` ("Toggle theme" / "Toggle menu").
- ⚠️ Because it is `fixed`, pages must add top padding themselves (`pt-8` on Index, `pt-16` on
  Skills/Accessibility, `mt-20` on the Projects `h1`).

### `Footer` — [src/components/Footer.tsx:1](../src/components/Footer.tsx#L1)
`id="contact"` — the target of the Hero "Get in Touch" link. Three columns: brand blurb,
GitHub/LinkedIn links, mailto button. Copyright year from `new Date().getFullYear()`.
Static, no state.

### `NavLink` — [src/components/NavLink.tsx:11](../src/components/NavLink.tsx#L11)
**Unused.** `forwardRef` wrapper over router `NavLink` that accepts
`className` / `activeClassName` / `pendingClassName` as plain strings and merges via `cn()`.
Named export (`{ NavLink }`), not default.

---

## Home-page sections

All five are default exports, take no props, and are composed in order by
[Index](../src/pages/Index.tsx#L11). Each wraps its heading block in a framer-motion
`whileInView` fade-up.

### `HeroSection` — [src/components/HeroSection.tsx:6](../src/components/HeroSection.tsx#L6)
Full-bleed intro, `min-h-[90vh]`, two-column at `md`.

- Four absolutely-positioned `geometric-circle` / `geometric-square` decorations (two animated:
  `animate-spin-slow`, `animate-bounce-subtle`).
- Left column animates `x: -40 → 0`; right column (avatar in a `brutal-card` with overlapping
  accent/secondary shapes) animates `rotate: -5 → 0`, delay `0.2`.
- Avatar: `src/assets/avatar/Bruce_Ng_1.jpg`.
- CTAs are hash links: `#projects` and `#contact`.
- Uses `isDark` to render the surname in `text-primary` (dark) vs `text-secondary` (light).
- ⚠️ The avatar `<img>` sits inside a leftover `text-[120px]` wrapper div.

### `ProjectsSection` — [src/components/ProjectsSection.tsx:6](../src/components/ProjectsSection.tsx#L6)
`id="projects"`. Renders `projects.filter(p => p.featured)` from `src/data/projects.ts` in a
2-col grid of `motion.article.brutal-card`, staggered `idx * 0.1`. The full list lives on
`/projects`.

Card anatomy (mirrored in `ProjectsPage`, keep them in sync):
`project.color` header band (`h-40`, `-m-6 mb-6`) containing a `project.accent` square that
rotates 12°→45° on group hover → title → description → "Learn More" `Link` (passes
`state={{ referrer: "home" }}`) + an external link labelled "View Repo" for a `github.com`
`repoUrl` and "View the project" otherwise → `tag-badge` list.

### `SkillsSection` — [src/components/SkillsSection.tsx:51](../src/components/SkillsSection.tsx#L51)
`id="skills"`, `bg-muted/50`. Data is **inline**: `skills` array at
[line 4](../src/components/SkillsSection.tsx#L4) (~40 entries of
`{ name, category, icon }`, icons are lucide components) and `categories` at
[line 49](../src/components/SkillsSection.tsx#L49) —
`Mobile, Core, Personal, Project, Testing, Design`.

One `brutal-card` per category, `skills.filter(s => s.category === c)` inside. Uses `isDark` for
the heading accent color.
⚠️ Each skill row still has the empty `<div className="flex justify-between">` wrapper from an
earlier proficiency-bar design; there are no levels/percentages now.

### `CertificatesSection` — [src/components/CertificatesSection.tsx:35](../src/components/CertificatesSection.tsx#L35)
`id="certificates"`, `bg-muted/50`. Inline `certificates` array at
[line 4](../src/components/CertificatesSection.tsx#L4):
`{ title, issuer, year, url, color }`. 4 cards (`sm:2 / lg:4` grid), each an `Award` icon in a
`cert.color` square, title, issuer, year badge, and a "Verify" link to Credly / iSQI /
Open Badge Factory. Stagger `idx * 0.08`.

### `TestimonialsSection` — [src/components/TestimonialsSection.tsx:20](../src/components/TestimonialsSection.tsx#L20)
`id="testimonials"`. Inline `testimonials` array at
[line 4](../src/components/TestimonialsSection.tsx#L4): `{ name, role, text, color }` —
currently **one** entry (Kris Barnes, Protiviti). Renders `motion.blockquote.brutal-card` with a
`Quote` icon tile and a `<footer>` for attribution. Grid is `grid-cols-1`; widen it when a second
quote lands.

---

## Pages

### `Index` — [src/pages/Index.tsx:11](../src/pages/Index.tsx#L11)
Home shell. Sets `document.title = "Bruce's Portfolio"`.
**Hash scrolling:** on `location.hash` change it waits `550ms` (`motionDelay`, so framer-motion
enter animations settle) then `scrollIntoView({ behavior: "smooth" })`; with no hash it jumps to
top. Layout: `<Header /> <main className="pt-8"> …5 sections… </main> <Footer />`.

### `ProjectsPage` — [src/pages/ProjectsPage.tsx:18](../src/pages/ProjectsPage.tsx#L18)
`/projects`. The most stateful page — 381 lines. Title: `"Projects"`.

- **State:** `searchQuery`, `selectedTags[]`, `selectedType`, `tagsDropdownOpen`,
  `typeDropdownOpen`; refs `dropdownRef` / `typeDropdownRef`.
- **Outside-click close:** one `mousedown` listener checks both refs
  ([line 33](../src/pages/ProjectsPage.tsx#L33)).
- **`allTags`** (`useMemo`): unique sorted union of every `project.tags`.
- **`filteredProjects`** (`useMemo`): search matches title/description/tags (case-insensitive),
  tags use **AND** (`every`), type matches `project.type`.
- **`projectTypes`** at [line 10](../src/pages/ProjectsPage.tsx#L10): all / mobile / web / ai /
  others. ⚠️ No project is typed `ai` or `others`, so those two filters return empty — and the
  `experience` type has **no filter option at all**, so those entries are only reachable via
  "All Types".
- **Custom dropdowns** — the ARIA reference pattern for this repo: trigger is a
  `role="button" tabIndex={0}` div with `aria-expanded` / `aria-haspopup="listbox"` /
  `aria-controls`, Enter+Space handled manually; panel is `role="listbox"`
  (`aria-multiselectable` for tags) with `role="option" aria-selected` children. Tag options wrap
  a real checkbox in a `<label>`.
- Tag badges **on the cards are buttons** that call `toggleTag` — clicking a tag filters by it.
- "Clear all" appears only when a filter is active; empty state is a `brutal-card` with a
  "Clear Filters" button.
- Cards pass `state={{ referrer: "projects" }}` so the detail page's Back returns here.
- ⚠️ This page uses `rounded-lg` on inputs/dropdowns, breaking the zero-radius rule elsewhere,
  and calls bare `useTheme()` with no destructuring just to subscribe.

### `ProjectDetailsPage` — [src/pages/ProjectDetailsPage.tsx:9](../src/pages/ProjectDetailsPage.tsx#L9)
`/project/:slug`. Looks the project up with `projects.find(p => p.slug === slug)`; renders a
"Project Not Found" block when it misses. Title = `project.title`, scrolls to top on `slug` change.

- **Back behavior:** `location.state.referrer` — `"projects"` → `/projects`, anything else →
  `/#projects`.
- Sections: colored hero band (`project.color`) with `h1` → **Introduction Vid** card (only when
  `project.introVideoUrl` is set and parses; lazy `<iframe>` — 9:16 capped at 340px wide for a
  Shorts URL, `aspect-video` otherwise — plus a "Watch on YouTube" fallback link) →
  **Project Overview** card (`details`, `tags.slice(0,5)` as "Key Features", full `techStack`) →
  **Journey** card
  (`story` + `journey[]` as left-border timeline, each step's `title` linked when `url` is
  non-empty) → **Access the Project** card (GitHub button) → **Related Projects** band (other
  three projects; ⚠️ those `Link`s pass no `referrer`, so Back from them goes to `/#projects`).
- ⚠️ Renders **no `<Header />`** (only `Footer`), and the root div uses `max-h-screen`.

### `SkillsPage` — [src/pages/SkillsPage.tsx:230](../src/pages/SkillsPage.tsx#L230)
`/skills`, "Skills Lab". Title: `"Skills lab"`. Four demo components live in the same file:

| Component | Line | What it does |
| --- | --- | --- |
| `ColorMixer` | [9](../src/pages/SkillsPage.tsx#L9) | `hue`/`saturation`/`lightness` sliders → live `hsl()` swatch; flips label text at `lightness > 55` |
| `ComponentBuilder` | [65](../src/pages/SkillsPage.tsx#L65) | `borderWidth` (0–8), `shadowOffset` (0–12), `bgColor` (primary/secondary/accent) → live brutalist button via inline styles |
| `AnimationPlayground` | [131](../src/pages/SkillsPage.tsx#L131) | 4 looping framer-motion presets (bounce/rotate/scale/shake); `key={animType}` forces remount on switch |
| `CaseStudy` | [180](../src/pages/SkillsPage.tsx#L180) | Static "Design System at Scale" card: 3 metric tiles + Challenge/Approach/Outcome |

All four are local (not exported) — lift them into `src/components/` if reused.
⚠️ `ColorMixer` renders two labels per slider, and the visible one points at
`slider-${label}` while the input's id is `slider-mixer-${label}` — the `htmlFor` doesn't match.

### `AccessibilityDemo` — [src/pages/AccessibilityDemo.tsx:7](../src/pages/AccessibilityDemo.tsx#L7)
`/accessibility`. Title: `"Accessibility Demo"`. A teaching page: five sibling sections, each its
own local component and its own `brutal-card`, spaced by `space-y-16`.

| Section | Line | Content |
| --- | --- | --- |
| `HowScreenReaderWorksSection` | [44](../src/pages/AccessibilityDemo.tsx#L44) | Role-then-content vs content-then-role announcement order. Stateless. |
| `HeadingOrderSection` | [90](../src/pages/AccessibilityDemo.tsx#L90) | `activeExample` good/bad — proper h1→h2→h3 vs skipped levels, each with its markup shown in `<code>` |
| `ColorContrastSection` | [210](../src/pages/AccessibilityDemo.tsx#L210) | `textSize` small/large; 4:5.1 vs 3:1 thresholds, PASS/FAIL cards. ⚠️ `calculateContrast` is a hardcoded stub, not a real WCAG luminance calc, and the low-contrast samples are deliberate axe-scan hits |
| `TabOrderSection` | [320](../src/pages/AccessibilityDemo.tsx#L320) | `demoType` good/bad — natural DOM order vs scrambled `tabIndex={3,1,2,4}`, plus simulated screen-reader output |
| `ImageDescriptionSection` | [443](../src/pages/AccessibilityDemo.tsx#L443) | `activeImage` informative/decorative/missing on `assets/hero.png`, with the resulting announcement |

Toggle buttons use `aria-pressed`; the image group uses `role="group" aria-label`.
⚠️ The `h1` says "WCAG 2.1" while recent commits target WCAG 2.2.

### `NotFound` — [src/pages/NotFound.tsx:4](../src/pages/NotFound.tsx#L4)
404. Logs the attempted path with `console.error`. ⚠️ Uses a raw `<a href="/">`, which leaves the
`/portfolio/` basename — should be a router `Link`. No Header/Footer.

---

## Context, hooks, utilities

### `ThemeProvider` / `ThemeContext` — [src/context/ThemeContext.tsx](../src/context/ThemeContext.tsx)
Wraps the whole app in `App.tsx`. Initial value: `localStorage.theme`, else
`prefers-color-scheme`. Effect toggles the `dark` class on `<html>` and writes back to
`localStorage`. Exposes `{ isDark, toggle }`.

### `useTheme` — [src/context/useTheme.ts](../src/context/useTheme.ts)
**The one to import.** Throws "useTheme must be used within ThemeProvider" outside the provider.

### `toYouTubeEmbedUrl` / `isYouTubeShortsUrl` — [src/lib/youtube.ts](../src/lib/youtube.ts)
`toYouTubeEmbedUrl` normalises a watch / `youtu.be` / Shorts URL to a
`youtube-nocookie.com/embed/<id>` URL, or `null` when it isn't a YouTube link — so a bad URL in
the data silently hides the player instead of rendering a broken frame. `isYouTubeShortsUrl`
picks the frame orientation (vertical for Shorts). Both are used by `ProjectDetailsPage`.

### `cn` — [src/lib/utils.ts](../src/lib/utils.ts)
`twMerge(clsx(...))`. Only `NavLink` and the unused `ui/` files use it today.

### Unused
- [src/hooks/use-theme.ts](../src/hooks/use-theme.ts) — duplicate theme logic **without** the
  shared context; importing it creates a second, desynced toggle. Don't.
- [src/hooks/use-mobile.tsx](../src/hooks/use-mobile.tsx) — `useIsMobile()`, 768px breakpoint.
  Usable if a component ever needs the breakpoint in JS rather than CSS.
- [src/hooks/use-toast.ts](../src/hooks/use-toast.ts) and
  [src/components/ui/](../src/components/ui/) (`toast.tsx`, `toaster.tsx`, `use-toast.ts`) —
  shadcn/Radix toast, never mounted. `<Toaster />` is not in the tree; mount it in `App.tsx`
  before calling `toast()`.

---

## Data

### `src/data/projects.ts`
`Project` interface at [line 1](../src/data/projects.ts#L1), `projects: Project[]` at
[line 16](../src/data/projects.ts#L16).

| slug | type | featured | line |
| --- | --- | --- | --- |
| `sd-chat` | mobile | ✅ | [21](../src/data/projects.ts#L21) |
| `accessibility-view` | web | ✅ | [52](../src/data/projects.ts#L52) |
| `playwright-showcase` | web | ✅ | [82](../src/data/projects.ts#L82) |
| `financial-management` | mobile | ✅ | [109](../src/data/projects.ts#L109) |
| `timewasting` | web | ✅ | [134](../src/data/projects.ts#L134) |
| `power-of-branding-event-technical-crew` | experience | — | [166](../src/data/projects.ts#L166) |
| `community-club-room-booking-management` | experience | — | [200](../src/data/projects.ts#L200) |

`featured` gates the home-page `ProjectsSection`; `/projects` shows everything. The two
`experience` entries are non-code work and are written with quoted keys, unlike the first four.
⚠️ `community-club-room-booking-management` has an empty `repoUrl`, so its card's external link
renders as `href=""` and reloads the current page.

`introVideoUrl` is optional — set it (any YouTube watch, `youtu.be`, or Shorts URL) to give a
project an "Introduction Vid" section on its detail page, above Project Overview. `sd-chat`
(a vertical Short) and `accessibility-view` (a standard 16:9 video) have one today.

⚠️ The home-page blurb in `ProjectsSection` hardcodes the featured count ("Five real-world
repositories…") — update that sentence whenever you flip a `featured` flag.

`color` is the card header wash (`"bg-primary/10"`), `accent` the rotating square
(`"bg-primary"`) — both raw Tailwind class strings, so they must exist in the scanned source to
survive purge.

Skills, certificates, and testimonials have **no data module** — they are arrays at the top of
their section components (see above).
