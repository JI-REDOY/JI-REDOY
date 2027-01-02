import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GITHUB_OWNER || "JI-REDOY";
const TOKEN = process.env.GITHUB_TOKEN || "";
const OUT_DIR = path.resolve(process.cwd(), "assets");
const PROJECTS_FILE = path.resolve(process.cwd(), "projects.json");
const README_FILE = path.resolve(process.cwd(), "README.md");
fs.mkdirSync(OUT_DIR, { recursive: true });

// =====================================================================
// v2 — Swiss Editorial Obsidian Studio Palette (Dark + Warm Paper Light)
// =====================================================================
const THEMES = {
  dark: {
    bg: "#070709",
    card: "#0D0D10",
    cardAlt: "#141418",
    border: "#25252C",
    borderSoft: "#1B1B21",
    gridLine: "#17171C",
    ink: "#F4F4F6",
    muted: "#9A9AA6",
    soft: "#666672",
    accent: "#10B981", // Quiet electric emerald
    accentDeep: "#065F46",
    accentSoft: "#0B241C",
    gold: "#E5C07B", // Champagne gold
    goldSoft: "#231E14",
    blue: "#7AA8F8",
    barBg: "#1A1A21",
    emptyCell: "#16161C",
    heat: ["#16161C", "#093B2C", "#0A6449", "#0E946B", "#10B981"],
    snakeHead: "#E5C07B",
    snakeAlt: "#CCA55E",
    snakeFlash: "#FFF1CE",
    eye: "#101014",
  },
  light: {
    bg: "#F5F5F7",
    card: "#FFFFFF",
    cardAlt: "#F8F8FA",
    border: "#E2E2E8",
    borderSoft: "#EFEFF3",
    gridLine: "#F1F1F5",
    ink: "#0B0B0F",
    muted: "#52525E",
    soft: "#7C7C8A",
    accent: "#047857",
    accentDeep: "#064E3B",
    accentSoft: "#E6F4EE",
    gold: "#A16207",
    goldSoft: "#FBF3E0",
    blue: "#1D4ED8",
    barBg: "#EBEBF0",
    emptyCell: "#ECECF1",
    heat: ["#ECECF1", "#B5E2CF", "#6BC7A2", "#1D9B6E", "#047857"],
    snakeHead: "#C27D0E",
    snakeAlt: "#A16207",
    snakeFlash: "#FDE68A",
    eye: "#FFFFFF",
  },
};

