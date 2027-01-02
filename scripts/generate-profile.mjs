import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GITHUB_OWNER || "JI-REDOY";
const TOKEN = process.env.GITHUB_TOKEN || "";
const OUT_DIR = path.resolve(process.cwd(), "assets");
const LOGO_FILE = path.resolve(OUT_DIR, "brand-logo-white.png");
const PROJECTS_FILE = path.resolve(process.cwd(), "projects.json");
const README_FILE = path.resolve(process.cwd(), "README.md");
fs.mkdirSync(OUT_DIR, { recursive: true });

function loadBrandLogoDataUri() {
  if (!fs.existsSync(LOGO_FILE)) return "";
  return `data:image/png;base64,${fs.readFileSync(LOGO_FILE).toString("base64")}`;
}

function loadProjects() {
  return JSON.parse(fs.readFileSync(PROJECTS_FILE, "utf8"));
}

// Real baseline fallback (used only when running locally without GITHUB_TOKEN).
// In GitHub Actions, live GraphQL + REST API overwrite every single field automatically.
const FALLBACK_DATA = {
  name: "MD JAHIRUL ISLAM REDOY",
  login: USERNAME,
  bio: "Full-Stack Developer building responsive Next.js, TypeScript & AI-driven web apps.",
  location: "Dhaka, Bangladesh",
  publicRepos: 45,
  followers: 12,
  totalStars: 24,
  totalContributions: 533,
  commitsThisYear: 387,
  pullRequests: 18,
  issues: 9,
  currentStreak: 3,
  longestStreak: 8,
  languages: [
    { name: "TypeScript", pct: 46.2, color: "#3178C6" },
    { name: "JavaScript", pct: 24.8, color: "#E6C245" },
    { name: "CSS", pct: 16.4, color: "#2FA4A9" },
    { name: "HTML", pct: 8.1, color: "#E3623B" },
    { name: "Other", pct: 4.5, color: "#7F9894" },
  ],
  monthlyCommits: [28, 34, 41, 36, 48, 52, 44, 58, 63, 49, 42, 38],
  monthLabels: ["F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D", "J"],
  dailyLast30: [
    2, 0, 4, 3, 1, 5, 2, 0, 6, 4, 3, 2, 7, 5, 1,
    0, 3, 6, 8, 4, 2, 1, 0, 5, 3, 4, 6, 2, 5, 7,
  ],
  calendarWeeks: [],
  source: "baseline",
};

const LANG_COLORS = {
  TypeScript: "#3178C6",
  JavaScript: "#E6C245",
  CSS: "#2FA4A9",
  HTML: "#E3623B",
  Python: "#4B8BBE",
  Java: "#C07A3D",
  "C++": "#6C9BD2",
  C: "#80909E",
  Shell: "#4FD1BE",
  SCSS: "#D4709B",
  Vue: "#41B883",
};

const THEMES = {
  dark: {
    bg: "#090E11",
    card: "#0F171C",
    cardAlt: "#142027",
    border: "#20313B",
    borderSoft: "#18262E",
    dot: "#223742",
    ink: "#ECF4F1",
    muted: "#87A19D",
    soft: "#5B7571",
    accent: "#4FD1BE",
    accentDeep: "#0F5C56",
    accentSoft: "#113031",
    warm: "#F59B4C",
    warmSoft: "#2D2118",
    grid: "#1B2A33",
    barBg: "#1A2932",
  },
  light: {
    bg: "#EEF3F0",
    card: "#FFFFFF",
    cardAlt: "#F3F7F5",
    border: "#D2DFD8",
    borderSoft: "#E3ECE7",
    dot: "#C6D7CE",
    ink: "#0F2622",
    muted: "#4A645E",
    soft: "#6E8781",
    accent: "#0F5C56",
    accentDeep: "#0A403C",
    accentSoft: "#DDF0E9",
    warm: "#D9772B",
    warmSoft: "#FCEEE0",
    grid: "#DFE8E3",
    barBg: "#E3ECE7",
  },
};

const PROJECTS_START = "<!-- PROJECTS:START -->";
const PROJECTS_END = "<!-- PROJECTS:END -->";

const NAV_LINKS = [
  { slug: "portfolio", label: "Portfolio", url: "https://md-jahirul-islam-redoy.vercel.app", accent: "accent", featured: true, icon: "globe" },
  { slug: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/ji-redoy", accent: "blue", icon: "in" },
  { slug: "email", label: "Email", url: "mailto:aridoy102536@gmail.com", accent: "warm", icon: "mail" },
  { slug: "whatsapp", label: "WhatsApp", url: "https://wa.me/8801535798573", accent: "accent", icon: "chat" },
  { slug: "facebook", label: "Facebook", url: "https://www.facebook.com/ji.redoy.25", accent: "blue", icon: "fb" },
  { slug: "bechedaw", label: "BecheDaw", url: "https://bechedaw-x.vercel.app", accent: "warm", featured: true, icon: "bag" },
  { slug: "fixlab", label: "FixLab", url: "https://fixlab-x.vercel.app", accent: "accent", featured: true, icon: "wrench" },
];

const MORE_BUILDS = [
  { slug: "speakstep", name: "SpeakStep AI", tag: "VOICE", url: "https://speakstep-one.vercel.app", accent: "accent" },
  { slug: "bazardor", name: "Bazar Dor", tag: "TRACKER", url: "https://daily-bazar-dor-peach.vercel.app", accent: "warm" },
  { slug: "fitlog", name: "FitLog", tag: "FITNESS", url: "https://fit-log-pi-three.vercel.app", accent: "accent" },
];

const STACK_PODS = [
  {
    title: "FRONTEND & UI",
    accent: "accent",
    items: [
      { label: "Next.js 16", dot: "#ECF4F1" },
      { label: "React 19", dot: "#61DAFB" },
      { label: "TypeScript", dot: "#3178C6" },
      { label: "Tailwind v4", dot: "#38BDF8" },
      { label: "JavaScript", dot: "#F0DB4F" },
      { label: "HTML5 / CSS3", dot: "#E3623B" },
      { label: "Vite", dot: "#9B87F5" },
      { label: "Responsive UI", dot: "#4FD1BE" },
    ],
  },
  {
    title: "BACKEND & DATA",
    accent: "warm",
    items: [
      { label: "Node.js", dot: "#68A063" },
      { label: "Express", dot: "#CBD5E1" },
      { label: "MongoDB", dot: "#47A248" },
      { label: "Mongoose", dot: "#C85A4A" },
      { label: "BetterAuth", dot: "#F59B4C" },
      { label: "Socket.IO", dot: "#94A3B8" },
      { label: "Firebase", dot: "#FFCA28" },
      { label: "Stripe", dot: "#635BFF" },
    ],
  },
  {
    title: "AI & SHIPPING",
    accent: "accent",
    items: [
      { label: "Gemini AI", dot: "#4FD1BE" },
      { label: "Groq LLM", dot: "#F59B4C" },
      { label: "REST APIs", dot: "#38BDF8" },
      { label: "Web Speech", dot: "#4FD1BE" },
      { label: "PWA", dot: "#F59B4C" },
      { label: "Cloudinary", dot: "#5B9BD5" },
      { label: "Git / GitHub", dot: "#F05032" },
      { label: "Vercel", dot: "#ECF4F1" },
    ],
  },
];

function chipSlug(label, sub) {
  return `${label}-${sub || "code"}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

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

  // Group source chips so pairs (FE/BE) NEVER split across lines!
  const chipTag = (l) => {
    const id = chipSlug(l.label, l.sub);
    return `<a href="${l.url}"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/chip-${id}-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./assets/chip-${id}-light.svg" /><img height="30" src="./assets/chip-${id}-dark.svg" alt="${esc(l.label)} ${esc(l.sub || "Source")}" /></picture></a>`;
  };
  const firstTwoLinks = projects.slice(0, 2).flatMap((p) => p.links || []);
  const restLinks = projects.slice(2).flatMap((p) => p.links || []);
  const row1 = firstTwoLinks.map(chipTag).join(" ");
  const row2 = restLinks.map(chipTag).join(" ");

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
  const next =
    current.slice(0, startIdx) +
    buildProjectsReadmeBlock(projects) +
    current.slice(endIdx + PROJECTS_END.length);
  fs.writeFileSync(README_FILE, next, "utf8");
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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
      // Allow today still having 0 commits without prematurely breaking yesterday's streak
      continue;
    } else {
      break;
    }
  }
  return { current, longest };
}

