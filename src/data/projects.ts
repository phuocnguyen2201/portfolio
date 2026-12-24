/** Diagram drawn as four SVGs in public/architecture: `<name>-<wide|stacked>-<light|dark>.svg`. */
export interface ArchitectureDiagram {
  name: string;
  title: string;
  caption: string;
  alt: string;
  /** Pixel sizes [width, height] of each layout, so the page doesn't jump while it loads. */
  wide: [number, number];
  stacked: [number, number];
  /** The same information as text, for anyone who can't use the image. */
  text: Array<{ heading: string; items: string[] }>;
}

export interface Project {
  slug: string;
  title: string;
  type: "mobile" | "web" | "ai" | "experience" | "others";
  featured: boolean;
  description: string;
  details: string;
  repoUrl: string;
  tags: string[];
  techStack: string[];
  story: string;
  journey: Array<{ title: string; url: string; description: string }>;
  /** YouTube watch, youtu.be, or Shorts URL. Renders the "Introduction Vid" section when set. */
  introVideoUrl?: string;
  /** External write-up. Renders a "More about development journey" link under the Journey section. */
  journeyDocUrl?: string;
  /** Renders an architecture section after the technology stack. */
  architecture?: ArchitectureDiagram;
  /** Deployed app URL. Renders a button next to the repo link. */
  liveUrl?: string;
  /** Text for the liveUrl button. Defaults to "Live Demo". */
  liveLabel?: string;
  /** Own cover image (import or /public path). Without it, ProjectThumbnail falls back to the intro video still, then to the blueprint placeholder. */
  thumbnail?: string;
  color: string;
  accent: string;
}