const NAV_LINKS = [
  { slug: "portfolio", label: "Portfolio", url: "https://md-jahirul-islam-redoy.vercel.app", accent: "accent", featured: true, icon: "globe" },
  { slug: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/ji-redoy", accent: "blue", icon: "in" },
  { slug: "email", label: "Email", url: "mailto:aridoy102536@gmail.com", accent: "gold", icon: "mail" },
  { slug: "whatsapp", label: "WhatsApp", url: "https://wa.me/8801535798573", accent: "accent", icon: "chat" },
  { slug: "facebook", label: "Facebook", url: "https://www.facebook.com/ji.redoy.25", accent: "blue", icon: "fb" },
  { slug: "bechedaw", label: "BecheDaw", url: "https://bechedaw.com", accent: "gold", featured: true, icon: "bag" },
  { slug: "fixlab", label: "FixLab", url: "https://fixlab.vercel.app", accent: "accent", featured: true, icon: "wrench" },
];

const MORE_BUILDS = [
  { slug: "speakstep", name: "SpeakStep AI", tag: "VOICE", url: "https://speakstep-one.vercel.app", accent: "accent" },
  { slug: "bazardor", name: "Bazar Dor", tag: "TRACKER", url: "https://daily-bazar-dor-peach.vercel.app", accent: "gold" },
  { slug: "fitlog", name: "FitLog", tag: "FITNESS", url: "https://fit-log-pi-three.vercel.app", accent: "accent" },
];

const STACK_ROWS = [
  {
    idx: "01",
    group: "FRONTEND",
    accent: "accent",
    items: [
      { label: "Next.js 16", dot: "#E4E4E7" },
      { label: "React 19", dot: "#61DAFB" },
      { label: "TypeScript", dot: "#3178C6" },
      { label: "Tailwind v4", dot: "#38BDF8" },
      { label: "JavaScript", dot: "#F0DB4F" },
      { label: "HTML / CSS", dot: "#E3623B" },
      { label: "Vite", dot: "#A78BFA" },
    ],
  },
  {
    idx: "02",
    group: "BACKEND",
    accent: "gold",
    items: [
      { label: "Node.js", dot: "#68A063" },
      { label: "Express 5", dot: "#A1A1AA" },
      { label: "MongoDB", dot: "#10B981" },
      { label: "Mongoose", dot: "#C85A4A" },
      { label: "BetterAuth", dot: "#E5C07B" },
      { label: "Socket.IO", dot: "#94A3B8" },
      { label: "Stripe", dot: "#635BFF" },
    ],
  },
  {
    idx: "03",
    group: "AI & CLOUD",
    accent: "accent",
    items: [
      { label: "Gemini AI", dot: "#10B981" },
      { label: "Groq LLM", dot: "#E5C07B" },
      { label: "REST APIs", dot: "#38BDF8" },
      { label: "Web Speech", dot: "#10B981" },
      { label: "PWA", dot: "#E5C07B" },
      { label: "Cloudinary", dot: "#60A5FA" },
      { label: "Vercel", dot: "#E4E4E7" },
    ],
  },
];

const LANG_COLORS = {
  TypeScript: "#3178C6",
  JavaScript: "#E5C07B",
  CSS: "#10B981",
  HTML: "#E3623B",
  Python: "#60A5FA",
  Java: "#C07A3D",
  "C++": "#818CF8",
  Shell: "#10B981",
};

const FALLBACK_DATA = {
  name: "MD JAHIRUL ISLAM REDOY",
  login: USERNAME,
  location: "Dhaka, Bangladesh",
  publicRepos: 45,
  totalContributions: 394,
  allTimeContributions: 533,
  commitsThisYear: 366,
  currentStreak: 3,
  longestStreak: 6,
  peakMonthCount: 218,
  peakMonthLabel: "DEC",
  languages: [
    { name: "TypeScript", pct: 80.7, color: "#3178C6" },
    { name: "JavaScript", pct: 15.1, color: "#E5C07B" },
    { name: "CSS", pct: 2.6, color: "#10B981" },
    { name: "HTML", pct: 1.6, color: "#E3623B" },
  ],
  monthlyCommits: [0, 0, 0, 0, 0, 0, 0, 0, 0, 74, 218, 25],
  monthLabels: ["F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D", "J"],
  dailyLast30: [
    12, 0, 8, 19, 4, 24, 15, 0, 11, 54, 18, 9, 6, 22, 14,
    0, 7, 16, 12, 8, 5, 0, 4, 13, 9, 11, 6, 18, 10, 15,
  ],
  calendarWeeks: [],
  source: "baseline",
};

function loadProjects() {
  return JSON.parse(fs.readFileSync(PROJECTS_FILE, "utf8"));
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function chipSlug(label, sub) {
  return `${label}-${sub || "code"}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getDhakaStamp() {
  const now = new Date();
  const datePart = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(now);
  const timePart = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  const year = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
  }).format(now);
  return { datePart, timePart, year };
}

function computeStreaks(days) {
  let longest = 0;
  let running = 0;
  for (const d of days) {
    if (d.contributionCount > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].contributionCount > 0) {
      current += 1;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }
  return { current, longest };
}

async function fetchLiveGitHubData() {
  if (!TOKEN) {
    console.log("[profile-studio] No GITHUB_TOKEN — using local snapshot baseline.");
    return FALLBACK_DATA;
  }

  const headers = {
    Authorization: `Bearer ${TOKEN}`,
    "Content-Type": "application/json",
    "User-Agent": "JI-REDOY-profile-studio-v2",
  };

  try {
    const query = `
      query($login: String!) {
        user(login: $login) {
          name
          login
          location
          repositories(ownerAffiliations: OWNER, isFork: false, first: 100, orderBy: { field: UPDATED_AT, direction: DESC }) {
            totalCount
            nodes {
              isPrivate
              languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
                edges { size node { name } }
              }
            }
          }
          contributionsCollection {
            contributionYears
            totalCommitContributions
            restrictedContributionsCount
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays { date contributionCount }
              }
            }
          }
        }
      }
    `;

    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({ query, variables: { login: USERNAME } }),
    });
    if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
    const json = await res.json();
    const u = json?.data?.user;
    if (!u) throw new Error("Missing user node");

    const allWeeks = u.contributionsCollection.contributionCalendar.weeks || [];
    const allDays = allWeeks.flatMap((w) => w.contributionDays);
    const { current, longest } = computeStreaks(allDays);

    // Fetch exact all-time contributions summing every contribution year
    const years = u.contributionsCollection.contributionYears || [];
    let allTimeContributions = u.contributionsCollection.contributionCalendar.totalContributions || 0;
    if (years.length > 0) {
      const yearFields = years
        .slice(0, 10)
        .map(
          (yr) =>
            `y${yr}: contributionsCollection(from: "${yr}-01-01T00:00:00Z", to: "${yr}-12-31T23:59:59Z") { contributionCalendar { totalContributions } }`
        )
        .join("\n");
      const yrRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers,
        body: JSON.stringify({
          query: `query($login: String!) { user(login: $login) { ${yearFields} } }`,
          variables: { login: USERNAME },
        }),
      });
      if (yrRes.ok) {
        const yrJson = await yrRes.json();
        const yrUser = yrJson?.data?.user || {};
        let sum = 0;
        for (const yr of years.slice(0, 10)) {
          sum += yrUser[`y${yr}`]?.contributionCalendar?.totalContributions || 0;
        }
        if (sum > allTimeContributions) allTimeContributions = sum;
      }
    }

    const monthMap = new Map();
    for (const d of allDays) {
      const ym = d.date.slice(0, 7);
      monthMap.set(ym, (monthMap.get(ym) || 0) + d.contributionCount);
    }
    const last12Entries = Array.from(monthMap.entries()).slice(-12);
    const shortM = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
    const fullM = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const monthlyCommits = last12Entries.map(([, val]) => val);
    const monthLabels = last12Entries.map(([ym]) => shortM[Number(ym.slice(5, 7)) - 1] || "?");
    let peakMonthCount = 0;
    let peakMonthLabel = "DEC";
    for (const [ym, val] of last12Entries) {
      if (val >= peakMonthCount) {
        peakMonthCount = val;
        peakMonthLabel = fullM[Number(ym.slice(5, 7)) - 1] || "DEC";
      }
    }

    const dailyLast30 = allDays.slice(-30).map((d) => d.contributionCount);

    const langBytes = new Map();
    for (const r of u.repositories.nodes || []) {
      if (r.isPrivate) continue;
      for (const edge of r.languages?.edges || []) {
        const name = edge?.node?.name;
        if (!name) continue;
        langBytes.set(name, (langBytes.get(name) || 0) + (edge.size || 0));
      }
    }
    const totalBytes = Array.from(langBytes.values()).reduce((a, b) => a + b, 0) || 1;
    const sortedLangs = Array.from(langBytes.entries()).sort((a, b) => b[1] - a[1]);
    const languages = sortedLangs.slice(0, 4).map(([name, size]) => ({
      name,
      pct: Number(((size / totalBytes) * 100).toFixed(1)),
      color: LANG_COLORS[name] || "#10B981",
    }));

    const total365 = u.contributionsCollection.contributionCalendar.totalContributions || 0;
    const commitsThisYear =
      (u.contributionsCollection.totalCommitContributions || 0) +
      (u.contributionsCollection.restrictedContributionsCount || 0);

    return {
      name: (u.name || FALLBACK_DATA.name).toUpperCase(),
      login: u.login || USERNAME,
      location: u.location || FALLBACK_DATA.location,
      publicRepos: u.repositories.totalCount || FALLBACK_DATA.publicRepos,
      totalContributions: total365,
      allTimeContributions,
      commitsThisYear: commitsThisYear || total365,
      currentStreak: current,
      longestStreak: longest,
      peakMonthCount,
      peakMonthLabel,
      languages: languages.length > 0 ? languages : FALLBACK_DATA.languages,
      monthlyCommits: monthlyCommits.length >= 6 ? monthlyCommits : FALLBACK_DATA.monthlyCommits,
      monthLabels: monthLabels.length >= 6 ? monthLabels : FALLBACK_DATA.monthLabels,
      dailyLast30: dailyLast30.length >= 14 ? dailyLast30 : FALLBACK_DATA.dailyLast30,
      calendarWeeks: allWeeks,
      source: "live",
    };
  } catch (err) {
    console.warn("[profile-studio] Live GraphQL fallback:", err.message);
    return FALLBACK_DATA;
  }
}

// =====================================================================
// 1. SWISS EDITORIAL MASTHEAD HERO (1200x344)
// =====================================================================
function renderHeroSvg(mode, data, stamp, projectsCount) {
  const t = THEMES[mode];
  const r = 64;
  const circ = 2 * Math.PI * r;
  const ratio = Math.min(1, data.totalContributions / Math.max(500, data.allTimeContributions || 500));
  const dash = (circ * ratio).toFixed(1);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="344" viewBox="0 0 1200 344" fill="none">
  <defs>
    <radialGradient id="spot-${mode}" cx="86%" cy="32%" r="54%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="${mode === "dark" ? "0.14" : "0.09"}"/>
      <stop offset="55%" stop-color="${t.gold}" stop-opacity="${mode === "dark" ? "0.05" : "0.03"}"/>
      <stop offset="100%" stop-color="${t.card}" stop-opacity="0"/>
    </radialGradient>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
      @keyframes livePulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      .pulse { animation: livePulse 2s ease-in-out infinite; }
    </style>
  </defs>

  <!-- Outer Frame -->
  <rect x="0.75" y="0.75" width="1198.5" height="342.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <rect x="1" y="1" width="1198" height="342" rx="18" fill="url(#spot-${mode})"/>

  <!-- Subtle Swiss Vertical Hairlines -->
  <line x1="828" y1="1" x2="828" y2="343" stroke="${t.borderSoft}" stroke-width="1"/>
  <line x1="1" y1="62" x2="1199" y2="62" stroke="${t.borderSoft}" stroke-width="1"/>
  <line x1="1" y1="280" x2="1199" y2="280" stroke="${t.borderSoft}" stroke-width="1"/>

  <!-- Top Utility Index Bar -->
  <rect x="42" y="21" width="22" height="22" rx="6" fill="${t.ink}"/>
  <text x="53" y="36" text-anchor="middle" fill="${t.card}" class="f-sans" font-size="11" font-weight="800">JI</text>
  <text x="76" y="36" fill="${t.muted}" class="f-mono" font-size="11.5" font-weight="600" letter-spacing="1.2">EDITION ${stamp.year}  ·  ${esc(data.location.toUpperCase())}</text>

  <circle cx="854" cy="31.5" r="4" fill="${t.accent}" class="pulse"/>
  <text x="867" y="35.5" fill="${t.accent}" class="f-mono" font-size="11" font-weight="700" letter-spacing="0.8">AVAILABLE FOR HIRE</text>
  <text x="1158" y="35.5" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="11">GITHUB/${esc(data.login)}</text>

  <!-- Main Editorial Headline -->
  <text x="42" y="138" fill="${t.ink}" class="f-sans" font-size="52" font-weight="800" letter-spacing="-2.4">MD JAHIRUL</text>
  <text x="42" y="196" fill="${t.ink}" class="f-sans" font-size="52" font-weight="800" letter-spacing="-2.4">ISLAM <tspan fill="${t.accent}">REDOY</tspan></text>
  <text x="44" y="236" fill="${t.muted}" class="f-sans" font-size="18.5" font-weight="500" letter-spacing="-0.2">Full-Stack Engineer crafting fast Next.js products, clean APIs &amp; practical AI.</text>

  <!-- Right Column: Architectural Telemetry Ring -->
  <text x="1014" y="96" text-anchor="middle" fill="${t.soft}" class="f-mono" font-size="10.5" letter-spacing="1.6">ALL-TIME ACTIVITY</text>
  <circle cx="1014" cy="176" r="${r}" stroke="${t.barBg}" stroke-width="10" fill="none"/>
  <circle cx="1014" cy="176" r="${r}" stroke="${t.accent}" stroke-width="10" stroke-linecap="round" fill="none" stroke-dasharray="${dash} ${circ.toFixed(1)}" transform="rotate(-90 1014 176)"/>
  <circle cx="1014" cy="176" r="49" stroke="${t.border}" stroke-width="1" stroke-dasharray="2 5" fill="none"/>
  <text x="1014" y="176" text-anchor="middle" fill="${t.ink}" class="f-sans" font-size="34" font-weight="800" letter-spacing="-1">${data.allTimeContributions.toLocaleString("en-US")}</text>
  <text x="1014" y="199" text-anchor="middle" fill="${t.gold}" class="f-mono" font-size="11" font-weight="700">ALL-TIME</text>
  <text x="1014" y="262" text-anchor="middle" fill="${t.muted}" class="f-mono" font-size="11">${data.totalContributions} LAST 365D  ·  ${data.currentStreak}D STREAK</text>

  <!-- Bottom Editorial Index Strip -->
  <text x="42" y="316" fill="${t.soft}" class="f-mono" font-size="11.5" letter-spacing="0.8">PRIMARY STACK</text>
  <text x="172" y="316" fill="${t.ink}" class="f-sans" font-size="13.5" font-weight="700">Next.js 16 · TypeScript · MongoDB · Gemini AI</text>

  <text x="854" y="316" fill="${t.soft}" class="f-mono" font-size="11.5">REPOS <tspan fill="${t.ink}" font-weight="700">${data.publicRepos}</tspan></text>
  <text x="980" y="316" fill="${t.soft}" class="f-mono" font-size="11.5">FLAGSHIPS <tspan fill="${t.gold}" font-weight="700">${projectsCount}</tspan></text>
  <text x="1158" y="316" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">${esc(stamp.datePart.toUpperCase())}</text>

  <!-- Swiss Corner Hairline Accents -->
  <path d="M18 18 H30 M18 18 V30" stroke="${t.gold}" stroke-width="1.5" opacity="0.55"/>
  <path d="M1182 326 H1170 M1182 326 V314" stroke="${t.accent}" stroke-width="1.5" opacity="0.55"/>
</svg>`;
}

