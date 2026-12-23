const ASSETS_BASE_URL = 'https://assets-stoodo.campuszoneghrce.workers.dev';

export function assetUrl(filename) {
  return `${ASSETS_BASE_URL}/${filename.replace(/^\/+/, '')}`;
}

export const PROFILE_IMAGE = assetUrl('hero.jpeg');

export const WORK_ITEMS = [
  {
    slug: 'attendance-buddy',
    title: 'Attendance Buddy — Privacy-First Client',
    description:
      'Zero-backend attendance tracker across Android (Capacitor APK) and Chrome/Edge MV3 extensions with single-fetch token wiping, Cloudflare Workers KV, and 36 node:test unit tests.',
    href: 'https://github.com/vinitghaturle/Attendance-buddy',
    image: assetUrl('attendance-buddy-cover.jpg'),
    still: true,
    caseStudy: {
      stamp: 'AB · MV3',
      lede: 'A zero-backend attendance tracker shipped for Android (APK) and Chrome/Edge MV3 extensions with strict host isolation and single-fetch auth-token wiping.',
      facts: [
        { label: 'Role', value: 'Creator & Maintainer' },
        { label: 'Stack', value: 'TypeScript, React 19, Capacitor' },
        { label: 'Extensions', value: 'Chrome & Edge MV3' },
        { label: 'Telemetry', value: 'Cloudflare Workers KV' },
        { label: 'Source', value: 'github.com/vinitghaturle/Attendance-buddy', href: 'https://github.com/vinitghaturle/Attendance-buddy' },
      ],
      note: 'Verified with 36 node:test unit tests and Biome static checks.',
      whyTitle: 'Why zero-backend & token wiping',
      whyParagraphs: [
        'Students want accurate bunk/attendance projections without handing over their college portal credentials to a third-party server.',
        'Attendance Buddy runs entirely on the client across Android and Chrome/Edge MV3 extensions, isolates portal hosts strictly, fetches attendance data once, and immediately wipes auth tokens from memory and storage.',
      ],
      metrics: [
        { label: 'Backend servers', value: '0', detail: 'Zero-backend client architecture for privacy' },
        { label: 'Test coverage', value: '36 tests', detail: 'node:test unit tests + Biome checks' },
      ],
      challengesTitle: 'Core engineering problems solved',
      challengesIntro: 'Balancing cross-platform delivery with strict credential hygiene.',
      challenges: [
        {
          title: 'Strict Host Isolation & Token Wiping',
          body: 'Scoped extension permissions strictly to the target portal host and wiped authentication tokens immediately after a single fetch.',
        },
        {
          title: 'Single Codebase, Multiple Targets',
          body: 'Shared React 19 + TypeScript projection logic across both the Capacitor Android APK and Chrome/Edge Manifest V3 extensions.',
        },
        {
          title: 'Lightweight Edge Telemetry',
          body: 'Integrated Cloudflare Workers KV telemetry without storing any user credentials or personal academic records.',
        },
      ],
      flowTitle: 'Client-side fetch & projection flow',
      flow: [
        { label: 'Isolated Portal Session' },
        { label: 'Single Fetch', key: true },
        { label: 'Immediate Token Wipe', key: true },
        { label: 'Projection Math' },
        { label: 'Local UI + Workers KV' },
      ],
      cardsTitle: 'Architecture highlights',
      cards: [
        {
          title: 'React 19 + TypeScript',
          body: 'Powers interactive attendance percentage and safe-to-skip/must-attend calculators.',
        },
        {
          title: 'Capacitor + MV3',
          body: 'Ships natively as an Android APK and as a Chromium/Edge browser extension.',
        },
        {
          title: '36 Unit Tests + Biome',
          body: 'Validates projection math edge cases using Node Test Runner (node:test) and Biome.',
        },
      ],
      logTitle: 'Technical breakdown',
      log: [
        { key: 'Platforms', value: 'Android APK (Capacitor) + Chrome/Edge Manifest V3 extensions' },
        { key: 'Security', value: 'Strict host isolation and single-fetch auth-token wiping' },
        { key: 'Telemetry', value: 'Cloudflare Workers KV' },
        { key: 'Testing', value: '36 unit tests authored with node:test + Biome checks' },
      ],
      outcomesTitle: 'Key takeaways',
      outcomes: [
        'Zero-backend client tooling builds immediate user trust when dealing with sensitive academic portals.',
        'Comprehensive unit tests on projection math prevent off-by-one rounding surprises.',
      ],
    },
  },
  {
    slug: 'stoodo-portfolio',
    title: 'stoOdo — Scroll-Driven Interactive Portfolio',
    description:
      '1440px scaled editorial & pixel-art portfolio built with React 18, GSAP, Motion, custom SVG section transitions, spring-physics magnetic typography, and liquid-glass UI.',
    href: 'https://github.com/vinitghaturle/stoOdo-portfolio',
    image: assetUrl('stoodo-portfolio-cover.jpg'),
    still: true,
    caseStudy: {
      stamp: 'ST · UI',
      lede: 'An editorial and pixel-art scroll-driven web portfolio featuring a proportionally scaled 1440px desktop artboard, spring-physics magnetic hero typography, and custom SVG section transitions.',
      facts: [
        { label: 'Role', value: 'Frontend & Motion Engineer' },
        { label: 'Stack', value: 'React 18, Vite, Tailwind CSS' },
        { label: 'Animation', value: 'GSAP, Motion, SVG Spring Physics' },
        { label: 'Typography', value: 'Bowlby One, Silkscreen, Gochi Hand, Karla' },
        { label: 'Source', value: 'github.com/vinitghaturle/stoOdo-portfolio', href: 'https://github.com/vinitghaturle/stoOdo-portfolio' },
      ],
      note: 'Designed around a "day-in-one-scroll" visual narrative with custom pixel art and paper-cut transitions.',
      whyTitle: 'Why a scaled artboard & physics-driven hero',
      whyParagraphs: [
        'Standard responsive grids often break carefully choreographed editorial compositions where SVG cutouts, character coordinates, and typography need to stay pixel-locked relative to each other.',
        'stoOdo solves this with a 1440px desktop artboard scaled dynamically via ResizeObserver, paired with a custom requestAnimationFrame spring-damper solver for per-letter magnetic stretch and jelly inertia in the hero SVG.',
      ],
      metrics: [
        { label: 'Desktop canvas', value: '1440px', detail: 'Proportionally scaled viewport via ResizeObserver' },
        { label: 'Motion stack', value: 'GSAP + Spring', detail: 'Custom stiffness/damping solver + SVG transitions' },
      ],
      challengesTitle: 'Core engineering problems solved',
      challengesIntro: 'Keeping intricate SVG choreography smooth and responsive across screen sizes.',
      challenges: [
        {
          title: 'Proportional 1440px Artboard Scaling',
          body: 'Implemented a ResizeObserver-driven scale wrapper on desktop while switching cleanly to a fluid mobile layout below 768px.',
        },
        {
          title: 'Spring-Physics Magnetic SVG Letters',
          body: 'Built a custom stiffness/damping integrator transforming pointer coordinates into SVG space via getScreenCTM().inverse() for per-letter jelly inertia.',
        },
        {
          title: 'Custom Pixel Art & Liquid-Glass UI',
          body: 'Crafted crisp-edges SVG components (PixelVinit, StoryWalker, Sunflower), a preloader sequence, custom cursor, and resizable liquid-glass navbar.',
        },
      ],
      flowTitle: 'Render & interaction pipeline',
      flow: [
        { label: 'Preloader Sequence' },
        { label: '1440px Scaled Canvas', key: true },
        { label: 'Spring-Physics Hero SVG', key: true },
        { label: 'SVG Section Transitions' },
        { label: 'Liquid-Glass Nav & Story' },
      ],
      cardsTitle: 'Architecture highlights',
      cards: [
        {
          title: 'Custom Spring Solver',
          body: 'Drives smooth 60fps per-letter translation, scale, and skew with reduced-motion fallbacks.',
        },
        {
          title: 'Modular Section Transitions',
          body: 'Dedicated SVG transition bridges (HeroSvg, AboutSvg, StorySvg, WorkSvg, ServicesSvg) connect each visual chapter.',
        },
        {
          title: 'Editorial + Pixel Aesthetic',
          body: 'Combines warm parchment (#F9F5E8) and midnight indigo (#12154A) palettes with Bowlby One, Silkscreen, and Karla.',
        },
      ],
      logTitle: 'Technical breakdown',
      log: [
        { key: 'Framework', value: 'React 18 + Vite + Tailwind CSS' },
        { key: 'Animation', value: 'GSAP, Motion, and custom rAF spring-damper physics' },
        { key: 'Layout', value: '1440px proportional desktop artboard + 768px mobile breakpoint' },
        { key: 'Visuals', value: 'Crisp-edges pixel-art SVGs, grain overlay, and liquid-glass navbar' },
      ],
      outcomesTitle: 'Key takeaways',
      outcomes: [
        'Transforming pointer coordinates into native SVG space keeps interactive typography accurate at any viewport scale.',
        'Respecting prefers-reduced-motion ensures expressive motion remains accessible.',
      ],
    },
  },
  {
    slug: 'nexus-crm',
    title: 'NEXUS CRM — Forum Operations & RBAC Tooling',
    description:
      'Architected across 23 normalized tables (React 19, TypeScript, Firebase Auth, Google Apps Script) with server-side ID-token RBAC, mutation audit logging, and automated emails.',
    href: 'https://github.com/vinitghaturle/NEXUS-CRM',
    image: assetUrl('nexus-crm-cover.jpg'),
    still: true,
    caseStudy: {
      stamp: 'NX · 23T',
      lede: 'An agile forum operations CRM architected across 23 normalized tables with server-side RBAC, mutation audit logging, and automated notifications.',
      facts: [
        { label: 'Role', value: 'Technical Team Lead' },
        { label: 'Stack', value: 'React 19, TypeScript' },
        { label: 'Auth & API', value: 'Firebase Auth · Apps Script' },
        { label: 'Schema', value: '23 normalized tables' },
        { label: 'Source', value: 'github.com/vinitghaturle/NEXUS-CRM', href: 'https://github.com/vinitghaturle/NEXUS-CRM' },
      ],
      note: 'Built for Nexus GHRCE to run cross-functional technical delivery and operations at near-zero hosting cost.',
      whyTitle: 'Why a serverless RBAC CRM',
      whyParagraphs: [
        'Student technical forums juggle members, tasks, events, approvals, and communications across scattered spreadsheets with zero access control or auditability.',
        'NEXUS CRM structures everything across 23 normalized tables behind a low-cost serverless API gateway, enforcing server-side role-based access control (RBAC) with Firebase ID-token verification and full mutation audit logs.',
      ],
      metrics: [
        { label: 'Data model', value: '23 tables', detail: 'Normalized relational schema for forum operations' },
        { label: 'Security', value: 'ID-Token RBAC', detail: 'Server-side verification + mutation audit logs' },
      ],
      challengesTitle: 'Core engineering problems solved',
      challengesIntro: 'Bringing enterprise-grade access control and auditability to a low-cost serverless stack.',
      challenges: [
        {
          title: '23-Table Normalized Schema',
          body: 'Designed a clean relational data model separating members, roles, tasks, events, and audit trails.',
        },
        {
          title: 'Server-Side RBAC & ID-Token Verification',
          body: 'Verified Firebase ID tokens on the server gateway before authorizing any read or write mutation.',
        },
        {
          title: 'Audit Logging & Automated Emails',
          body: 'Logged structured mutation records and triggered automated email notifications on state changes.',
        },
      ],
      flowTitle: 'Authorized mutation flow',
      flow: [
        { label: 'React 19 Client' },
        { label: 'Firebase ID Token', key: true },
        { label: 'Serverless RBAC Check', key: true },
        { label: '23-Table Store + Audit Log' },
        { label: 'Email Notification' },
      ],
      cardsTitle: 'Architecture highlights',
      cards: [
        {
          title: 'React 19 + TypeScript',
          body: 'Fast, type-safe operational dashboard for cross-functional forum leads.',
        },
        {
          title: 'Low-Cost Serverless Gateway',
          body: 'Google Apps Script + Firebase Auth deliver zero-maintenance operations tooling.',
        },
        {
          title: 'Structured Audit Trail',
          body: 'Every state mutation is attributed to a verified identity and timestamped.',
        },
      ],
      logTitle: 'Technical breakdown',
      log: [
        { key: 'Frontend', value: 'React 19, TypeScript' },
        { key: 'Auth', value: 'Firebase Auth with server-side ID-token verification' },
        { key: 'API Gateway', value: 'Google Apps Script serverless gateway' },
        { key: 'Schema', value: '23 normalized tables with structured mutation audit logging' },
        { key: 'Automation', value: 'Automated email notifications on workflow transitions' },
      ],
      outcomesTitle: 'Key takeaways',
      outcomes: [
        'Enforcing RBAC on the server gateway—never just the client—prevents privilege escalation.',
        'Structured mutation audit logs make multi-lead forum operations transparent and debuggable.',
      ],
    },
  },
  {
    slug: 'apexai',
    title: 'ApexAI — Hackathon Registration Platform',
    description:
      'Production hackathon platform built with Next.js, TypeScript, Supabase, and Firebase Admin serving 192 participants across 48 inter-college teams for GDGoC GHRCE.',
    href: 'https://apexai.gdgocghrce.in',
    image: assetUrl('apexai-cover.jpg'),
    still: true,
    caseStudy: {
      stamp: 'AA · 192',
      lede: 'A production hackathon registration and team management platform engineered for GDGoC GHRCE, serving 192 participants across 48 inter-college teams.',
      facts: [
        { label: 'Role', value: 'Lead Engineer (GDGoC)' },
        { label: 'Stack', value: 'Next.js, TypeScript' },
        { label: 'Backend', value: 'Supabase, Firebase Admin' },
        { label: 'Scale', value: '192 participants · 48 teams' },
        { label: 'Live', value: 'apexai.gdgocghrce.in', href: 'https://apexai.gdgocghrce.in' },
      ],
      note: 'Engineered and deployed during my tenure on the GDGoC GHRCE DSA & Technical Team (github.com/vinitghaturle/Apex-ai-hackathon).',
      whyTitle: 'Why a custom registration platform',
      whyParagraphs: [
        'Generic form tools break down when managing multi-member inter-college hackathon teams, duplicate checks, verification, and organizer-side review workflows.',
        'ApexAI provided a dedicated Next.js and TypeScript platform backed by Supabase and Firebase Admin, handling end-to-end registration for 48 teams cleanly.',
      ],
      metrics: [
        { label: 'Participants', value: '192', detail: 'Verified hackathon participants onboarded' },
        { label: 'Teams', value: '48 teams', detail: 'Inter-college teams managed in production' },
      ],
      challengesTitle: 'Core engineering problems solved',
      challengesIntro: 'Shipping reliable event infrastructure under tight campus deadlines.',
      challenges: [
        {
          title: 'Team-Aware Registration',
          body: 'Modeled team formation, member limits, and inter-college metadata cleanly in Supabase.',
        },
        {
          title: 'Secure Auth & Admin Operations',
          body: 'Paired Next.js API routes with Firebase Admin verification to protect organizer workflows.',
        },
        {
          title: 'Production Reliability',
          body: 'Handled peak registration spikes smoothly across 192 participants without manual spreadsheet reconciliation.',
        },
      ],
      flowTitle: 'Registration & verification flow',
      flow: [
        { label: 'Team Lead Sign-In' },
        { label: 'Firebase Admin Verify', key: true },
        { label: 'Supabase Persistence', key: true },
        { label: 'Organizer Review' },
        { label: 'Confirmed Roster' },
      ],
      cardsTitle: 'Architecture highlights',
      cards: [
        {
          title: 'Next.js + TypeScript',
          body: 'Full-stack type-safe registration pages and server endpoints.',
        },
        {
          title: 'Supabase PostgreSQL',
          body: 'Relational storage for teams, participants, and submission states.',
        },
        {
          title: 'Firebase Admin',
          body: 'Server-side token verification and role-gated administrative access.',
        },
      ],
      logTitle: 'Technical breakdown',
      log: [
        { key: 'Frontend', value: 'Next.js, TypeScript' },
        { key: 'Database', value: 'Supabase (PostgreSQL)' },
        { key: 'Auth', value: 'Firebase Admin SDK' },
        { key: 'Production', value: '192 participants across 48 inter-college teams (apexai.gdgocghrce.in)' },
      ],
      outcomesTitle: 'Key takeaways',
      outcomes: [
        'Relational team constraints in PostgreSQL prevent duplicate entries and malformed team rosters.',
        'Shipping custom internal event software eliminates hours of manual organizer triage.',
      ],
    },
  },
];