async function fetchLiveGitHubData() {
  if (!TOKEN) {
    console.log("[profile-studio] No GITHUB_TOKEN — using verified local baseline.");
    return FALLBACK_DATA;
  }

  try {
    const headers = {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "JI-REDOY-profile-studio",
    };

    const query = `
      query($login: String!) {
        user(login: $login) {
          name
          login
          bio
          location
          followers { totalCount }
          repositories(ownerAffiliations: OWNER, isFork: false, first: 100, orderBy: { field: UPDATED_AT, direction: DESC }) {
            totalCount
            nodes {
              stargazerCount
              isPrivate
              languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
                edges {
                  size
                  node { name color }
                }
              }
            }
          }
          pullRequests(first: 1) { totalCount }
          issues(first: 1) { totalCount }
          contributionsCollection {
            totalCommitContributions
            restrictedContributionsCount
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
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

    const monthMap = new Map();
    for (const d of allDays) {
      const ym = d.date.slice(0, 7);
      monthMap.set(ym, (monthMap.get(ym) || 0) + d.contributionCount);
    }
    const last12Entries = Array.from(monthMap.entries()).slice(-12);
    const monthNames = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
    const monthlyCommits = last12Entries.map(([, val]) => val);
    const monthLabels = last12Entries.map(([ym]) => monthNames[Number(ym.slice(5, 7)) - 1] || "?");

    const dailyLast30 = allDays.slice(-30).map((d) => d.contributionCount);

    const repos = u.repositories.nodes || [];
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);
    const langBytes = new Map();
    for (const r of repos) {
      if (r.isPrivate) continue;
      for (const edge of r.languages?.edges || []) {
        const name = edge?.node?.name;
        if (!name) continue;
        langBytes.set(name, (langBytes.get(name) || 0) + (edge.size || 0));
      }
    }
    const totalBytes = Array.from(langBytes.values()).reduce((a, b) => a + b, 0) || 1;
    const sortedLangs = Array.from(langBytes.entries()).sort((a, b) => b[1] - a[1]);
    const top4 = sortedLangs.slice(0, 4).map(([name, size]) => ({
      name,
      pct: Number(((size / totalBytes) * 100).toFixed(1)),
      color: LANG_COLORS[name] || "#5EC6B8",
    }));
    const otherBytes = sortedLangs.slice(4).reduce((s, [, sz]) => s + sz, 0);
    if (otherBytes > 0) {
      top4.push({
        name: "Other",
        pct: Number(((otherBytes / totalBytes) * 100).toFixed(1)),
        color: "#7F9894",
      });
    }

    const totalContribs =
      u.contributionsCollection.contributionCalendar.totalContributions ||
      FALLBACK_DATA.totalContributions;
    const commitsThisYear =
      (u.contributionsCollection.totalCommitContributions || 0) +
      (u.contributionsCollection.restrictedContributionsCount || 0);

    return {
      name: (u.name || FALLBACK_DATA.name).toUpperCase(),
      login: u.login || USERNAME,
      bio: u.bio || FALLBACK_DATA.bio,
      location: u.location || FALLBACK_DATA.location,
      publicRepos: u.repositories.totalCount || FALLBACK_DATA.publicRepos,
      followers: u.followers.totalCount ?? FALLBACK_DATA.followers,
      totalStars,
      totalContributions: totalContribs,
      commitsThisYear: commitsThisYear || totalContribs,
      pullRequests: u.pullRequests.totalCount ?? 0,
      issues: u.issues.totalCount ?? 0,
      currentStreak: current,
      longestStreak: longest,
      languages: top4.length > 0 ? top4 : FALLBACK_DATA.languages,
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

function renderHeroSvg(mode, data, stamp) {
  const t = THEMES[mode];
  const logoDataUri = loadBrandLogoDataUri();
  const logoMark = logoDataUri
    ? `<image x="55" y="51" width="32" height="36" preserveAspectRatio="xMidYMid meet" href="${logoDataUri}"/>`
    : `<text x="71" y="77" text-anchor="middle" fill="#FFFFFF" class="f-sans" font-size="22" font-weight="800" letter-spacing="-1">JI</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="310" viewBox="0 0 1200 310" fill="none">
  <defs>
    <pattern id="dots-${mode}" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="${t.dot}" opacity="0.65"/>
    </pattern>
    <linearGradient id="accentGlow-${mode}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="${t.accentDeep}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="${t.warm}" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="logoGrad-${mode}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.accentDeep}"/>
      <stop offset="100%" stop-color="${t.accent}"/>
    </linearGradient>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
      @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.86); } }
      .live-dot { transform-box: fill-box; transform-origin: center; animation: pulse 2.2s ease-in-out infinite; }
      @keyframes barBreathe { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.45; } }
      .eq1 { animation: barBreathe 1.9s ease-in-out infinite; }
      .eq2 { animation: barBreathe 1.9s ease-in-out 0.35s infinite; }
      .eq3 { animation: barBreathe 1.9s ease-in-out 0.7s infinite; }
      .eq4 { animation: barBreathe 1.9s ease-in-out 1.05s infinite; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="1198.5" height="308.5" rx="22" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <rect x="1" y="1" width="1198" height="308" rx="22" fill="url(#dots-${mode})"/>
  <rect x="1" y="1" width="1198" height="308" rx="22" fill="url(#accentGlow-${mode})"/>

  <!-- Subtle top accent bar -->
  <rect x="44" y="0.75" width="140" height="3.5" rx="2" fill="${t.accent}"/>
  <rect x="190" y="0.75" width="38" height="3.5" rx="2" fill="${t.warm}"/>

  <!-- Left: Portfolio Brand Mark + Identity -->
  <rect x="44" y="42" width="54" height="54" rx="15" fill="url(#logoGrad-${mode})"/>
  ${logoMark}

  <text x="114" y="64" fill="${t.ink}" class="f-mono" font-size="13" font-weight="600" letter-spacing="1.4">GITHUB.COM/${esc(data.login)}</text>
  <rect x="114" y="74" width="166" height="24" rx="12" fill="${t.accentSoft}" stroke="${t.accent}" stroke-opacity="0.35"/>
  <circle cx="129" cy="86" r="4" fill="${t.accent}" class="live-dot"/>
  <text x="140" y="90.5" fill="${t.accent}" class="f-sans" font-size="11.5" font-weight="700">Open to Opportunities</text>

  <text x="44" y="156" fill="${t.ink}" class="f-sans" font-size="44" font-weight="800" letter-spacing="-1.6">${esc(data.name)}</text>
  <text x="44" y="191" fill="${t.muted}" class="f-sans" font-size="20" font-weight="500">Full-Stack Engineer  ·  Next.js 16 · TypeScript · MongoDB · AI Systems</text>

  <!-- Subtle bottom metadata chips -->
  <rect x="44" y="226" width="186" height="34" rx="10" fill="${t.cardAlt}" stroke="${t.border}"/>
  <text x="137" y="247.5" text-anchor="middle" fill="${t.ink}" class="f-sans" font-size="13" font-weight="600">Dhaka, Bangladesh</text>

  <rect x="242" y="226" width="186" height="34" rx="10" fill="${t.cardAlt}" stroke="${t.border}"/>
  <text x="335" y="247.5" text-anchor="middle" fill="${t.ink}" class="f-sans" font-size="13" font-weight="600">BSc CSE · ${stamp.year}</text>

  <rect x="440" y="226" width="212" height="34" rx="10" fill="${t.warmSoft}" stroke="${t.warm}" stroke-opacity="0.35"/>
  <text x="546" y="247.5" text-anchor="middle" fill="${t.warm}" class="f-sans" font-size="13" font-weight="700">Shipping Real Products</text>

  <!-- Right: Minimalist Terminal / Live Telemetry Card -->
  <rect x="822" y="42" width="334" height="224" rx="18" fill="${t.cardAlt}" stroke="${t.border}" stroke-width="1.2"/>
  <circle cx="848" cy="66" r="5" fill="${t.warm}" opacity="0.9"/>
  <circle cx="865" cy="66" r="5" fill="${t.accent}" opacity="0.85"/>
  <circle cx="882" cy="66" r="5" fill="${t.soft}" opacity="0.65"/>
  <text x="1132" y="70" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="11">profile.ts</text>
  <line x1="822" y1="84" x2="1156" y2="84" stroke="${t.borderSoft}"/>

  <text x="846" y="114" class="f-mono" font-size="13" fill="${t.accent}">const</text>
  <text x="894" y="114" class="f-mono" font-size="13" fill="${t.ink}">redoy = {</text>
  <text x="862" y="138" class="f-mono" font-size="12.5" fill="${t.muted}">role:</text>
  <text x="908" y="138" class="f-mono" font-size="12.5" fill="${t.warm}">"Full-Stack Dev"</text>
  <text x="862" y="160" class="f-mono" font-size="12.5" fill="${t.muted}">stack:</text>
  <text x="915" y="160" class="f-mono" font-size="12.5" fill="${t.ink}">["Next.js","TS","AI"]</text>
  <text x="862" y="182" class="f-mono" font-size="12.5" fill="${t.muted}">shipped:</text>
  <text x="932" y="182" class="f-mono" font-size="12.5" fill="${t.accent}">"6+ live apps"</text>
  <text x="862" y="204" class="f-mono" font-size="12.5" fill="${t.muted}">focus:</text>
  <text x="915" y="204" class="f-mono" font-size="12.5" fill="${t.warm}">"Speed &amp; Clean UI"</text>
  <text x="846" y="226" class="f-mono" font-size="13" fill="${t.ink}">};</text>

  <!-- Subtle animated equalizer / studio signal bars -->
  <rect x="1084" y="218" width="6" height="22" rx="3" fill="${t.accent}" class="eq1"/>
  <rect x="1095" y="208" width="6" height="32" rx="3" fill="${t.warm}" class="eq2"/>
  <rect x="1106" y="214" width="6" height="26" rx="3" fill="${t.accent}" class="eq3"/>
  <rect x="1117" y="222" width="6" height="18" rx="3" fill="${t.soft}" class="eq4"/>

  <text x="846" y="251" fill="${t.soft}" class="f-mono" font-size="10.5">SYNCED · ${esc(stamp.datePart.toUpperCase())}</text>
</svg>`;
}

function renderBentoStatsSvg(mode, data) {
  const t = THEMES[mode];
  const metrics = [
    { label: "Total Contributions", value: data.totalContributions.toLocaleString("en-US"), sub: "Live calendar", color: t.accent },
    { label: "Current Streak", value: `${data.currentStreak}d`, sub: `Longest ${data.longestStreak}d`, color: t.warm },
    { label: "Public Repos", value: `${data.publicRepos}`, sub: `${data.totalStars} stars earned`, color: t.accent },
    { label: "Commits & PRs", value: `${data.commitsThisYear}`, sub: `${data.pullRequests} PRs · ${data.followers} followers`, color: t.warm },
  ];

  const metricCards = metrics
    .map((m, idx) => {
      const x = 32 + idx * 288;
      return `
      <rect x="${x}" y="58" width="272" height="106" rx="16" fill="${t.cardAlt}" stroke="${t.border}"/>
      <rect x="${x + 22}" y="78" width="8" height="8" rx="4" fill="${m.color}"/>
      <text x="${x + 38}" y="86.5" fill="${t.muted}" class="f-sans" font-size="12.5" font-weight="600">${esc(m.label)}</text>
      <text x="${x + 22}" y="128" fill="${t.ink}" class="f-sans" font-size="34" font-weight="800" letter-spacing="-1">${esc(m.value)}</text>
      <text x="${x + 22}" y="149" fill="${t.soft}" class="f-mono" font-size="11">${esc(m.sub)}</text>`;
    })
    .join("\n");

  // Top Languages stacked bar
  let curX = 54;
  const barW = 508;
  const totalPct = data.languages.reduce((s, l) => s + l.pct, 0) || 100;
  const stackedSegments = data.languages
    .map((l) => {
      const w = Math.max(6, (l.pct / totalPct) * barW);
      const seg = `<rect x="${curX.toFixed(1)}" y="246" width="${w.toFixed(1)}" height="16" fill="${l.color}"/>`;
      curX += w;
      return seg;
    })
    .join("\n");

  const legend = data.languages
    .slice(0, 5)
    .map((l, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const lx = 54 + col * 172;
      const ly = 290 + row * 26;
      return `
      <circle cx="${lx + 5}" cy="${ly - 4}" r="4.5" fill="${l.color}"/>
      <text x="${lx + 16}" y="${ly}" fill="${t.ink}" class="f-sans" font-size="12.5" font-weight="600">${esc(l.name)}</text>
      <text x="${lx + 160}" y="${ly}" text-anchor="end" fill="${t.muted}" class="f-mono" font-size="11.5">${l.pct}%</text>`;
    })
    .join("\n");

  // Monthly Commits vertical bar chart
  const maxM = Math.max(1, ...data.monthlyCommits);
  const bars = data.monthlyCommits
    .slice(-12)
    .map((val, idx) => {
      const bx = 636 + idx * 42;
      const h = Math.max(8, Math.round((val / maxM) * 84));
      const by = 304 - h;
      const isPeak = val === maxM;
      const label = data.monthLabels[idx] || "";
      return `
      <rect x="${bx}" y="220" width="24" height="84" rx="6" fill="${t.barBg}"/>
      <rect x="${bx}" y="${by}" width="24" height="${h}" rx="6" fill="${isPeak ? t.warm : t.accent}"/>
      <text x="${bx + 12}" y="322" text-anchor="middle" fill="${t.soft}" class="f-mono" font-size="10.5">${esc(label)}</text>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="368" viewBox="0 0 1200 368" fill="none">
  <defs>
    <clipPath id="langClip-${mode}">
      <rect x="54" y="246" width="${barW}" height="16" rx="8"/>
    </clipPath>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="1198.5" height="366.5" rx="22" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>

  <text x="32" y="38" fill="${t.ink}" class="f-sans" font-size="15.5" font-weight="700" letter-spacing="-0.2">Live Engineering Telemetry</text>
  <text x="1168" y="38" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="11.5">${data.source === "live" ? "AUTO-SYNCED VIA GITHUB GRAPHQL" : "LOCAL BASELINE · ACTIONS AUTO-SYNCS LIVE"}</text>

  ${metricCards}

  <!-- Bottom Left: Top Languages -->
  <rect x="32" y="182" width="552" height="156" rx="16" fill="${t.cardAlt}" stroke="${t.border}"/>
  <text x="54" y="216" fill="${t.ink}" class="f-sans" font-size="14" font-weight="700">Language Distribution</text>
  <text x="562" y="216" text-anchor="end" fill="${t.muted}" class="f-mono" font-size="11">BY CODE VOLUME</text>
  <rect x="54" y="246" width="${barW}" height="16" rx="8" fill="${t.barBg}"/>
  <g clip-path="url(#langClip-${mode})">
    ${stackedSegments}
  </g>
  ${legend}

  <!-- Bottom Right: 12-Month Output -->
  <rect x="608" y="182" width="560" height="156" rx="16" fill="${t.cardAlt}" stroke="${t.border}"/>
  <text x="636" y="208" fill="${t.ink}" class="f-sans" font-size="14" font-weight="700">12-Month Contribution Cadence</text>
  <text x="1142" y="208" text-anchor="end" fill="${t.warm}" class="f-mono" font-size="11">PEAK: ${maxM}</text>
  ${bars}
</svg>`;
}

function renderActivitySvg(mode, data) {
  const t = THEMES[mode];
  const vals = data.dailyLast30;
  const maxV = Math.max(2, ...vals);
  const left = 52;
  const width = 1096;
  const top = 74;
  const height = 122;

  const pts = vals.map((v, i) => {
    const x = left + (i / Math.max(1, vals.length - 1)) * width;
    const y = top + height - (v / maxV) * (height - 10);
    return { x, y, v };
  });

  const lineD = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${top + height} L ${pts[0].x.toFixed(1)} ${top + height} Z`;

  const sum30 = vals.reduce((a, b) => a + b, 0);
  const activeDays = vals.filter((v) => v > 0).length;

  const dots = pts
    .map((p) =>
      p.v === maxV
        ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="${t.warm}" stroke="${t.card}" stroke-width="2"/>`
        : p.v > 0
          ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="${t.accent}"/>`
          : ""
    )
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="236" viewBox="0 0 1200 236" fill="none">
  <defs>
    <linearGradient id="actArea-${mode}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.02"/>
    </linearGradient>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="1198.5" height="234.5" rx="22" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>

  <text x="36" y="42" fill="${t.ink}" class="f-sans" font-size="15.5" font-weight="700">30-Day Shipping Velocity</text>
  <text x="1164" y="42" text-anchor="end" fill="${t.accent}" class="f-mono" font-size="12">${sum30} CONTRIBUTIONS  ·  ${activeDays}/30 ACTIVE DAYS</text>

  <line x1="${left}" y1="${top}" x2="${left + width}" y2="${top}" stroke="${t.grid}" stroke-dasharray="4 6"/>
  <line x1="${left}" y1="${top + height / 2}" x2="${left + width}" y2="${top + height / 2}" stroke="${t.grid}" stroke-dasharray="4 6"/>
  <line x1="${left}" y1="${top + height}" x2="${left + width}" y2="${top + height}" stroke="${t.border}"/>

  <path d="${areaD}" fill="url(#actArea-${mode})"/>
  <path d="${lineD}" fill="none" stroke="${t.accent}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  ${dots}

  <text x="${left}" y="218" fill="${t.soft}" class="f-mono" font-size="10.5">30 DAYS AGO</text>
  <text x="${left + width / 2}" y="218" text-anchor="middle" fill="${t.soft}" class="f-mono" font-size="10.5">DAILY COMMIT PULSE</text>
  <text x="${left + width}" y="218" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">TODAY</text>
</svg>`;
}

function renderSingleProjectCardSvg(mode, p) {
  const t = THEMES[mode];
  const badgeColor = p.accent === "warm" ? t.warm : t.accent;
  const badgeBg = p.accent === "warm" ? t.warmSoft : t.accentSoft;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="588" height="148" viewBox="0 0 588 148" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="586.5" height="146.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <rect x="0.75" y="26" width="4.5" height="96" rx="2.25" fill="${badgeColor}"/>
  <text x="28" y="46" fill="${t.ink}" class="f-sans" font-size="21" font-weight="800" letter-spacing="-0.4">${esc(p.name)}</text>
  <rect x="430" y="26" width="134" height="25" rx="12.5" fill="${badgeBg}" stroke="${badgeColor}" stroke-opacity="0.28"/>
  <text x="497" y="42.5" text-anchor="middle" fill="${badgeColor}" class="f-mono" font-size="10.2" font-weight="700">${esc(p.tag)}</text>
  <text x="28" y="79" fill="${t.muted}" class="f-sans" font-size="13.8">${esc(p.desc)}</text>
  <line x1="28" y1="98" x2="564" y2="98" stroke="${t.borderSoft}"/>
  <text x="28" y="123" fill="${t.soft}" class="f-mono" font-size="11.5">${esc(p.stack)}</text>
  <text x="564" y="123" text-anchor="end" fill="${badgeColor}" class="f-mono" font-size="11.5" font-weight="700">${esc(p.host)} ↗</text>
</svg>`;
}