// =====================================================================
// 2. SLEEK MONOCHROME NAV PILLS (7 items, zero shields.io)
// =====================================================================
function renderNavIcon(icon, color) {
  switch (icon) {
    case "globe":
      return `<circle cx="20" cy="20" r="6.2" stroke="${color}" stroke-width="1.4" fill="none"/><ellipse cx="20" cy="20" rx="2.8" ry="6.2" stroke="${color}" stroke-width="1.15" fill="none"/><line x1="13.8" y1="20" x2="26.2" y2="20" stroke="${color}" stroke-width="1.15"/>`;
    case "in":
      return `<rect x="13.8" y="13.8" width="12.4" height="12.4" rx="2.8" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="1.25"/><text x="20" y="23.4" text-anchor="middle" fill="${color}" font-family="-apple-system,Segoe UI,sans-serif" font-size="9" font-weight="800">in</text>`;
    case "mail":
      return `<rect x="13.5" y="15.2" width="13" height="9.6" rx="2" stroke="${color}" stroke-width="1.35" fill="none"/><path d="M14.2 16 L20 20.4 L25.8 16" stroke="${color}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    case "chat":
      return `<path d="M20 13.8 C16.3 13.8 13.6 16.3 13.6 19.5 C13.6 20.9 14.1 22.2 15 23.2 L14.2 26 L17.3 25 C18.1 25.3 19 25.4 20 25.4 C23.7 25.4 26.4 22.9 26.4 19.5 C26.4 16.3 23.7 13.8 20 13.8 Z" stroke="${color}" stroke-width="1.35" fill="none"/>`;
    case "fb":
      return `<circle cx="20" cy="20" r="6.2" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="1.25"/><text x="20.4" y="23.8" text-anchor="middle" fill="${color}" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800">f</text>`;
    case "bag":
      return `<rect x="14.2" y="17.2" width="11.6" height="8.8" rx="2" stroke="${color}" stroke-width="1.35" fill="none"/><path d="M17.2 17.2 V15.8 C17.2 14.3 18.4 13.3 20 13.3 C21.6 13.3 22.8 14.3 22.8 15.8 V17.2" stroke="${color}" stroke-width="1.35" fill="none"/>`;
    default:
      return `<circle cx="20" cy="20" r="5.8" stroke="${color}" stroke-width="1.35" fill="none"/><circle cx="20" cy="20" r="2" fill="${color}"/>`;
  }
}