export const projects: Project[] = [
  {
    slug: "sd-chat",
    featured: true,
    title: "SD Chat",
    type: "mobile",
    description: "A secure mobile messaging app with end-to-end encrypted messages and attachments, device pairing, and a zero-knowledge key backup vault.",
    details: "SD Chat is a React Native app built with Expo that prioritizes user privacy and security for internal-use only, approximately 15 users. It features end-to-end encryption for all messages, ensuring that only the sender and recipient can read the content. The app uses Supabase for realtime data synchronization, allowing for instant message delivery and updates across devices, integrates Expo Push Notifications to keep users informed of new messages even when the app is in the background.",
    repoUrl: "https://github.com/phuocnguyen2201/sd-chat",
    tags: [
      "React Native",
      "Expo",
      "Supabase",
      "E2E Encryption",
      "Key Vault",
      "Device Pairing",
      "Realtime",
      "Push Notifications",
      "Biometrics",
      "Maestro E2E",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "Supabase (Postgres + RLS, Realtime, Storage, Auth, Edge Functions)", "tweetnacl X25519 key exchange", "ChaCha20-Poly1305", "HKDF + scrypt (@noble/hashes)", "expo-secure-store", "expo-local-authentication", "Expo Push Notifications + Firebase Cloud Messaging", "Node/Fastify vault service in Docker on a Raspberry Pi", "Cloudflare Tunnel + Traefik", "gluestack v3 + NativeWind", "Jest + Maestro on GitHub Actions"],
    story: "It's all started when my dad send me his passport photo via messenger, but he mistakenly make it public like a post on Facebook, so everyone can see it. I was so scared and took almost an hour to instruct him to delete it. Secondly, the common sense about privacy and security is still very low in Vietnam, especially for the older generation. I want to build an app that can be used by my family and friends, so they can communicate without worrying about their privacy.",
    journey: [
      { title: "Cryptographic Protocols", url: "https://github.com/phuocnguyen2201/info-sec/blob/main/h5-Uryyb-Greb!.md", description: "I started with basic knowledge of cryptographic protocols, obtained through a security course in Haaga-Helia taught by Tero Karvinen here is his website: https://terokarvinen.com/. So, I understand the concepts of symmetric and asymmetric encryption, key exchange, hashing, encryption and decryption." },
      { title: "Choosing Technologies", url: "", description: "For the front-end I choose Expo React Native enable me to build for both Android and iOS but right now only android is available, back-end will be powered by Supabase they provide database, storage for images and documents, realtime for sending and receiving messages, edge function for Push Notification. For encryption, I will use symmetric-key cryptography, I will implement the encryption and decryption logic using the crypto library in JavaScript like ChaCha20-Poly1305 encryption, X25519 key pair generation and ECDH key exchange, expo-secure-store for secure local storage." },
      { title: "From one device to many: device pairing", url: "", description: "The app was first designed for a single device. Using more than one device meant redesigning key management, because the private key has to reach the new phone safely. The first answer was device pairing. Early versions put the private key directly in a QR code, which I removed. Now both phones confirm a 4-digit code in the same room, the server enforces the code and locks out repeated wrong guesses, and the key is handed over encrypted for that one session." },
      { title: "The key backup vault", url: "https://github.com/phuocnguyen2201/sd-chat/tree/main/sd-chat-vault", description: "Pairing does not help if every device is lost, so I built a second recovery path. The key is locked on the phone with a recovery passphrase that is separate from the login password, and only the ciphertext is uploaded to a vault running in Docker on a Raspberry Pi at home. The Pi is reachable only through a Cloudflare Tunnel limited to /backup/*, so no port is open on my network. The vault checks the Supabase login token itself, so it still works if Supabase is down. It never sees the passphrase or the key: if the passphrase is forgotten, nobody can open the backup, by design." },
      { title: "Security hardening", url: "", description: "I then went through the app looking for weak spots and fixed them one by one. The admin key had been bundled in earlier builds, where anyone could pull it out of the APK, so it was removed. Images and files are now encrypted before upload and stored under random names. Peer public keys are pinned on first use, and the app warns before trusting one that has changed. Keys from a QR scan or a backup are checked against the account's public key before they are saved. A hand-written key derivation was replaced with standard HKDF, and keys wrapped the old way still open." },
      { title: "Testing it like a real user", url: "https://github.com/phuocnguyen2201/sd-chat/tree/main/maestro", description: "Every feature has a Maestro flow: sign-up and email confirmation, sending messages, images and files, forwarding, editing, pairing-code lockout, and backing up and restoring a key. The flows run in GitHub Actions. Jest unit tests for the encryption and pairing code run first, so a broken unit test stops the build before the 45-minute end-to-end run starts." },
    ],
    introVideoUrl: "https://www.youtube.com/shorts/wdZc6gx3-5s",
    architecture: {
      name: "sd-chat",
      title: "Where data lives",
      caption: "The app encrypts message text and files before upload. Supabase runs the chat. The Raspberry Pi keeps only the key backup. Bucket and function names are made up.",
      alt: "Architecture diagram: the phone app exchanges encrypted files and messages with Supabase, and backs up a sealed identity key to a Raspberry Pi. Full text version below.",
      wide: [1032, 1111],
      stacked: [320, 3083],
      text: [
        { heading: "App (React Native + Expo, on the phone)", items: [
          "Essential: the identity private key, in the phone's secure storage. It opens everything else.",
          "Non-essential: conversation keys (unlocked again from the database copies), login session (stored encrypted; sign in again if lost), chat list cache (rebuilt when the app loads), and theme, PIN and fingerprint settings (set again on a new phone).",
        ] },
        { heading: "Supabase (cloud)", items: [
          "Storage, essential: chat images and chat files, both encrypted. Non-essential: profile pictures.",
          "Database, essential: messages (encrypted text), locked conversation keys (only members can unlock them), accounts and profiles, conversations and members, file records, and key backup settings (needed to open the Pi backup).",
          "Database, non-essential: reactions, notification and device list, and short-lived pairing requests.",
          "Each user can reach only their own chats. The server never holds an unlocked conversation key or identity key.",
          "Edge Functions, which store nothing: ring-bell notifies the recipient, hand-over passes a sealed key to a new device, and say-goodbye removes the account.",
        ] },
        { heading: "Raspberry Pi (on-premise key vault, optional for each user)", items: [
          "Requests pass through a secure tunnel (the only way in), a gateway that filters traffic, and a vault service that checks who is asking, then reach the local disk.",
          "Essential: the sealed identity key, which the Pi can't open. Non-essential: the login check cache, refreshed automatically.",
          "Users can make a new backup from any phone that still has the key.",
        ] },
        { heading: "How they connect", items: [
          "App and Storage: upload and download encrypted files.",
          "App and Database: read and write encrypted messages, with live updates.",
          "App to Edge Functions: call a function for pairing or account deletion.",
          "Database to Edge Functions to app: a new message triggers a push notification to the phone.",
          "App and Raspberry Pi: back up or recover the sealed identity key.",
        ] },
        { heading: "If the phone is lost", items: [
          "First, sign in on a new phone.",
          "Then get the identity key back: pair with another device, or fetch the Pi backup and enter the recovery passphrase.",
          "The identity key unlocks the conversation keys, which open the messages and files.",
        ] },
      ],
    },
    journeyDocUrl: "https://1drv.ms/w/c/9fc74dfd7527badf/IQAe85qGhsMwSr2-7GTH2h0XAUm4nsXpWxilO0iM7Jz0Svo?e=Kz9idj",
    color: "bg-primary/10",
    accent: "bg-primary",
  },
  {
    slug: "accessibility-scan",
    featured: true,
    type: "web",
    title: "A11y Site Scanner",
    description: "Scan a whole website for accessibility, SEO, performance and best-practice problems, page by page.",
    details: "A11y Site Scanner audits an entire website from a single URL. It crawls the site through its links and sitemap while respecting robots.txt, treating www and the bare domain as one site, and checks up to 800 pages. You choose what to check: accessibility against WCAG 2.0, 2.1 and 2.2 (levels A and AA) with severity ratings and fix guidance, nine on-page SEO checks (status, title and meta description length, H1, canonical, lang, viewport, image alt text), performance metrics plus sampled Lighthouse audits for Core Web Vitals, and Lighthouse best practices. Progress updates live and scans can be paused and resumed. The results dashboard shows average scores per category, the most common issues ranked by impact, and the pages that need attention, with search, filters and sorting on both desktop and mobile. Results are private to the account owner, and guests can run one smaller scan per hour.",
    repoUrl: "https://github.com/phuocnguyen2201/accessibility-scan",
    liveUrl: "https://accessibility-scan.netlify.app/",
    introVideoUrl: "https://www.youtube.com/watch?v=RAwaIlzf-SM",
    tags: [
      "Accessibility",
      "WCAG 2.2",
      "SEO",
      "Lighthouse",
      "Web Crawler",
      "Playwright",
      "Axe",
      "Next.js",
      "Supabase",
      "Raspberry Pi",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Recharts", "Zod", "Supabase (Auth + Postgres)", "Playwright + @axe-core/playwright", "Lighthouse", "robots-parser + sitemap parsing", "Docker workers on a Raspberry Pi 4", "Netlify"],
    story: "",
    journey: [],
    architecture: {
      name: "accessibility-scan",
      title: "Where data lives",
      caption: "People start a check in the browser, a Raspberry Pi does the checking, and nearly everything worth keeping sits in one cloud database. Solid arrows carry data; dashed arrows are notifications. Names of functions, services, files and data groups are made up.",
      alt: "Architecture diagram: the web app in the browser talks to Netlify and Supabase, and a Raspberry Pi does the checking. Almost all essential data is in the Supabase database. Full text version below.",
      wide: [1032, 1059],
      stacked: [320, 2818],
      text: [
        { heading: "User's browser (web app)", items: [
          "People enter a website address to start a check. Results are loaded when viewed, not saved here, and progress runs in the background.",
          "Essential: guest mode access. A guest's results can only be reopened in this browser.",
          "Non-essential: member sign-in (replaced by signing in again), preferences (colour theme and email choice), and report copies in the downloads folder (Excel, CSV and Markdown) and email inbox (PDF, Excel and Markdown).",
        ] },
        { heading: "Netlify (runs the web app; keeps no user data)", items: [
          "Functions: log-in signs people in and out, start-check adds a check to the queue, and make-report builds report downloads.",
          "Non-essential: app settings (limits and connections, which can be re-entered).",
        ] },
        { heading: "Supabase (the main store)", items: [
          "Database, essential: member accounts, the premium list (granted by hand), check history, detailed findings (issues, scores and audits), and personal markings (false alarms, exclusions and notes).",
          "Database, non-essential: the job queue, score totals (can be added up again from findings), and the guest limiter, which spaces out checks by guests.",
          "Services: results access shows people only their own results, live updates announces progress as it happens, and the sign-in service checks logins and sends account emails.",
        ] },
        { heading: "Raspberry Pi (does the checking; keeps nothing essential)", items: [
          "Page checkers test public websites and make reports. The usage dashboard shows totals, for the owner only.",
          "Local files, all non-essential: owner login (made again with one command), Pi settings (can be re-entered), and an activity log whose old entries are cleared by themselves.",
        ] },
        { heading: "Owner's browser (usage dashboard)", items: [
          "Non-essential: owner sign-in, replaced by signing in again.",
        ] },
        { heading: "How they connect", items: [
          "User's browser and Netlify, both ways: page views, sign-ins, new checks and downloads.",
          "Netlify and Supabase: sign-ins, new checks and markings go to Supabase; accounts and results come back.",
          "Supabase to the user's browser: their own results, plus notifications for live progress and for confirm-address and password-reset emails.",
          "Supabase and Raspberry Pi: jobs, markings and usage totals go to the Pi; findings, scores and progress come back.",
          "Raspberry Pi to the email service to the user: finished-report emails.",
          "Owner's browser and Raspberry Pi, both ways: owner sign-in, usage totals and usage downloads.",
        ] },
      ],
    },
    color: "bg-secondary/10",
    accent: "bg-secondary",
  },
  {
    slug: "accessibility-view",
    featured: true,
    type: "web",
    title: "Accessibility View",
    description: "A Figma plugin for WCAG contrast checks, color blindness simulation, and AI-assisted palette generation.",
    details: "Accessibility View is a Figma plugin designed to help designers create more inclusive and accessible designs. It provides tools for checking color contrast against WCAG guidelines, simulating various types of color blindness, and generating AI-assisted color palettes that meet accessibility standards. The plugin integrates with the Figma API to analyze design elements in real-time, offering actionable feedback and suggestions for improving accessibility. By incorporating this plugin into their workflow, designers can ensure that their creations are usable by a wider audience, including those with visual impairments.",
    repoUrl: "https://github.com/phuocnguyen2201/accessibility-view",
    liveUrl: "https://www.figma.com/community/plugin/1521971639933409779/accessibility-view",
    liveLabel: "Get the Plugin",
    tags: [
      "TypeScript",
      "Figma Plugin",
      "WCAG",
      "Contrast Analysis",
      "Color Blindness",
      "AI Palette",
      "Accessibility",
      "Design System",
      "Webpack",
      "UI Tools",
    ],
    techStack: ["TypeScript", "Figma Plugin API", "WCAG Guidelines", "Color Blindness Simulation", "AI Palette Generation"],
    story: "During the time I working as a QA, there is one particular task that overlapped with my other responsibilities, and I find it very easy to do, and it can be eliminated in early stage of desing instead of development stage. So, I decided to build a tool to be assist for designers.",
    journey: [
      { title: "Initial Concept", url: "https://en.wikipedia.org/wiki/Color_blindness", description: "The idea was born from the need to streamline the accessibility checking process in our design workflow." },
      { title: "Development", url: "https://stackoverflow.com/questions/635022/calculating-contrasting-colours-in-javascript", description: "I started by learning the Figma Plugin API and setting up a development environment.I dont have to worry much about the solution, there is a lot of existing solutions can find on the internet especially on stackoverflow. I implemented features incrementally, starting with color contrast checks, followed by color blindness simulation, and finally AI-assisted palette generation." },
    ],
    introVideoUrl: "https://www.youtube.com/watch?v=1rnFwTT6HdE",
    color: "bg-secondary/10",
    accent: "bg-secondary",
  },
  {
    slug: "playwright-showcase",
    featured: true,
    type: "web",
    title: "Playwright Showcase",
    description: "A compact test suite demonstrating E2E coverage for web apps, MFA flows, and accessibility checks.",
    details: "Playwright Showcase is a curated collection of end-to-end tests built with Playwright, designed to demonstrate best practices in web application testing. The suite includes tests for common user flows, multi-factor authentication (MFA) scenarios, and accessibility checks using Axe. Each test is crafted to be concise yet comprehensive, providing clear examples of how to structure tests for maintainability and reliability. The project serves as a reference for developers looking to implement robust testing strategies in their web applications, ensuring high-quality releases and improved user experience.",
    repoUrl: "https://github.com/phuocnguyen2201/playwright-showcase",
    tags: [
      "Playwright",
      "E2E",
      "Axe",
      "TypeScript",
      "MFA",
      "Automated Tests",
      "Browser",
      "CI-ready",
      "Accessibility",
      "Test Suites",
    ],
    techStack: ["Playwright", "TypeScript", "Axe Accessibility", "MFA Testing", "Cross-Browser"],
    story: "",
    journey: [],
    color: "bg-accent/20",
    accent: "bg-accent",
  },
  {
    type: "mobile",
    slug: "financial-management",
    featured: false,
    title: "Financial Management",
    description: "A bill scanner and expense tracker using OCR, Firebase, and visual analytics for spending insights.",
    details: "Financial Management is a React Native app that helps users track their expenses by scanning receipts using OCR technology. The app utilizes Tesseract OCR to extract text from receipt images, allowing users to quickly log their expenses without manual entry. Data is stored and synchronized in real-time using Firebase Realtime Database, ensuring that users can access their financial information across devices. The app also features visual analytics powered by Victory Charts, providing users with insights into their spending habits through interactive graphs and charts. This project showcases the integration of mobile development, OCR, cloud databases, and data visualization to create a practical financial tool.",
    repoUrl: "https://github.com/phuocnguyen2201/financial-management",
    tags: [
      "React Native",
      "OCR",
      "Firebase",
      "Analytics",
      "Receipt Scanner",
      "Expense Tracking",
      "AsyncStorage",
      "Data Visualizations",
      "Mobile Finance",
      "API Integration",
    ],
    techStack: ["React Native", "Tesseract OCR", "Firebase Realtime Database", "Victory Charts", "Mobile UX"],
    story: "",
    journey: [],
    color: "bg-primary/10",
    accent: "bg-primary",
  },
  {
    slug: "timewasting",
    featured: false,
    type: "web",
    title: "Time Wasting",
    description: "A browser party-game app for my friend group \u2014 share a 4-character room code, everyone joins from their phone, scores update live.",
    details: "Time Wasting (\"Game Night\" in the repo) is a mobile-first multiplayer game app my friends and I built for ourselves. You type your name, pick a game, and either create a room or join one with a 4-character code \u2014 no accounts, no installs, just a link in the group chat. Supabase handles the rooms, players, rounds, and answers, with Realtime pushing every join, guess, and score change to everyone's phone at once. Scoring runs in Postgres functions rather than the client, so nobody can fudge their own points, and a leave_room() function cleans up rooms atomically so two people leaving at the same time can't strand an empty room. It ships to GitHub Pages on every push to main.",
    repoUrl: "https://github.com/phuocnguyen2201/timewasting",
    liveUrl: "https://phuocnguyen2201.github.io/timewasting/",
    liveLabel: "Play the Game",
    tags: [
      "React",
      "Vite",
      "Supabase",
      "Realtime",
      "Multiplayer",
      "Room Codes",
      "Tailwind CSS",
      "Party Games",
      "Mobile-First",
      "GitHub Pages",
    ],
    techStack: ["React 19", "Vite", "Tailwind CSS v4", "React Router", "Supabase (Postgres + Realtime + RLS)", "Postgres functions for scoring and room cleanup", "GitHub Actions \u2192 GitHub Pages", "oxlint"],
    story: "My friends and I are spread out these days, and every hangout ended the same way \u2014 all of us in the same room, or the same call, quietly scrolling our own phones. So instead of looking for an app we all agreed on, we just started making the games we wanted to play. Someone drops a 4-character code in the group chat, everyone joins from whatever phone they're holding, and that's the whole setup. The name is honest about what it's for. When we get bored of a game, we add another one.",
    journey: [
      { title: "Make joining stupidly easy", url: "", description: "The first rule was that nobody should have to sign up for anything. If joining takes more than ten seconds, half the group loses interest. So it's a name, a 4-character room code, and you're in. The codes skip ambiguous characters like 0/O and 1/I, because reading a code out loud over a bad connection is exactly where that goes wrong." },
      { title: "Keeping everyone in sync", url: "https://supabase.com/docs/guides/realtime", description: "Supabase Realtime does the heavy lifting: rooms, players, rounds, and answers all live in Postgres, and everyone's screen subscribes to their room. The part I had to think hardest about was trust \u2014 scoring happens in a Postgres function instead of the browser, and rooms expire through a leave_room() function so two people quitting at once can't both assume someone else is still there." },
      { title: "Two games so far", url: "", description: "Guess the Word came first, with a masking system that reveals letters gradually, and What Is the Object followed. Each game is a self-contained folder with its own config and word list, so adding the next one is mostly writing the game, not rewiring the app." },
      { title: "Getting it in front of everyone", url: "https://phuocnguyen2201.github.io/timewasting/", description: "It deploys to GitHub Pages through GitHub Actions on every push to main. Two things needed care: the build has to pass the right base path, since a project site is served from /repo-name/ and not the root, and the workflow copies index.html to 404.html so that refreshing on a room URL doesn't hand you a GitHub 404 instead of the app." },
    ],
    introVideoUrl: "https://www.youtube.com/watch?v=VCxv5vj1Q2k",
    color: "bg-accent/10",
    accent: "bg-accent",
  },
  {
    "type": "experience",
    "slug": "power-of-branding-event-technical-crew",
    "featured": false,
    "title": "Power Of Branding (2024) - Event Technical Crew / AV Support",
    "description": "Provided technical and AV support for live events, including audio setup, projector configuration, and sound management.",
    "details": "Worked as part of the Event Technical Crew and AV Support team for Power Of Branding in 2024. Assisted with setup and installation of music and event equipment for live events, including laptops, projectors, microphones, and sound systems. Managed audio balancing and operated EQ Three and EQ Eight for sound optimization during events. Also supported equipment teardown after events and contributed to maintaining smooth technical operations throughout the event lifecycle.",
    "repoUrl": "https://www.instagram.com/powerofbrandinghh/",
    "tags": [
      "AV Support",
      "Event Technical Crew",
      "Live Events",
      "Sound Engineering",
      "Audio Balancing",
      "Projectors",
      "Microphones",
      "Stage Setup",
      "Equipment Management",
      "Technical Support"
    ],
    "techStack": [
      "EQ Three",
      "EQ Eight",
      "Audio Mixers",
      "Projectors",
      "Microphones",
      "Sound Systems",
      "Stage & Cable Management"
    ],
    "story": "",
    "journey": [],
    "color": "bg-primary/10",
    "accent": "bg-primary"
  },
  {
    "type": "experience",
    "slug": "community-club-room-booking-management",
    "featured": false,
    "title": "Community Club Room (Dec 2023 - Present) - Booking and Asset Management",
    "description": "Managed club room bookings, event equipment setup, and asset maintenance while supporting community events and activities.",
    "details": "Responsible for managing bookings and overseeing assets for the Community Club Room since December 2023. Assisted with the setup and operation of event equipment, including microphones, projectors, sound systems, billiard pools, ping pong tables, and board games. Handled equipment maintenance and ensured facilities were organized and event-ready. Also contributed as an event volunteer, supporting smooth coordination and community engagement activities.",
    "repoUrl": "",
    "tags": [
      "Booking Management",
      "Asset Management",
      "Community Events",
      "Event Support",
      "Sound System Setup",
      "Projector Setup",
      "Facility Operations",
      "Volunteer Work",
      "Equipment Maintenance",
      "Team Coordination"
    ],
    "techStack": [
      "Sound Systems",
      "Microphones",
      "Projectors",
      "Facility Management",
      "Asset Tracking",
      "Event Operations"
    ],
    "story": "",
    "journey": [],
    "color": "bg-primary/10",
    "accent": "bg-primary"
  },
];

/** Drawing-sheet letter for a project ("A" for the first entry, "B" for the second, …). */
export const projectPart = (slug: string): string => {
  const index = projects.findIndex((p) => p.slug === slug);
  return index < 0 ? "" : String.fromCharCode(65 + (index % 26));
};

export const projectTypeLabel: Record<Project["type"], string> = {
  mobile: "Mobile",
  web: "Web",
  ai: "AI",
  experience: "Experience",
  others: "Others",
};