function renderProjectsSvg(mode, projects) {
  const t = THEMES[mode];
  const cards = projects.slice(0, 4).map((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 32 + col * 578;
    const y = 58 + row * 144;
    const badgeColor = p.accent === "warm" ? t.warm : t.accent;
    const badgeBg = p.accent === "warm" ? t.warmSoft : t.accentSoft;
    return `
    <rect x="${x}" y="${y}" width="558" height="128" rx="16" fill="${t.cardAlt}" stroke="${t.border}"/>
    <rect x="${x}" y="${y + 20}" width="4" height="88" rx="2" fill="${badgeColor}"/>
    <text x="${x + 24}" y="${y + 38}" fill="${t.ink}" class="f-sans" font-size="20" font-weight="800" letter-spacing="-0.4">${esc(p.name)}</text>
    <rect x="${x + 380}" y="${y + 20}" width="156" height="24" rx="12" fill="${badgeBg}"/>
    <text x="${x + 458}" y="${y + 36}" text-anchor="middle" fill="${badgeColor}" class="f-mono" font-size="10" font-weight="700">${esc(p.tag)}</text>
    <text x="${x + 24}" y="${y + 68}" fill="${t.muted}" class="f-sans" font-size="13.5">${esc(p.desc)}</text>
    <text x="${x + 24}" y="${y + 104}" fill="${t.soft}" class="f-mono" font-size="11.5">${esc(p.stack)}</text>
    <text x="${x + 536}" y="${y + 104}" text-anchor="end" fill="${badgeColor}" class="f-mono" font-size="11.5" font-weight="600">${esc(p.host)} ↗</text>`;
  }).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="352" viewBox="0 0 1200 352" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="350.5" rx="22" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <text x="32" y="38" fill="${t.ink}" class="f-sans" font-size="15.5" font-weight="700">Flagship Shipped Products</text>
  <text x="1168" y="38" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="11">CLICKABLE LINKS BELOW</text>
  ${cards}
</svg>`;
}

function renderMilestonesSvg(mode, data) {
  const t = THEMES[mode];
  const badges = [
    { k: "TOTAL COMMITS", v: `${data.totalContributions}+`, note: data.totalContributions >= 500 ? "Builder Tier" : "Active", c: t.accent },
    { k: "REPOSITORIES", v: `${data.publicRepos}`, note: "Public & Shipping", c: t.warm },
    { k: "LIVE APPS", v: "6+", note: "Production URLs", c: t.accent },
    { k: "STARS EARNED", v: `${data.totalStars}`, note: "Community Signal", c: t.warm },
    { k: "LONGEST STREAK", v: `${data.longestStreak} Days`, note: `Now ${data.currentStreak}d`, c: t.accent },
  ];

  const items = badges
    .map((b, i) => {
      const x = 32 + i * 229;
      return `
      <rect x="${x}" y="22" width="217" height="92" rx="14" fill="${t.cardAlt}" stroke="${t.border}"/>
      <rect x="${x + 16}" y="38" width="28" height="4" rx="2" fill="${b.c}"/>
      <text x="${x + 16}" y="58" fill="${t.soft}" class="f-mono" font-size="10" font-weight="700">${esc(b.k)}</text>
      <text x="${x + 16}" y="86" fill="${t.ink}" class="f-sans" font-size="23" font-weight="800" letter-spacing="-0.6">${esc(b.v)}</text>
      <text x="${x + 16}" y="103" fill="${b.c}" class="f-sans" font-size="11" font-weight="600">${esc(b.note)}</text>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="136" viewBox="0 0 1200 136" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="134.5" rx="22" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  ${items}
</svg>`;
}

function renderFooterSvg(mode, stamp) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="92" viewBox="0 0 1200 92" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="90.5" rx="20" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <rect x="34" y="34" width="6" height="24" rx="3" fill="${t.accent}"/>
  <text x="54" y="42" fill="${t.ink}" class="f-sans" font-size="14.5" font-weight="600">“Ship clean products, measure what breaks, and improve one commit at a time.”</text>
  <text x="54" y="63" fill="${t.muted}" class="f-mono" font-size="11">AUTO-GENERATED SELF-HOSTED SVGs · LAST SYNC: ${esc(stamp.datePart)} ${esc(stamp.timePart)} BST</text>
  <text x="1164" y="51" text-anchor="end" fill="${t.warm}" class="f-mono" font-size="12" font-weight="700">JI REDOY · ${stamp.year}</text>
</svg>`;
}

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
      const count = w > 48 ? (wave % 6) + 1 : wave < 4 ? 0 : wave % 5;
      days.push({ date: iso, contributionCount: count });
    }
    weeks.push({ contributionDays: days });
  }
  return weeks;
}