function renderNavPillSvg(mode, item) {
  const t = THEMES[mode];
  const color = item.accent === "gold" ? t.gold : item.accent === "blue" ? t.blue : t.accent;
  const fillBg = item.featured
    ? item.accent === "gold"
      ? t.goldSoft
      : t.accentSoft
    : t.card;
  const w = 158;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40" viewBox="0 0 ${w} 40" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.7" y="0.7" width="${w - 1.4}" height="38.6" rx="10" fill="${fillBg}" stroke="${item.featured ? color : t.border}" stroke-opacity="${item.featured ? "0.45" : "1"}" stroke-width="1.2"/>
  ${renderNavIcon(item.icon, color)}
  <text x="34" y="24.5" fill="${t.ink}" class="f-sans" font-size="13.2" font-weight="700">${esc(item.label)}</text>
  <text x="${w - 13}" y="24" text-anchor="end" fill="${color}" class="f-mono" font-size="11.2">↗</text>
</svg>`;
}

// =====================================================================
// 3. OVERVIEW TELEMETRY PANEL (1200x268 — ZERO "0" BLANKS!)
// =====================================================================
function renderOverviewSvg(mode, data, projectsCount) {
  const t = THEMES[mode];

  // 4 strong KPI readouts separated cleanly by Swiss hairlines (NO nested boxes!)
  const kpis = [
    { k: "ALL-TIME CONTRIBS", v: data.allTimeContributions.toLocaleString("en-US"), sub: "Since account start", c: t.accent },
    { k: "LAST 365 DAYS", v: data.totalContributions.toLocaleString("en-US"), sub: `${data.commitsThisYear} commits`, c: t.ink },
    { k: "PEAK MONTH", v: `${data.peakMonthCount}`, sub: `${data.peakMonthLabel} sprint`, c: t.gold },
    { k: "PUBLIC REPOS", v: `${data.publicRepos}`, sub: `${projectsCount} flagship apps`, c: t.accent },
  ];
  const kpiSvg = kpis
    .map((m, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 36 + col * 244;
      const y = 84 + row * 94;
      return `
      <text x="${x}" y="${y}" fill="${t.soft}" class="f-mono" font-size="10.2" font-weight="700" letter-spacing="0.9">${esc(m.k)}</text>
      <text x="${x}" y="${y + 38}" fill="${m.c}" class="f-sans" font-size="36" font-weight="800" letter-spacing="-1.4">${esc(m.v)}</text>
      <text x="${x}" y="${y + 57}" fill="${t.muted}" class="f-sans" font-size="12">${esc(m.sub)}</text>`;
    })
    .join("\n");

  // Clean Donut Language Arc
  const dcx = 640;
  const dcy = 166;
  const dr = 52;
  const dCirc = 2 * Math.PI * dr;
  let offsetAcc = 0;
  const totalPct = data.languages.reduce((s, l) => s + l.pct, 0) || 100;
  const donutSegs = data.languages
    .slice(0, 4)
    .map((l) => {
      const len = Math.max(4, (l.pct / totalPct) * dCirc);
      const seg = `<circle cx="${dcx}" cy="${dcy}" r="${dr}" fill="none" stroke="${l.color}" stroke-width="11" stroke-dasharray="${(len - 2).toFixed(1)} ${dCirc.toFixed(1)}" stroke-dashoffset="${(-offsetAcc).toFixed(1)}" transform="rotate(-90 ${dcx} ${dcy})"/>`;
      offsetAcc += len;
      return seg;
    })
    .join("\n");

  const legend = data.languages
    .slice(0, 4)
    .map((l, idx) => {
      const ly = 128 + idx * 27;
      return `
      <circle cx="722" cy="${ly - 4}" r="4" fill="${l.color}"/>
      <text x="734" y="${ly}" fill="${t.ink}" class="f-sans" font-size="12.5" font-weight="600">${esc(l.name)}</text>
      <text x="862" y="${ly}" text-anchor="end" fill="${t.muted}" class="f-mono" font-size="11.5">${l.pct}%</text>`;
    })
    .join("\n");

  // Sleek thin tick sparkline for 12-month cadence
  const maxM = Math.max(1, ...data.monthlyCommits);
  const bars = data.monthlyCommits
    .slice(-12)
    .map((val, idx) => {
      const bx = 918 + idx * 21;
      const h = val === 0 ? 4 : Math.max(10, Math.round((val / maxM) * 96));
      const by = 204 - h;
      const isPeak = val === maxM && val > 0;
      return `
      <rect x="${bx}" y="108" width="8" height="96" rx="4" fill="${t.barBg}"/>
      <rect x="${bx}" y="${by}" width="8" height="${h}" rx="4" fill="${isPeak ? t.gold : val > 0 ? t.accent : t.border}"/>
      <text x="${bx + 4}" y="222" text-anchor="middle" fill="${isPeak ? t.gold : t.soft}" class="f-mono" font-size="9.5">${esc(data.monthLabels[idx] || "")}</text>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="262" viewBox="0 0 1200 262" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="1198.5" height="260.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <line x1="1" y1="52" x2="1199" y2="52" stroke="${t.borderSoft}"/>
  <line x1="544" y1="52" x2="544" y2="261" stroke="${t.borderSoft}"/>
  <line x1="890" y1="52" x2="890" y2="261" stroke="${t.borderSoft}"/>
  <line x1="36" y1="158" x2="516" y2="158" stroke="${t.borderSoft}"/>

  <!-- Header -->
  <text x="36" y="32" fill="${t.ink}" class="f-mono" font-size="11.5" font-weight="700" letter-spacing="1.4">01 / ENGINEERING TELEMETRY</text>
  <text x="1164" y="32" text-anchor="end" fill="${t.accent}" class="f-mono" font-size="10.5">${data.source === "live" ? "LIVE GITHUB GRAPHQL SYNC" : "LOCAL SNAPSHOT · ACTIONS AUTO-SYNCS"}</text>

  ${kpiSvg}

  <!-- Middle: Language Donut -->
  <text x="574" y="84" fill="${t.soft}" class="f-mono" font-size="10.2" font-weight="700" letter-spacing="0.9">CODE VOLUME</text>
  <circle cx="${dcx}" cy="${dcy}" r="${dr}" fill="none" stroke="${t.barBg}" stroke-width="11"/>
  ${donutSegs}
  <text x="${dcx}" y="${dcy + 2}" text-anchor="middle" fill="${t.ink}" class="f-sans" font-size="19" font-weight="800">${Math.round(data.languages[0]?.pct || 0)}%</text>
  <text x="${dcx}" y="${dcy + 18}" text-anchor="middle" fill="${t.soft}" class="f-mono" font-size="9">${esc((data.languages[0]?.name || "TS").toUpperCase())}</text>
  ${legend}

  <!-- Right: 12-Month Vertical Tick Cadence -->
  <text x="918" y="84" fill="${t.soft}" class="f-mono" font-size="10.2" font-weight="700" letter-spacing="0.9">12-MONTH CADENCE</text>
  <text x="1164" y="84" text-anchor="end" fill="${t.gold}" class="f-mono" font-size="10.2" font-weight="700">PEAK ${data.peakMonthCount}</text>
  ${bars}
</svg>`;
}

// =====================================================================
// 4. EDITORIAL NUMBERED PROJECT CARDS (588x156 — auto from projects.json)
// =====================================================================
function renderSingleProjectCardSvg(mode, p, index) {
  const t = THEMES[mode];
  const isGold = p.accent === "warm" || p.accent === "gold";
  const accent = isGold ? t.gold : t.accent;
  const accentBg = isGold ? t.goldSoft : t.accentSoft;
  const num = String(index + 1).padStart(2, "0");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="588" height="156" viewBox="0 0 588 156" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="586.5" height="154.5" rx="16" fill="${t.card}" stroke="${t.border}" stroke-width="1.4"/>
  <!-- Quiet top hairline accent -->
  <rect x="26" y="0.75" width="68" height="3" rx="1.5" fill="${accent}"/>

  <!-- Index + Tag -->
  <text x="26" y="34" fill="${t.soft}" class="f-mono" font-size="11.5" font-weight="700" letter-spacing="1.2">${num} /</text>
  <rect x="434" y="18" width="128" height="22" rx="11" fill="${accentBg}"/>
  <text x="498" y="32.5" text-anchor="middle" fill="${accent}" class="f-mono" font-size="9.5" font-weight="700">${esc(p.tag)}</text>

  <!-- Title + Desc -->
  <text x="26" y="70" fill="${t.ink}" class="f-sans" font-size="24" font-weight="800" letter-spacing="-0.6">${esc(p.name)}</text>
  <text x="26" y="96" fill="${t.muted}" class="f-sans" font-size="13.5">${esc(p.desc)}</text>

  <!-- Footer Hairline -->
  <line x1="26" y1="114" x2="562" y2="114" stroke="${t.borderSoft}"/>
  <text x="26" y="137" fill="${t.soft}" class="f-mono" font-size="11.2">${esc(p.stack)}</text>
  <text x="562" y="137" text-anchor="end" fill="${accent}" class="f-mono" font-size="11.5" font-weight="700">${esc(p.host)} ↗</text>
</svg>`;
}