export const EXPERIENCE_AND_HIGHLIGHTS = [
  {
    title: 'GDGoC, GHRCE — Organizer & DSA/Tech Core',
    period: 'Aug 2025 – Present · Nagpur, India',
    body: 'Organizer (Sep 2026 – Present) leading chapter technical strategy, developer campaigns, and 9 Days of Coding 2.0 on HackerRank. Previously DSA & Technical Team Executive (Aug 2025 – Aug 2026): shipped ApexAI, ran Mastering DSA workshops, and served on the core organizing team for the SIH Grand Finale Nodal Center.',
  },
  {
    title: 'Nexus GHRCE — Technical Team Lead',
    period: 'Jul 2026 – Present · Nagpur, India',
    body: 'Lead cross-functional technical delivery and operations tooling in an agile forum environment. Architected NEXUS CRM across 23 normalized tables with server-side Firebase ID-token RBAC, structured mutation audit logging, and automated email notifications.',
  },
  {
    title: 'G. H. Raisoni College of Engineering (GHRCE)',
    period: 'Jan 2024 – Jun 2028 · CGPA: 9.23',
    body: 'B.Tech in Data Science. Strong foundation in Data Structures & Algorithms, Complexity Analysis, Object-Oriented Design, Operating Systems (Process & IPC Control), and Distributed Systems. Previously G.B.M.M. High School & Junior College — XII (HSC), 83.83% (2024).',
  },
  {
    title: 'Technical Stack, Competitive Programming & Certifications',
    period: 'Languages · Systems · Cloud & ML',
    body: 'C, C++, Python, TypeScript, JavaScript, SQL · FastAPI, Node.js, Express, FAISS, BM25, SQLAlchemy, PostgreSQL (Supabase), Firestore · React, Next.js, React Native (Expo), Vite, Capacitor, Chrome MV3 · AWS, GCP (Vertex AI), Cloudflare Workers KV, Docker, Pytest, YOLOv8 · Active on LeetCode, Codeforces & HackerRank; Google Cloud Fundamentals certified.',
  },
];

export const FOOTER_LINKS = [
  { label: 'vinitghaturle656@gmail.com', href: 'mailto:vinitghaturle656@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/vinitghaturle', external: true },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vinit-ghaturle-g6',
    external: true,
  },
  { label: 'LeetCode', href: 'https://leetcode.com/u/vinitghaturle', external: true },
  { label: '+91 7350497875', href: 'tel:+917350497875' },
];