function buildEatingSnakeTour(weeks, cols) {
  // Collect all active contribution cells strictly inside [0..cols-1] x [0..6]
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

  // Start at leftmost active cell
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
    // Pick nearest remaining active cell by Manhattan distance inside grid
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

    // Walk 1 orthogonal grid cell at a time (strictly clamped inside [0..cols-1] x [0..6])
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
  const levels =
    mode === "dark"
      ? ["#16232B", "#114140", "#1B7068", "#2BA69A", "#4FD1BE"]
      : ["#E3ECE7", "#B6DDD2", "#64B5A5", "#1F877C", "#0F5C56"];
  const flashColor = mode === "dark" ? "#FFE4BA" : "#F59B4C";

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
  const gy = 86;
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

  // Compute true eating tour strictly inside the grid
  const tour = buildEatingSnakeTour(weeks, cols);
  const numSteps = Math.max(1, tour.steps.length - 1);
  // Active eating occupies 0.00 -> 0.88 of loop; 0.88 -> 0.96 celebrates cleared grid; 0.96 -> 1.00 resets
  const PLAY_END = 0.88;
  const RESET_AT = 0.965;
  const DUR = Math.max(14, Math.min(28, Math.round(tour.steps.length * 0.145)));

  const fmtT = (val) => Math.max(0, Math.min(1, val)).toFixed(4);
  const stepTime = (idx) => fmtT((idx / numSteps) * PLAY_END);

  // Cells strictly inside [0..cols-1] x [0..6] with REAL eat + flash + regrow animations!
  const rects = [];
  for (let w = 0; w < cols; w++) {
    const days = weeks[w].contributionDays || [];
    for (let d = 0; d < days.length && d < 7; d++) {
      const cnt = days[d].contributionCount || 0;
      const lvl = getLevel(cnt);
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
        const vals = `${levels[lvl]};${levels[lvl]};${flashColor};${levels[0]};${levels[0]};${levels[lvl]}`;
        const keys = `0;${fmtT(tPre)};${fmtT(tEat)};${fmtT(tEmpty)};${fmtT(RESET_AT)};1`;
        rects.push(
          `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4" fill="${levels[lvl]}">` +
            `<animate attributeName="fill" calcMode="discrete" values="${vals}" keyTimes="${keys}" dur="${DUR}s" repeatCount="indefinite" />` +
            `</rect>`
        );
      }
    }
  }

  // Month labels above grid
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
          monthLabels.push(
            `<text x="${x}" y="${gy - 12}" fill="${t.soft}" class="f-mono" font-size="10.5">${monthNames[m]}</text>`
          );
        }
      }
      lastMonth = m;
    }
  }

  // Growing corner-bending snake (starts at length 2, grows segment-by-segment up to 14 as dots are eaten!)
  const MAX_SEG = 14;
  const startLen = 2;
  const baseKeys = tour.steps.map((_, idx) => stepTime(idx));
  const fullKeyTimes = [...baseKeys, fmtT(RESET_AT), "1"].join(";");

  const snakeSegments = [];
  for (let s = MAX_SEG - 1; s >= 0; s--) {
    const isHead = s === 0;
    const size = isHead ? 15.5 : Math.max(9.5, 14.5 - s * 0.36);
    const half = (size / 2).toFixed(2);
    const rx = Math.max(2.6, size * 0.32).toFixed(2);
    const segOpacity = isHead ? 1 : Number(Math.max(0.45, 0.96 - s * 0.038).toFixed(2));
    const segFill = isHead ? t.warm : mode === "dark" ? (s % 2 === 0 ? "#F59B4C" : "#E58534") : (s % 2 === 0 ? "#D9772B" : "#C4631B");

    // Exact grid trail lagging s steps behind the head
    const coords = tour.steps.map((_, idx) => {
      const target = tour.steps[Math.max(0, idx - s)];
      const cx = gx + target.w * step + cell / 2;
      const cy = gy + target.d * step + cell / 2;
      return `${cx},${cy}`;
    });
    const lastCoord = coords[coords.length - 1];
    const startCoord = coords[0];
    const translateVals = [...coords, lastCoord, startCoord].join(";");

    // Growth unlock: segment s appears only after eating enough dots!
    let opacityAnim = "";
    let initOpacity = segOpacity;
    if (s >= startLen && tour.totalActive > 0) {
      initOpacity = 0;
      const neededEats = Math.max(
        1,
        Math.round(((s - startLen + 1) / (MAX_SEG - startLen)) * tour.totalActive * 0.92)
      );
      const unlockIdx = tour.eatenAtStep.findIndex((cnt) => cnt >= neededEats);
      const tUnlock = unlockIdx === -1 ? PLAY_END : (unlockIdx / numSteps) * PLAY_END;
      opacityAnim = `<animate attributeName="opacity" calcMode="discrete" values="0;${segOpacity};${segOpacity};0" keyTimes="0;${fmtT(tUnlock)};${fmtT(RESET_AT)};1" dur="${DUR}s" repeatCount="indefinite" />`;
    }

    const headDecor = isHead
      ? `<rect x="-9.5" y="-9.5" width="19" height="19" rx="6" fill="${t.warm}" opacity="0.28"/>` +
        `<rect x="${-half}" y="${-half}" width="${size}" height="${size}" rx="${rx}" fill="${segFill}" stroke="#FFF3DF" stroke-opacity="0.72" stroke-width="1"/>` +
        `<circle cx="-3" cy="-2.2" r="1.4" fill="#182228"/>` +
        `<circle cx="3" cy="-2.2" r="1.4" fill="#182228"/>`
      : `<rect x="${-half}" y="${-half}" width="${size}" height="${size}" rx="${rx}" fill="${segFill}" />`;

    snakeSegments.push(
      `<g opacity="${initOpacity}">` +
        headDecor +
        opacityAnim +
        `<animateTransform attributeName="transform" type="translate" calcMode="linear" values="${translateVals}" keyTimes="${fullKeyTimes}" dur="${DUR}s" repeatCount="indefinite" />` +
        `</g>`
    );
  }

  // Progress bar tracks ACTUAL eaten dot count!
  const progVals = [
    ...tour.eatenAtStep.map((cnt) =>
      Math.round((cnt / Math.max(1, tour.totalActive)) * gridW)
    ),
    gridW,
    0,
  ].join(";");

  const legendX = gx + gridW - 118;
  const legendChips = levels
    .map(
      (col, idx) =>
        `<rect x="${legendX + 26 + idx * 16}" y="256" width="12" height="12" rx="3" fill="${col}"/>`
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="292" viewBox="0 0 1200 292" fill="none">
  <defs>
    <clipPath id="gridClip-${mode}">
      <rect x="${gx - 2}" y="${gy - 2}" width="${gridW + 4}" height="${gridH + 4}" rx="6"/>
    </clipPath>
    <linearGradient id="progGrad-${mode}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accentDeep}"/>
      <stop offset="62%" stop-color="${t.accent}"/>
      <stop offset="100%" stop-color="${t.warm}"/>
    </linearGradient>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="1198.5" height="290.5" rx="22" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>

  <!-- Header -->
  <rect x="34" y="26" width="6" height="20" rx="3" fill="${t.warm}"/>
  <text x="52" y="42" fill="${t.ink}" class="f-sans" font-size="16" font-weight="700">365-Day Contribution Matrix</text>
  <rect x="780" y="22" width="386" height="28" rx="14" fill="${t.accentSoft}" stroke="${t.accent}" stroke-opacity="0.28"/>
  <text x="973" y="40" text-anchor="middle" fill="${t.accent}" class="f-mono" font-size="10.6" font-weight="700">${data.totalContributions.toLocaleString("en-US")} CONTRIBUTIONS · ${cols} WEEKS · GROWS TO ${MAX_SEG}</text>

  <!-- Month labels -->
  ${monthLabels.join("\n  ")}

  <!-- Weekday labels -->
  <text x="${gx - 12}" y="${gy + step + 12}" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">Mon</text>
  <text x="${gx - 12}" y="${gy + 3 * step + 12}" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">Wed</text>
  <text x="${gx - 12}" y="${gy + 5 * step + 12}" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">Fri</text>

  <!-- Clipped Grid + Eating and Growing Amber Snake -->
  <g clip-path="url(#gridClip-${mode})">
    ${rects.join("\n    ")}
    ${snakeSegments.join("\n    ")}
  </g>

  <!-- Synced Progress Track (grows only as real dots are eaten) -->
  <rect x="${gx}" y="236" width="${gridW}" height="5" rx="2.5" fill="${t.barBg}"/>
  <rect x="${gx}" y="236" width="0" height="5" rx="2.5" fill="url(#progGrad-${mode})">
    <animate attributeName="width" calcMode="linear" values="${progVals}" keyTimes="${fullKeyTimes}" dur="${DUR}s" repeatCount="indefinite"/>
  </rect>

  <!-- Footer stats and legend -->
  <text x="${gx}" y="266" fill="${t.muted}" class="f-mono" font-size="11">ACTIVE DAYS: ${activeDays}/365   ·   PEAK DAY: ${peakDay}   ·   AVG/WEEK: ${avgWeek}</text>
  <text x="${legendX + 18}" y="266" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">Less</text>
  ${legendChips}
  <text x="${legendX + 110}" y="266" fill="${t.soft}" class="f-mono" font-size="10.5">More</text>
</svg>`;
}

function renderNavIcon(icon, color) {
  switch (icon) {
    case "globe":
      return `<circle cx="20" cy="20" r="6.5" stroke="${color}" stroke-width="1.5" fill="none"/><ellipse cx="20" cy="20" rx="3" ry="6.5" stroke="${color}" stroke-width="1.2" fill="none"/><line x1="13.5" y1="20" x2="26.5" y2="20" stroke="${color}" stroke-width="1.2"/>`;
    case "in":
      return `<rect x="13.5" y="13.5" width="13" height="13" rx="3" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.3"/><text x="20" y="23.6" text-anchor="middle" fill="${color}" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="800">in</text>`;
    case "mail":
      return `<rect x="13.5" y="15" width="13" height="10" rx="2.2" stroke="${color}" stroke-width="1.4" fill="none"/><path d="M14.2 16 L20 20.5 L25.8 16" stroke="${color}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    case "chat":
      return `<path d="M20 13.8 C16.3 13.8 13.5 16.4 13.5 19.6 C13.5 21 14 22.3 14.9 23.3 L14.1 26.2 L17.3 25.2 C18.1 25.4 19 25.5 20 25.5 C23.7 25.5 26.5 22.9 26.5 19.6 C26.5 16.4 23.7 13.8 20 13.8 Z" stroke="${color}" stroke-width="1.4" fill="none"/>`;
    case "fb":
      return `<circle cx="20" cy="20" r="6.5" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.3"/><text x="20.4" y="24" text-anchor="middle" fill="${color}" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800">f</text>`;
    case "bag":
      return `<rect x="14.2" y="17.2" width="11.6" height="9" rx="2.2" stroke="${color}" stroke-width="1.4" fill="none"/><path d="M17.2 17.2 V15.8 C17.2 14.3 18.4 13.3 20 13.3 C21.6 13.3 22.8 14.3 22.8 15.8 V17.2" stroke="${color}" stroke-width="1.4" fill="none"/>`;
    default:
      return `<circle cx="20" cy="20" r="6" stroke="${color}" stroke-width="1.4" fill="none"/><circle cx="20" cy="20" r="2.2" fill="${color}"/>`;
  }
}

function renderNavPillSvg(mode, item) {
  const t = THEMES[mode];
  const color =
    item.accent === "warm"
      ? t.warm
      : item.accent === "blue"
        ? mode === "dark" ? "#6CA8F1" : "#2563EB"
        : t.accent;
  const fillBg = item.featured
    ? item.accent === "warm"
      ? t.warmSoft
      : t.accentSoft
    : t.card;
  const borderColor = item.featured ? color : t.border;
  const borderOpacity = item.featured ? "0.42" : "1";
  const w = 158;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40" viewBox="0 0 ${w} 40" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.7" y="0.7" width="${w - 1.4}" height="38.6" rx="12" fill="${fillBg}" stroke="${borderColor}" stroke-opacity="${borderOpacity}" stroke-width="1.3"/>
  ${renderNavIcon(item.icon, color)}
  <text x="34" y="24.5" fill="${t.ink}" class="f-sans" font-size="13.5" font-weight="700" letter-spacing="-0.15">${esc(item.label)}</text>
  <text x="${w - 13}" y="24" text-anchor="end" fill="${color}" class="f-mono" font-size="11.5" font-weight="700">↗</text>
</svg>`;
}