function renderRepoChipSvg(mode, link) {
  const t = THEMES[mode];
  const isGold = (link.color || "").toUpperCase().includes("F59B4C") || (link.color || "").toUpperCase().includes("E5C07B");
  const accent = isGold ? t.gold : t.accent;
  const subLabel = link.sub === "Source" ? "Code" : link.sub || "Code";
  const text = `${link.label} · ${subLabel}`;
  const w = Math.max(108, Math.round(text.length * 7.1 + 42));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="30" viewBox="0 0 ${w} 30" fill="none">
  <defs>
    <style>
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.6" y="0.6" width="${w - 1.2}" height="28.8" rx="9" fill="${t.cardAlt}" stroke="${t.border}" stroke-width="1.2"/>
  <circle cx="14" cy="15" r="3" fill="${accent}"/>
  <text x="24" y="19" fill="${t.ink}" class="f-mono" font-size="11" font-weight="600">${esc(link.label)} <tspan fill="${t.soft}">·</tspan> <tspan fill="${accent}">${esc(subLabel)}</tspan></text>
  <text x="${w - 11}" y="19" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">↗</text>
</svg>`;
}

function renderMoreBuildSvg(mode, item) {
  const t = THEMES[mode];
  const accent = item.accent === "gold" ? t.gold : t.accent;
  const accentBg = item.accent === "gold" ? t.goldSoft : t.accentSoft;
  const w = 224;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="38" viewBox="0 0 ${w} 38" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.6" y="0.6" width="${w - 1.2}" height="36.8" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1.2"/>
  <text x="16" y="23.5" fill="${t.ink}" class="f-sans" font-size="13" font-weight="700">${esc(item.name)}</text>
  <rect x="${w - 86}" y="10" width="58" height="18" rx="9" fill="${accentBg}"/>
  <text x="${w - 57}" y="22.2" text-anchor="middle" fill="${accent}" class="f-mono" font-size="8.6" font-weight="700">${esc(item.tag)}</text>
  <text x="${w - 12}" y="23" text-anchor="end" fill="${accent}" class="f-mono" font-size="11">↗</text>
</svg>`;
}

// =====================================================================
// 5. SWISS SPEC-SHEET TECH STACK (1200x226 — crisp hairline rows!)
// =====================================================================
function renderStackSpecSvg(mode) {
  const t = THEMES[mode];
  const rows = STACK_ROWS.map((row, rIdx) => {
    const ry = 52 + rIdx * 58;
    const accent = row.accent === "gold" ? t.gold : t.accent;
    const chips = row.items
      .map((item, idx) => {
        const cx = 240 + idx * 134;
        const dotColor =
          mode === "light" && (item.dot === "#E4E4E7" || item.dot === "#A1A1AA")
            ? "#18181B"
            : item.dot;
        return `<rect x="${cx}" y="${ry + 14}" width="124" height="30" rx="8" fill="${t.cardAlt}" stroke="${t.border}"/>
        <circle cx="${cx + 14}" cy="${ry + 29}" r="3.6" fill="${dotColor}"/>
        <text x="${cx + 25}" y="${ry + 33}" fill="${t.ink}" class="f-sans" font-size="11.5" font-weight="600">${esc(item.label)}</text>`;
      })
      .join("\n      ");

    return `
    ${rIdx > 0 ? `<line x1="36" y1="${ry}" x2="1164" y2="${ry}" stroke="${t.borderSoft}"/>` : ""}
    <text x="36" y="${ry + 33}" fill="${accent}" class="f-mono" font-size="11" font-weight="700">${row.idx}</text>
    <text x="66" y="${ry + 33}" fill="${t.muted}" class="f-mono" font-size="11.5" font-weight="700" letter-spacing="1">${esc(row.group)}</text>
    ${chips}`;
  }).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="226" viewBox="0 0 1200 226" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="224.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <line x1="1" y1="52" x2="1199" y2="52" stroke="${t.borderSoft}"/>
  <text x="36" y="32" fill="${t.ink}" class="f-mono" font-size="11.5" font-weight="700" letter-spacing="1.4">03 / TECHNICAL SPECIFICATION</text>
  <text x="1164" y="32" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">PRODUCTION STACK</text>
  ${rows}
</svg>`;
}

// =====================================================================
// 6. 30-DAY VELOCITY PULSE (1200x208)
// =====================================================================
function renderActivitySvg(mode, data) {
  const t = THEMES[mode];
  const vals = data.dailyLast30;
  const maxV = Math.max(2, ...vals);
  const left = 46;
  const width = 1108;
  const top = 74;
  const height = 94;

  const pts = vals.map((v, i) => {
    const x = left + (i / Math.max(1, vals.length - 1)) * width;
    const y = top + height - (v / maxV) * (height - 8);
    return { x, y, v };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${top + height} L ${pts[0].x.toFixed(1)} ${top + height} Z`;
  const sum30 = vals.reduce((a, b) => a + b, 0);
  const active30 = vals.filter((v) => v > 0).length;

  const dots = pts
    .map((p) =>
      p.v === maxV
        ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.8" fill="${t.gold}" stroke="${t.card}" stroke-width="2"/>`
        : p.v > 0
          ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="2.8" fill="${t.accent}"/>`
          : ""
    )
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="208" viewBox="0 0 1200 208" fill="none">
  <defs>
    <linearGradient id="actAreaV2-${mode}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.01"/>
    </linearGradient>
    <style>
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="206.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <line x1="1" y1="52" x2="1199" y2="52" stroke="${t.borderSoft}"/>
  <text x="36" y="32" fill="${t.ink}" class="f-mono" font-size="11.5" font-weight="700" letter-spacing="1.4">04 / 30-DAY VELOCITY PULSE</text>
  <text x="1164" y="32" text-anchor="end" fill="${t.accent}" class="f-mono" font-size="10.8" font-weight="700">${sum30} CONTRIBS  ·  ${active30}/30 ACTIVE DAYS</text>
  <line x1="${left}" y1="${top}" x2="${left + width}" y2="${top}" stroke="${t.gridLine}" stroke-dasharray="3 6"/>
  <line x1="${left}" y1="${top + height / 2}" x2="${left + width}" y2="${top + height / 2}" stroke="${t.gridLine}" stroke-dasharray="3 6"/>
  <line x1="${left}" y1="${top + height}" x2="${left + width}" y2="${top + height}" stroke="${t.border}"/>
  <path d="${areaD}" fill="url(#actAreaV2-${mode})"/>
  <path d="${lineD}" fill="none" stroke="${t.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  ${dots}
  <text x="${left}" y="191" fill="${t.soft}" class="f-mono" font-size="10">30 DAYS AGO</text>
  <text x="600" y="191" text-anchor="middle" fill="${t.soft}" class="f-mono" font-size="10">DAILY OUTPUT</text>
  <text x="${left + width}" y="191" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10">TODAY</text>
</svg>`;
}

// =====================================================================
// 7. 365-DAY CONTRIBUTION MATRIX + REAL EATING & GROWING GOLD SNAKE
// =====================================================================
function buildFallbackCalendarWeeks() {
  const weeks = [];
  const start = new Date();
  start.setDate(start.getDate() - 53 * 7);
  for (let w = 0; w < 53; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(start.getTime() + (w * 7 + d) * 86400000);
      const iso = dt.toISOString().slice(0, 10);
      const wave = (w * 3 + d * 5) % 11;
      const count = w > 48 ? (wave % 6) + 1 : wave < 5 ? 0 : wave % 5;
      days.push({ date: iso, contributionCount: count });
    }
    weeks.push({ contributionDays: days });
  }
  return weeks;
}

function buildEatingSnakeTour(weeks, cols) {
  const activeMap = new Map();
  for (let w = 0; w < cols; w++) {
    const days = weeks[w]?.contributionDays || [];
    for (let d = 0; d < days.length && d < 7; d++) {
      if ((days[d].contributionCount || 0) > 0) {
        activeMap.set(`${w},${d}`, { w, d });
      }
    }
  }
  const totalActive = activeMap.size;
  if (totalActive === 0) {
    const patrol = [];
    for (let w = 0; w < cols; w++) patrol.push({ w, d: 3 });
    return { steps: patrol, eatStepByKey: new Map(), eatenAtStep: patrol.map(() => 0), totalActive: 0 };
  }

  const sorted = Array.from(activeMap.values()).sort((a, b) => a.w - b.w || a.d - b.d);
  let cur = { w: sorted[0].w, d: sorted[0].d };
  const remaining = new Map(activeMap);
  const steps = [{ w: cur.w, d: cur.d }];
  const eatStepByKey = new Map();
  const eatenAtStep = [];

  const markEat = (w, d, stepIdx) => {
    const key = `${w},${d}`;
    if (remaining.has(key)) {
      remaining.delete(key);
      eatStepByKey.set(key, stepIdx);
    }
  };

  markEat(cur.w, cur.d, 0);
  eatenAtStep.push(eatStepByKey.size);

  while (remaining.size > 0) {
    let best = null;
    let bestDist = Infinity;
    for (const cell of remaining.values()) {
      const dist = Math.abs(cell.w - cur.w) + Math.abs(cell.d - cur.d);
      if (dist < bestDist) {
        bestDist = dist;
        best = cell;
      }
    }
    if (!best) break;
    while (cur.w !== best.w) {
      cur = { w: cur.w + (best.w > cur.w ? 1 : -1), d: cur.d };
      const idx = steps.length;
      steps.push(cur);
      markEat(cur.w, cur.d, idx);
      eatenAtStep.push(eatStepByKey.size);
    }
    while (cur.d !== best.d) {
      cur = { w: cur.w, d: cur.d + (best.d > cur.d ? 1 : -1) };
      const idx = steps.length;
      steps.push(cur);
      markEat(cur.w, cur.d, idx);
      eatenAtStep.push(eatStepByKey.size);
    }
  }
  return { steps, eatStepByKey, eatenAtStep, totalActive };
}