function renderRepoChipSvg(mode, link) {
  const t = THEMES[mode];
  const isWarm = (link.color || "").toUpperCase().includes("F59B4C");
  const accent = isWarm ? t.warm : t.accent;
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
  <circle cx="14" cy="15" r="3.4" fill="${accent}"/>
  <text x="24" y="19" fill="${t.ink}" class="f-mono" font-size="11" font-weight="600">${esc(link.label)} <tspan fill="${t.soft}">·</tspan> <tspan fill="${accent}">${esc(subLabel)}</tspan></text>
  <text x="${w - 11}" y="19" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="10.5">↗</text>
</svg>`;
}

function renderMoreBuildSvg(mode, item) {
  const t = THEMES[mode];
  const accent = item.accent === "warm" ? t.warm : t.accent;
  const accentBg = item.accent === "warm" ? t.warmSoft : t.accentSoft;
  const w = 216;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="36" viewBox="0 0 ${w} 36" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.6" y="0.6" width="${w - 1.2}" height="34.8" rx="11" fill="${t.card}" stroke="${t.border}" stroke-width="1.2"/>
  <text x="15" y="22.5" fill="${t.ink}" class="f-sans" font-size="12.5" font-weight="700">${esc(item.name)}</text>
  <rect x="${w - 82}" y="9" width="56" height="18" rx="9" fill="${accentBg}"/>
  <text x="${w - 54}" y="21.2" text-anchor="middle" fill="${accent}" class="f-mono" font-size="8.8" font-weight="700">${esc(item.tag)}</text>
  <text x="${w - 12}" y="22" text-anchor="end" fill="${accent}" class="f-mono" font-size="11">↗</text>
</svg>`;
}