function renderContributionsCardSvg(mode, data) {
  const t = THEMES[mode];
  const levels = t.heat;
  const weeks =
    Array.isArray(data.calendarWeeks) && data.calendarWeeks.length >= 40
      ? data.calendarWeeks.slice(-53)
      : buildFallbackCalendarWeeks();

  const cols = weeks.length;
  const cell = 16;
  const gap = 4;
  const step = cell + gap;
  const gridW = cols * step - gap;
  const gx = Math.round((1200 - gridW + 32) / 2);
  const gy = 92;
  const gridH = 7 * step - gap;

  const flatDays = weeks.flatMap((w) => w.contributionDays || []);
  const maxCount = Math.max(4, ...flatDays.map((d) => d.contributionCount || 0));
  const activeDays = flatDays.filter((d) => (d.contributionCount || 0) > 0).length;
  const peakDay = Math.max(0, ...flatDays.map((d) => d.contributionCount || 0));
  const avgWeek = Math.round(data.totalContributions / Math.max(1, cols));

  const getLevel = (c) => {
    if (!c || c <= 0) return 0;
    const ratio = c / maxCount;
    if (ratio <= 0.25) return 1;
    if (ratio <= 0.5) return 2;
    if (ratio <= 0.75) return 3;
    return 4;
  };

  const tour = buildEatingSnakeTour(weeks, cols);
  const numSteps = Math.max(1, tour.steps.length - 1);
  const PLAY_END = 0.88;
  const RESET_AT = 0.965;
  const DUR = Math.max(14, Math.min(28, Math.round(tour.steps.length * 0.145)));
  const fmtT = (v) => Math.max(0, Math.min(1, v)).toFixed(4);

  const rects = [];
  for (let w = 0; w < cols; w++) {
    const days = weeks[w].contributionDays || [];
    for (let d = 0; d < days.length && d < 7; d++) {
      const lvl = getLevel(days[d].contributionCount || 0);
      const x = gx + w * step;
      const y = gy + d * step;
      const eatIdx = tour.eatStepByKey.get(`${w},${d}`);
      if (lvl === 0 || eatIdx === undefined) {
        rects.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4" fill="${levels[lvl]}" />`);
      } else {
        const tEat = Math.max(0.001, (eatIdx / numSteps) * PLAY_END);
        const tPre = Math.max(0.0005, tEat - 0.0005);
        const tFlash = Math.min(PLAY_END + 0.015, tEat + 0.012);
        const tEmpty = Math.min(RESET_AT - 0.005, tFlash + 0.016);
        rects.push(
          `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4" fill="${levels[lvl]}">` +
            `<animate attributeName="fill" calcMode="discrete" values="${levels[lvl]};${levels[lvl]};${t.snakeFlash};${levels[0]};${levels[0]};${levels[lvl]}" keyTimes="0;${fmtT(tPre)};${fmtT(tEat)};${fmtT(tEmpty)};${fmtT(RESET_AT)};1" dur="${DUR}s" repeatCount="indefinite" />` +
            `</rect>`
        );
      }
    }
  }

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthLabels = [];
  let lastMonth = -1;
  for (let w = 0; w < cols; w++) {
    const firstDate = weeks[w]?.contributionDays?.[0]?.date;
    if (!firstDate) continue;
    const m = Number(firstDate.slice(5, 7)) - 1;
    if (m !== lastMonth && m >= 0 && m < 12) {
      if (w === 0 || w > 1) {
        const x = gx + w * step;
        if (x < gx + gridW - 22) {
          monthLabels.push(`<text x="${x}" y="${gy - 12}" fill="${t.soft}" class="f-mono" font-size="10">${monthNames[m]}</text>`);
        }
      }
      lastMonth = m;
    }
  }

  const MAX_SEG = 14;
  const startLen = 2;
  const baseKeys = tour.steps.map((_, idx) => fmtT((idx / numSteps) * PLAY_END));
  const fullKeyTimes = [...baseKeys, fmtT(RESET_AT), "1"].join(";");

  const snakeSegments = [];
  for (let s = MAX_SEG - 1; s >= 0; s--) {
    const isHead = s === 0;
    const size = isHead ? 15.5 : Math.max(9.5, 14.5 - s * 0.36);
    const half = (size / 2).toFixed(2);
    const rx = Math.max(2.6, size * 0.32).toFixed(2);
    const segOpacity = isHead ? 1 : Number(Math.max(0.45, 0.96 - s * 0.038).toFixed(2));
    const segFill = isHead ? t.snakeHead : s % 2 === 0 ? t.snakeHead : t.snakeAlt;

    const coords = tour.steps.map((_, idx) => {
      const target = tour.steps[Math.max(0, idx - s)];
      return `${gx + target.w * step + cell / 2},${gy + target.d * step + cell / 2}`;
    });
    const translateVals = [...coords, coords[coords.length - 1], coords[0]].join(";");

    let opacityAnim = "";
    let initOpacity = segOpacity;
    if (s >= startLen && tour.totalActive > 0) {
      initOpacity = 0;
      const neededEats = Math.max(1, Math.round(((s - startLen + 1) / (MAX_SEG - startLen)) * tour.totalActive * 0.92));
      const unlockIdx = tour.eatenAtStep.findIndex((cnt) => cnt >= neededEats);
      const tUnlock = Math.max(0.001, unlockIdx === -1 ? PLAY_END : (unlockIdx / numSteps) * PLAY_END);
      opacityAnim = `<animate attributeName="opacity" calcMode="discrete" values="0;${segOpacity};${segOpacity};0" keyTimes="0;${fmtT(tUnlock)};${fmtT(RESET_AT)};1" dur="${DUR}s" repeatCount="indefinite" />`;
    }

    const headDecor = isHead
      ? `<rect x="-9.5" y="-9.5" width="19" height="19" rx="6" fill="${t.snakeHead}" opacity="0.25"/>` +
        `<rect x="${-half}" y="${-half}" width="${size}" height="${size}" rx="${rx}" fill="${segFill}" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="0.9"/>` +
        `<circle cx="-3" cy="-2.2" r="1.4" fill="${t.eye}"/>` +
        `<circle cx="3" cy="-2.2" r="1.4" fill="${t.eye}"/>`
      : `<rect x="${-half}" y="${-half}" width="${size}" height="${size}" rx="${rx}" fill="${segFill}" />`;

    snakeSegments.push(
      `<g opacity="${initOpacity}">` +
        headDecor +
        opacityAnim +
        `<animateTransform attributeName="transform" type="translate" calcMode="linear" values="${translateVals}" keyTimes="${fullKeyTimes}" dur="${DUR}s" repeatCount="indefinite" />` +
        `</g>`
    );
  }

  const progVals = [
    ...tour.eatenAtStep.map((cnt) => Math.round((cnt / Math.max(1, tour.totalActive)) * gridW)),
    gridW,
    0,
  ].join(";");

  const legendX = gx + gridW - 118;
  const legendChips = levels
    .map((col, idx) => `<rect x="${legendX + 26 + idx * 16}" y="261" width="12" height="12" rx="3" fill="${col}"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="296" viewBox="0 0 1200 296" fill="none">
  <defs>
    <clipPath id="gridClipV2-${mode}">
      <rect x="${gx - 2}" y="${gy - 2}" width="${gridW + 4}" height="${gridH + 4}" rx="6"/>
    </clipPath>
    <linearGradient id="progGradV2-${mode}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accentDeep}"/>
      <stop offset="62%" stop-color="${t.accent}"/>
      <stop offset="100%" stop-color="${t.gold}"/>
    </linearGradient>
    <style>
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="1198.5" height="294.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <line x1="1" y1="52" x2="1199" y2="52" stroke="${t.borderSoft}"/>

  <text x="36" y="32" fill="${t.ink}" class="f-mono" font-size="11.5" font-weight="700" letter-spacing="1.4">05 / 365-DAY CONTRIBUTION MATRIX</text>
  <text x="1164" y="32" text-anchor="end" fill="${t.gold}" class="f-mono" font-size="10.6" font-weight="700">${data.totalContributions.toLocaleString("en-US")} CONTRIBS  ·  SNAKE GROWS 2 → ${MAX_SEG}</text>

  ${monthLabels.join("\n  ")}
  <text x="${gx - 12}" y="${gy + step + 12}" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10">Mon</text>
  <text x="${gx - 12}" y="${gy + 3 * step + 12}" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10">Wed</text>
  <text x="${gx - 12}" y="${gy + 5 * step + 12}" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10">Fri</text>

  <g clip-path="url(#gridClipV2-${mode})">
    ${rects.join("\n    ")}
    ${snakeSegments.join("\n    ")}
  </g>

  <rect x="${gx}" y="242" width="${gridW}" height="4" rx="2" fill="${t.barBg}"/>
  <rect x="${gx}" y="242" width="0" height="4" rx="2" fill="url(#progGradV2-${mode})">
    <animate attributeName="width" calcMode="linear" values="${progVals}" keyTimes="${fullKeyTimes}" dur="${DUR}s" repeatCount="indefinite"/>
  </rect>

  <text x="${gx}" y="271" fill="${t.muted}" class="f-mono" font-size="10.8">ACTIVE ${activeDays}/365   ·   PEAK DAY ${peakDay}   ·   AVG/WK ${avgWeek}</text>
  <text x="${legendX + 18}" y="271" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10">Less</text>
  ${legendChips}
  <text x="${legendX + 110}" y="271" fill="${t.soft}" class="f-mono" font-size="10">More</text>
</svg>`;
}

// =====================================================================
// 8. SWISS COLOPHON FOOTER (1200x84)
// =====================================================================
function renderFooterSvg(mode, stamp) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="84" viewBox="0 0 1200 84" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="82.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <rect x="34" y="30" width="4" height="24" rx="2" fill="${t.gold}"/>
  <text x="52" y="39" fill="${t.ink}" class="f-sans" font-size="14" font-weight="600">Built for clarity, speed, and real users — one clean release at a time.</text>
  <text x="52" y="59" fill="${t.soft}" class="f-mono" font-size="10.5">SELF-HOSTED SVGs · AUTO-SYNCED EVERY 6H · ${esc(stamp.datePart.toUpperCase())} ${esc(stamp.timePart)} BST</text>
  <text x="1164" y="47" text-anchor="end" fill="${t.accent}" class="f-mono" font-size="12" font-weight="700">JI REDOY · ${stamp.year}</text>
</svg>`;
}

// =====================================================================
// README AUTO-UPDATER (reads projects.json cleanly)
// =====================================================================
const PROJECTS_START = "<!-- PROJECTS:START -->";
const PROJECTS_END = "<!-- PROJECTS:END -->";

function buildProjectsReadmeBlock(projects) {
  const rows = [];
  for (let i = 0; i < projects.length; i += 2) {
    const pair = projects.slice(i, i + 2);
    const cells = pair
      .map(
        (p) =>
          `<a href="${p.liveUrl}"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/proj-${p.slug}-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./assets/proj-${p.slug}-light.svg" /><img width="49%" src="./assets/proj-${p.slug}-dark.svg" alt="${esc(p.name)} — ${esc(p.desc)}" /></picture></a>`
      )
      .join("&#32;");
    rows.push(`<p align="center">${cells}</p>`);
  }

  const chipTag = (l) => {
    const id = chipSlug(l.label, l.sub);
    return `<a href="${l.url}"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/chip-${id}-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./assets/chip-${id}-light.svg" /><img height="30" src="./assets/chip-${id}-dark.svg" alt="${esc(l.label)} ${esc(l.sub || "Code")}" /></picture></a>`;
  };
  const row1 = projects.slice(0, 2).flatMap((p) => p.links || []).map(chipTag).join(" ");
  const row2 = projects.slice(2).flatMap((p) => p.links || []).map(chipTag).join(" ");

  const moreRow = MORE_BUILDS.map(
    (m) =>
      `<a href="${m.url}"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/more-${m.slug}-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./assets/more-${m.slug}-light.svg" /><img height="36" src="./assets/more-${m.slug}-dark.svg" alt="${esc(m.name)}" /></picture></a>`
  ).join("&#32;");

  return `${PROJECTS_START}\n${rows.join("\n\n")}\n\n<p align="center">${row1}<br />${row2}</p>\n\n<p align="center">${moreRow}</p>\n${PROJECTS_END}`;
}