function renderStackBentoSvg(mode) {
  const t = THEMES[mode];
  const pods = STACK_PODS.map((pod, pIdx) => {
    const px = 28 + pIdx * 388;
    const accent = pod.accent === "warm" ? t.warm : t.accent;
    const accentBg = pod.accent === "warm" ? t.warmSoft : t.accentSoft;
    const chips = pod.items
      .map((item, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = px + 18 + col * 171;
        const cy = 112 + row * 40;
        const dotColor = mode === "light" && item.dot === "#ECF4F1" ? "#0F2622" : mode === "light" && item.dot === "#CBD5E1" ? "#475569" : item.dot;
        return `<rect x="${cx}" y="${cy}" width="161" height="31" rx="9" fill="${t.card}" stroke="${t.border}"/>
        <circle cx="${cx + 15}" cy="${cy + 15.5}" r="4" fill="${dotColor}"/>
        <text x="${cx + 27}" y="${cy + 19.5}" fill="${t.ink}" class="f-sans" font-size="12" font-weight="600">${esc(item.label)}</text>`;
      })
      .join("\n      ");

    return `
    <rect x="${px}" y="60" width="368" height="222" rx="16" fill="${t.cardAlt}" stroke="${t.border}"/>
    <rect x="${px + 18}" y="76" width="136" height="22" rx="11" fill="${accentBg}"/>
    <text x="${px + 86}" y="90.5" text-anchor="middle" fill="${accent}" class="f-mono" font-size="9.5" font-weight="700">${esc(pod.title)}</text>
    ${chips}`;
  }).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="306" viewBox="0 0 1200 306" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="304.5" rx="22" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <rect x="28" y="24" width="6" height="20" rx="3" fill="${t.accent}"/>
  <text x="46" y="40" fill="${t.ink}" class="f-sans" font-size="16" font-weight="700">Core Engineering Stack</text>
  <text x="1172" y="39" text-anchor="end" fill="${t.soft}" class="f-mono" font-size="11">24 PRODUCTION TOOLS AND TECHNOLOGIES</text>
  ${pods}
</svg>`;
}

function renderStackHeaderSvg(mode) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="72" viewBox="0 0 1200 72" fill="none">
  <defs>
    <style>
      .f-sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif; }
      .f-mono { font-family: ui-monospace, SFMono-Regular, "Fira Code", Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="0.75" y="0.75" width="1198.5" height="70.5" rx="18" fill="${t.card}" stroke="${t.border}" stroke-width="1.5"/>
  <rect x="28" y="25" width="6" height="22" rx="3" fill="${t.accent}"/>
  <text x="48" y="42" fill="${t.ink}" class="f-sans" font-size="16" font-weight="700">Core Engineering Stack</text>
  <rect x="748" y="21" width="194" height="30" rx="15" fill="${t.accentSoft}"/>
  <text x="845" y="40" text-anchor="middle" fill="${t.accent}" class="f-mono" font-size="10.5" font-weight="700">FRONTEND &amp; CORE WEB</text>
  <rect x="954" y="21" width="218" height="30" rx="15" fill="${t.warmSoft}"/>
  <text x="1063" y="40" text-anchor="middle" fill="${t.warm}" class="f-mono" font-size="10.5" font-weight="700">BACKEND · DATA · SHIPPING</text>
</svg>`;
}

async function main() {
  const projects = loadProjects();
  const projectsOnly = process.argv.includes("--cards-only");
  const stamp = getDhakaStamp();

  // Remove stale proj-*.svg, chip-*.svg, more-*.svg files when projects.json changes
  const validProjFiles = new Set();
  for (const p of projects) {
    validProjFiles.add(`proj-${p.slug}-dark.svg`);
    validProjFiles.add(`proj-${p.slug}-light.svg`);
    for (const l of p.links || []) {
      const id = chipSlug(l.label, l.sub);
      validProjFiles.add(`chip-${id}-dark.svg`);
      validProjFiles.add(`chip-${id}-light.svg`);
    }
  }
  const validMoreFiles = new Set();
  for (const m of MORE_BUILDS) {
    validMoreFiles.add(`more-${m.slug}-dark.svg`);
    validMoreFiles.add(`more-${m.slug}-light.svg`);
  }
  for (const f of fs.readdirSync(OUT_DIR)) {
    if ((f.startsWith("proj-") || f.startsWith("chip-")) && f.endsWith(".svg") && !validProjFiles.has(f)) {
      fs.unlinkSync(path.join(OUT_DIR, f));
    }
    if (f.startsWith("more-") && f.endsWith(".svg") && !validMoreFiles.has(f)) {
      fs.unlinkSync(path.join(OUT_DIR, f));
    }
  }

  for (const mode of ["dark", "light"]) {
    for (const n of NAV_LINKS) {
      fs.writeFileSync(
        path.join(OUT_DIR, `nav-${n.slug}-${mode}.svg`),
        renderNavPillSvg(mode, n)
      );
    }
    for (const p of projects) {
      fs.writeFileSync(
        path.join(OUT_DIR, `proj-${p.slug}-${mode}.svg`),
        renderSingleProjectCardSvg(mode, p)
      );
      for (const l of p.links || []) {
        const id = chipSlug(l.label, l.sub);
        fs.writeFileSync(
          path.join(OUT_DIR, `chip-${id}-${mode}.svg`),
          renderRepoChipSvg(mode, l)
        );
      }
    }
    for (const m of MORE_BUILDS) {
      fs.writeFileSync(
        path.join(OUT_DIR, `more-${m.slug}-${mode}.svg`),
        renderMoreBuildSvg(mode, m)
      );
    }
    fs.writeFileSync(path.join(OUT_DIR, `stack-bento-${mode}.svg`), renderStackBentoSvg(mode));
    fs.writeFileSync(path.join(OUT_DIR, `stack-header-${mode}.svg`), renderStackHeaderSvg(mode));
  }
  updateReadmeProjects(projects);

  if (projectsOnly) {
    console.log(`[profile-studio] Synced ${projects.length * 2} project cards + stack headers + README.md.`);
    return;
  }

  const data = await fetchLiveGitHubData();

  for (const mode of ["dark", "light"]) {
    fs.writeFileSync(path.join(OUT_DIR, `hero-${mode}.svg`), renderHeroSvg(mode, data, stamp));
    fs.writeFileSync(path.join(OUT_DIR, `bento-stats-${mode}.svg`), renderBentoStatsSvg(mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `activity-${mode}.svg`), renderActivitySvg(mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `projects-${mode}.svg`), renderProjectsSvg(mode, projects));
    fs.writeFileSync(path.join(OUT_DIR, `milestones-${mode}.svg`), renderMilestonesSvg(mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `contributions-${mode}.svg`), renderContributionsCardSvg(mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `footer-${mode}.svg`), renderFooterSvg(mode, stamp));
  }

  console.log(`[profile-studio] Generated all SVG assets + synced README.md (${data.source}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