function updateReadmeProjects(projects) {
  if (!fs.existsSync(README_FILE)) return;
  const current = fs.readFileSync(README_FILE, "utf8");
  const startIdx = current.indexOf(PROJECTS_START);
  const endIdx = current.indexOf(PROJECTS_END);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return;
  fs.writeFileSync(
    README_FILE,
    current.slice(0, startIdx) + buildProjectsReadmeBlock(projects) + current.slice(endIdx + PROJECTS_END.length),
    "utf8"
  );
}

async function main() {
  const projects = loadProjects();
  const data = await fetchLiveGitHubData();
  const stamp = getDhakaStamp();

  // Clean obsolete SVG files from earlier v1 iteration
  const obsolete = [
    "bento-stats-dark.svg", "bento-stats-light.svg",
    "milestones-dark.svg", "milestones-light.svg",
    "projects-dark.svg", "projects-light.svg",
    "stack-header-dark.svg", "stack-header-light.svg",
    "stack-bento-dark.svg", "stack-bento-light.svg",
  ];
  for (const f of obsolete) {
    const p = path.join(OUT_DIR, f);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }

  const validDynamic = new Set();
  for (const p of projects) {
    validDynamic.add(`proj-${p.slug}-dark.svg`);
    validDynamic.add(`proj-${p.slug}-light.svg`);
    for (const l of p.links || []) {
      const id = chipSlug(l.label, l.sub);
      validDynamic.add(`chip-${id}-dark.svg`);
      validDynamic.add(`chip-${id}-light.svg`);
    }
  }
  for (const f of fs.readdirSync(OUT_DIR)) {
    if ((f.startsWith("proj-") || f.startsWith("chip-")) && f.endsWith(".svg") && !validDynamic.has(f)) {
      fs.unlinkSync(path.join(OUT_DIR, f));
    }
  }

  for (const mode of ["dark", "light"]) {
    fs.writeFileSync(path.join(OUT_DIR, `hero-${mode}.svg`), renderHeroSvg(mode, data, stamp, projects.length));
    fs.writeFileSync(path.join(OUT_DIR, `overview-${mode}.svg`), renderOverviewSvg(mode, data, projects.length));
    fs.writeFileSync(path.join(OUT_DIR, `stack-spec-${mode}.svg`), renderStackSpecSvg(mode));
    fs.writeFileSync(path.join(OUT_DIR, `activity-${mode}.svg`), renderActivitySvg(mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `contributions-${mode}.svg`), renderContributionsCardSvg(mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `footer-${mode}.svg`), renderFooterSvg(mode, stamp));

    for (const n of NAV_LINKS) {
      fs.writeFileSync(path.join(OUT_DIR, `nav-${n.slug}-${mode}.svg`), renderNavPillSvg(mode, n));
    }
    projects.forEach((p, idx) => {
      fs.writeFileSync(path.join(OUT_DIR, `proj-${p.slug}-${mode}.svg`), renderSingleProjectCardSvg(mode, p, idx));
      for (const l of p.links || []) {
        const id = chipSlug(l.label, l.sub);
        fs.writeFileSync(path.join(OUT_DIR, `chip-${id}-${mode}.svg`), renderRepoChipSvg(mode, l));
      }
    });
    for (const m of MORE_BUILDS) {
      fs.writeFileSync(path.join(OUT_DIR, `more-${m.slug}-${mode}.svg`), renderMoreBuildSvg(mode, m));
    }
  }

  updateReadmeProjects(projects);
  console.log(`[profile-studio-v2] Generated ${fs.readdirSync(OUT_DIR).length} SVGs (${data.source}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
