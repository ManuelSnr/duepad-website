#!/usr/bin/env node
/**
 * Static Blog & Branded SVG Cover Generator for Duepad Website.
 * Reads JSON/structured article definitions from `blog/posts.mjs`,
 * generates branded 1200x630 SVG cover diagrams in `Assets/blog/`,
 * builds `blog/index.html` and `blog/<slug>.html` with full SEO + GEO
 * (`Article`, `BreadcrumbList`, `FAQPage`) JSON-LD schemas, and updates `sitemap.xml`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { POSTS } from "../blog/posts.mjs";
import { COMPARISONS, COMPARE_TAGLINE } from "../compare/comparisons.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BLOG_DIR = path.join(ROOT, "blog");
const COMPARE_DIR = path.join(ROOT, "compare");
const ASSETS_BLOG_DIR = path.join(ROOT, "Assets", "blog");
const ASSETS_COMPARE_DIR = path.join(ROOT, "Assets", "compare");
const SITE_URL = "https://duepad.com";
const BLOG_AUTHOR = {
  name: "Emmanuel Odoemelam",
  role: "Founder",
  avatarPath: "/Assets/emmanuel-odoemelam.jpg",
  imageUrl: `${SITE_URL}/Assets/emmanuel-odoemelam.jpg`,
};

function authorJsonLd() {
  return {
    "@type": "Person",
    name: BLOG_AUTHOR.name,
    jobTitle: BLOG_AUTHOR.role,
    image: BLOG_AUTHOR.imageUrl,
    worksFor: {
      "@type": "Organization",
      name: "Duepad",
      url: SITE_URL,
    },
  };
}

function authorBylineHtml() {
  return `<div class="article-author">
          <img src="${BLOG_AUTHOR.avatarPath}" alt="${esc(BLOG_AUTHOR.name)}" class="article-author-avatar" width="38" height="38" />
          <div class="article-author-info">
            <span class="article-author-name">${esc(BLOG_AUTHOR.name)}</span>
            <span class="article-author-role">${esc(BLOG_AUTHOR.role)}</span>
          </div>
        </div>`;
}

fs.mkdirSync(BLOG_DIR, { recursive: true });
fs.mkdirSync(COMPARE_DIR, { recursive: true });
fs.mkdirSync(ASSETS_BLOG_DIR, { recursive: true });
fs.mkdirSync(ASSETS_COMPARE_DIR, { recursive: true });

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function compareCoverSrc(slug) {
  for (const ext of ["webp", "jpg", "png", "svg"]) {
    if (fs.existsSync(path.join(ASSETS_COMPARE_DIR, `${slug}.${ext}`))) {
      return `/Assets/compare/${slug}.${ext}`;
    }
  }
  return `/Assets/compare/${slug}.webp`;
}

const CATEGORY_THEMES = {
  Guides: {
    cls: "cat-teal",
    bg: "#E6F4F6",
    border: "#BFE0E5",
    text: "#1D636E",
  },
  Perspectives: {
    cls: "cat-terracotta",
    bg: "#FBECE8",
    border: "#F0CFC6",
    text: "#9E3B24",
  },
  Playbooks: {
    cls: "cat-emerald",
    bg: "#E8F5EF",
    border: "#C5E2D3",
    text: "#2D6A4F",
  },
  Comparisons: {
    cls: "cat-indigo",
    bg: "#EAF0FB",
    border: "#C9D8F4",
    text: "#2B4C8C",
  },
};

function getCategoryTheme(category) {
  return (
    CATEGORY_THEMES[category] || {
      cls: "cat-emerald",
      bg: "#E8F5EF",
      border: "#C5E2D3",
      text: "#2D6A4F",
    }
  );
}

function duepadMarkSvg(x, y, size = 38) {
  const scale = size / 512;
  return `<g transform="translate(${x}, ${y}) scale(${scale})">
    <rect width="512" height="512" rx="96" fill="#2D6A4F"/>
    <path d="M95.3312 58.7387C142.852 57.8091 191.528 59.5475 238.926 58.7118C354.57 56.6716 435.201 148.692 431.878 261.424C430.166 319.464 411.728 366.578 369.638 407.433C348.842 426.087 326.878 438.789 299.963 446.782C287.134 450.678 273.922 453.171 260.561 454.213C233.849 456.367 196.78 455.263 169.017 455.279L122.542 455.295C75.8594 455.302 80.7424 455.651 80.8023 411.373L80.8233 339.382L80.8005 164.965C80.7981 135.778 80.7317 106.591 80.7963 77.406C80.8203 66.5761 83.9044 60.8376 95.3312 58.7387Z" fill="white"/>
    <path d="M323.07 184.296C329.775 183.723 334.899 184.041 340.67 188.127C345.471 191.47 348.68 196.644 349.536 202.428C350.111 206.262 349.285 213.722 346.944 216.663C341.592 223.384 335.145 229.929 329.242 236.224L300.31 267.035L258.687 311.492C249.779 321.091 240.967 330.727 231.868 340.209C227.324 345.59 221.132 348.144 214.066 347.967C202.356 347.674 192.681 334.55 185.214 326.507L162.475 302.155C153.099 291.791 137.464 279.902 137.645 266.468C137.761 260.543 140.288 254.921 144.641 250.899C148.95 246.856 154.69 244.694 160.596 244.891C172.471 245.31 181.114 257.538 188.757 265.728L215.405 294.347L285.781 218.506C295.012 208.63 304.74 197.522 314.522 188.158C316.497 186.264 320.394 185.078 323.07 184.296Z" fill="#2D6A4F"/>
  </g>`;
}

function buildCoverSvg(post) {
  const theme = getCategoryTheme(post.category);
  const pillWidth = Math.max(156, post.category.length * 9 + 40);
  const pillX = 1136 - pillWidth;
  const pillCenterX = pillX + pillWidth / 2;

  const baseBg = `
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E6E2D9" stroke-width="1"/>
      </pattern>
      <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#1A1916" flood-opacity="0.06"/>
      </filter>
    </defs>
    <rect width="1200" height="630" fill="#F5F3EE"/>
    <rect width="1200" height="630" fill="url(#grid)" opacity="0.55"/>
    <circle cx="1020" cy="110" r="240" fill="${theme.bg}" opacity="0.8"/>
    <circle cx="180" cy="540" r="210" fill="#EAE6DC" opacity="0.7"/>
    ${duepadMarkSvg(64, 54, 38)}
    <text x="114" y="80" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="18" font-weight="600" fill="#1A1916" letter-spacing="-0.02em">Duepad</text>
    <rect x="${pillX}" y="54" width="${pillWidth}" height="36" rx="18" fill="${theme.bg}" stroke="${theme.border}"/>
    <text x="${pillCenterX}" y="77" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13" font-weight="600" fill="${theme.text}">${esc(post.category)}</text>
  `;

  let diagram = "";
  if (post.coverVariant === "usd-ngn") {
    diagram = `
      <!-- Left USD Billing Card -->
      <g filter="url(#cardShadow)">
        <rect x="120" y="185" width="360" height="270" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <rect x="152" y="218" width="94" height="28" rx="14" fill="#F0EDE6"/>
        <text x="199" y="237" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#6B6860">USD PLAN</text>
        <text x="152" y="302" font-family="Georgia, serif" font-size="52" fill="#1A1916">$20.00</text>
        <text x="336" y="300" font-family="-apple-system, sans-serif" font-size="16" fill="#8C887E">/ month</text>
        <line x1="152" y1="334" x2="448" y2="334" stroke="#ECE9E2"/>
        <text x="152" y="370" font-family="-apple-system, sans-serif" font-size="14" fill="#6B6860">Cycle FX rate + card buffer</text>
        <text x="152" y="398" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#2D6A4F">Locked before anyone pays</text>
      </g>
      <!-- Center Arrow Pill -->
      <g filter="url(#cardShadow)">
        <rect x="520" y="292" width="160" height="56" rx="28" fill="#163826"/>
        <text x="600" y="326" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#FFFFFF">USD → NGN</text>
      </g>
      <!-- Right Naira Split Card -->
      <g filter="url(#cardShadow)">
        <rect x="720" y="185" width="360" height="270" rx="22" fill="#FFFFFF" stroke="#C5E2D3" stroke-width="1.5"/>
        <rect x="752" y="218" width="136" height="28" rx="14" fill="#E8F5EF"/>
        <text x="820" y="237" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#2D6A4F">4 MEMBERS · NGN</text>
        <text x="752" y="302" font-family="Georgia, serif" font-size="50" fill="#1A1916">₦8,050</text>
        <text x="942" y="300" font-family="-apple-system, sans-serif" font-size="16" fill="#8C887E">each</text>
        <line x1="752" y1="334" x2="1048" y2="334" stroke="#ECE9E2"/>
        <text x="752" y="370" font-family="-apple-system, sans-serif" font-size="14" fill="#6B6860">Paid via bank transfer or card</text>
        <text x="752" y="398" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#2D6A4F">100% settled to admin bank</text>
      </g>
    `;
  } else if (post.coverVariant === "nigeria-prices") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="190" y="155" width="820" height="335" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <text x="234" y="205" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#8C887E" letter-spacing="0.08em">SHARED PLAN</text>
        <text x="560" y="205" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#8C887E" letter-spacing="0.08em">SEATS</text>
        <text x="720" y="205" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#8C887E" letter-spacing="0.08em">SOLO COST</text>
        <text x="926" y="205" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#2D6A4F" letter-spacing="0.08em">PER PERSON</text>
        <line x1="234" y1="224" x2="966" y2="224" stroke="#ECE9E2"/>

        <circle cx="248" cy="264" r="14" fill="#E8F5EF"/><text x="248" y="269" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">S</text>
        <text x="276" y="270" font-family="-apple-system, sans-serif" font-size="17" font-weight="600" fill="#1A1916">Spotify Family</text>
        <text x="560" y="270" font-family="-apple-system, sans-serif" font-size="16" fill="#6B6860">Up to 6</text>
        <text x="730" y="270" font-family="-apple-system, sans-serif" font-size="16" fill="#8C887E">₦1,300/mo</text>
        <rect x="882" y="248" width="88" height="32" rx="16" fill="#E8F5EF"/><text x="926" y="269" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="700" fill="#2D6A4F">~₦420</text>
        <line x1="234" y1="296" x2="966" y2="296" stroke="#F2EFE8"/>

        <circle cx="248" cy="334" r="14" fill="#FDECEC"/><text x="248" y="339" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#B43E3E">Y</text>
        <text x="276" y="340" font-family="-apple-system, sans-serif" font-size="17" font-weight="600" fill="#1A1916">YouTube Family</text>
        <text x="560" y="340" font-family="-apple-system, sans-serif" font-size="16" fill="#6B6860">Up to 6</text>
        <text x="730" y="340" font-family="-apple-system, sans-serif" font-size="16" fill="#8C887E">₦1,700/mo</text>
        <rect x="882" y="318" width="88" height="32" rx="16" fill="#E8F5EF"/><text x="926" y="339" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="700" fill="#2D6A4F">~₦470</text>
        <line x1="234" y1="366" x2="966" y2="366" stroke="#F2EFE8"/>

        <circle cx="248" cy="404" r="14" fill="#EEF2FD"/><text x="248" y="409" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#3B5BDB">A</text>
        <text x="276" y="410" font-family="-apple-system, sans-serif" font-size="17" font-weight="600" fill="#1A1916">Apple One Family</text>
        <text x="560" y="410" font-family="-apple-system, sans-serif" font-size="16" fill="#6B6860">Up to 6</text>
        <text x="730" y="410" font-family="-apple-system, sans-serif" font-size="16" fill="#8C887E">₦5,700/mo</text>
        <rect x="882" y="388" width="88" height="32" rx="16" fill="#E8F5EF"/><text x="926" y="409" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="700" fill="#2D6A4F">~₦1,285</text>
      </g>
    `;
  } else if (post.coverVariant === "vs-splitwise") {
    diagram = `
      <!-- Expense Tracker Card -->
      <g filter="url(#cardShadow)">
        <rect x="135" y="175" width="420" height="290" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <rect x="170" y="210" width="150" height="28" rx="14" fill="#F4F1EA"/>
        <text x="245" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#6B6860">EXPENSE TRACKERS</text>
        <text x="170" y="278" font-family="Georgia, serif" font-size="32" fill="#1A1916">Tracks IOUs after</text>
        <text x="170" y="314" font-family="Georgia, serif" font-size="32" font-style="italic" fill="#8C887E">your card is charged.</text>
        <text x="170" y="366" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• No pre-renewal "still in?" check-in</text>
        <text x="170" y="396" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Manual Naira bank transfers</text>
        <text x="170" y="426" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Admin fronts the money first</text>
      </g>
      <!-- Duepad Card -->
      <g filter="url(#cardShadow)">
        <rect x="645" y="175" width="420" height="290" rx="22" fill="#163826"/>
        <rect x="680" y="210" width="118" height="28" rx="14" fill="rgba(255,255,255,0.14)"/>
        <text x="739" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#A8E5C3">DUEPAD</text>
        <text x="680" y="278" font-family="Georgia, serif" font-size="32" fill="#FFFFFF">Collects shares before</text>
        <text x="680" y="314" font-family="Georgia, serif" font-size="32" font-style="italic" fill="#A8E5C3">renewal day arrives.</text>
        <text x="680" y="366" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">✓ Automated check-ins 7 days out</text>
        <text x="680" y="396" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">✓ Paystack Naira &amp; FX collection</text>
        <text x="680" y="426" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">✓ Encrypted access notes for group</text>
      </g>
    `;
  } else if (post.coverVariant === "no-chasing") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="145" y="190" width="910" height="260" rx="24" fill="#FFFFFF" stroke="#E0DDD6"/>
        <line x1="255" y1="295" x2="945" y2="295" stroke="#CFE5D9" stroke-width="3"/>

        <circle cx="255" cy="295" r="24" fill="#E8F5EF" stroke="#2D6A4F" stroke-width="2"/>
        <text x="255" y="301" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#2D6A4F">1</text>
        <text x="255" y="352" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#1A1916">7 days out</text>
        <text x="255" y="376" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" fill="#6B6860">Auto check-in email</text>

        <circle cx="485" cy="295" r="24" fill="#E8F5EF" stroke="#2D6A4F" stroke-width="2"/>
        <text x="485" y="301" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#2D6A4F">2</text>
        <text x="485" y="352" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#1A1916">Split locks</text>
        <text x="485" y="376" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" fill="#6B6860">Confirmed seats only</text>

        <circle cx="715" cy="295" r="24" fill="#E8F5EF" stroke="#2D6A4F" stroke-width="2"/>
        <text x="715" y="301" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#2D6A4F">3</text>
        <text x="715" y="352" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#1A1916">Members pay</text>
        <text x="715" y="376" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" fill="#6B6860">Bank transfer or card</text>

        <circle cx="945" cy="295" r="24" fill="#2D6A4F"/>
        <text x="945" y="301" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="700" fill="#FFFFFF">✓</text>
        <text x="945" y="352" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#2D6A4F">Ready to renew</text>
        <text x="945" y="376" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" fill="#6B6860">Zero awkward DMs</text>
      </g>
    `;
  } else if (post.coverVariant === "unpaid-admin") {
    diagram = `
      <!-- Left: What Members See -->
      <g filter="url(#cardShadow)">
        <rect x="135" y="185" width="380" height="270" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <rect x="170" y="220" width="164" height="28" rx="14" fill="#F4F1EA"/>
        <text x="252" y="239" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#6B6860">WHAT MEMBERS SEE</text>
        <text x="170" y="300" font-family="Georgia, serif" font-size="46" fill="#1A1916">₦1,500</text>
        <text x="338" y="298" font-family="-apple-system, sans-serif" font-size="16" fill="#8C887E">/ month</text>
        <line x1="170" y1="332" x2="480" y2="332" stroke="#ECE9E2"/>
        <text x="170" y="370" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">"I'll send mine this evening"</text>
        <text x="170" y="400" font-family="-apple-system, sans-serif" font-size="14" fill="#8C887E">Zero admin overhead</text>
      </g>
      <!-- Right: What The Admin Carries -->
      <g filter="url(#cardShadow)">
        <rect x="565" y="165" width="500" height="310" rx="22" fill="#163826"/>
        <rect x="602" y="200" width="194" height="28" rx="14" fill="rgba(255,255,255,0.14)"/>
        <text x="699" y="219" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#A8E5C3">THE UNPAID ADMIN TAX</text>
        <text x="602" y="270" font-family="Georgia, serif" font-size="33" fill="#FFFFFF">Fronts 100% of the bill.</text>
        <text x="602" y="306" font-family="Georgia, serif" font-size="33" font-style="italic" fill="#A8E5C3">Chases the rest all month.</text>
        <text x="602" y="356" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">• Absorbs silent last-minute drop-outs</text>
        <text x="602" y="386" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">• Eats hidden USD card FX spreads</text>
        <text x="602" y="416" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">• Plays bad cop in the group chat</text>
      </g>
    `;
  } else if (post.coverVariant === "netflix-guide") {
    diagram = `
      <!-- Left: Primary Household -->
      <g filter="url(#cardShadow)">
        <rect x="130" y="175" width="445" height="290" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <rect x="166" y="210" width="166" height="28" rx="14" fill="#FDECEC"/>
        <text x="249" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#B42318">NETFLIX HOUSEHOLD</text>
        <text x="166" y="278" font-family="Georgia, serif" font-size="31" fill="#1A1916">Same home Wi-Fi</text>
        <text x="166" y="315" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Standard (₦6,500): 2 screens</text>
        <text x="166" y="346" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Premium (₦8,500): 4 screens</text>
        <text x="166" y="377" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Verified via home internet IP</text>
        <text x="166" y="422" font-family="-apple-system, sans-serif" font-size="14" font-weight="600" fill="#2D6A4F">Included in base plan</text>
      </g>
      <!-- Right: Extra Member -->
      <g filter="url(#cardShadow)">
        <rect x="625" y="175" width="445" height="290" rx="22" fill="#FFFFFF" stroke="#BFE0E5" stroke-width="1.5"/>
        <rect x="661" y="210" width="154" height="28" rx="14" fill="#E6F4F6"/>
        <text x="738" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#1D636E">OUTSIDE HOME</text>
        <text x="661" y="278" font-family="Georgia, serif" font-size="31" fill="#1A1916">Extra Member slot</text>
        <text x="661" y="315" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Own separate login &amp; password</text>
        <text x="661" y="346" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Keeps history via Profile Transfer</text>
        <text x="661" y="377" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• 1 on Standard, up to 2 on Premium</text>
        <text x="661" y="422" font-family="-apple-system, sans-serif" font-size="14" font-weight="600" fill="#1D636E">Billed to primary account owner</text>
      </g>
    `;
  } else if (post.coverVariant === "spotify-guide") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="195" y="160" width="810" height="325" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <circle cx="255" cy="212" r="18" fill="#E8F5EF"/>
        <text x="255" y="218" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="700" fill="#2D6A4F">S</text>
        <text x="286" y="219" font-family="Georgia, serif" font-size="28" fill="#1A1916">Spotify Premium Family</text>
        <rect x="812" y="194" width="146" height="34" rx="17" fill="#E8F5EF"/>
        <text x="885" y="216" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" font-weight="600" fill="#2D6A4F">₦2,500 / month</text>
        <line x1="238" y1="248" x2="962" y2="248" stroke="#ECE9E2"/>

        <text x="238" y="294" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#8C887E" letter-spacing="0.06em">UP TO 6 SEPARATE ACCOUNTS</text>
        <circle cx="258" cy="336" r="20" fill="#163826"/><text x="258" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">PM</text>
        <circle cx="308" cy="336" r="20" fill="#E8F5EF"/><text x="308" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">02</text>
        <circle cx="358" cy="336" r="20" fill="#E8F5EF"/><text x="358" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">03</text>
        <circle cx="408" cy="336" r="20" fill="#E8F5EF"/><text x="408" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">04</text>
        <circle cx="458" cy="336" r="20" fill="#E8F5EF"/><text x="458" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">05</text>
        <circle cx="508" cy="336" r="20" fill="#E8F5EF"/><text x="508" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">06</text>

        <text x="615" y="338" font-family="Georgia, serif" font-size="40" fill="#1A1916">~₦417</text>
        <text x="760" y="336" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">each (6 members)</text>

        <rect x="238" y="388" width="724" height="62" rx="14" fill="#F7F5F0" stroke="#E5E1D8"/>
        <text x="264" y="424" font-family="-apple-system, sans-serif" font-size="14.5" fill="#1A1916">Official rule: Separate logins &amp; playlists, verified at the Plan Manager's residential address.</text>
      </g>
    `;
  } else if (post.coverVariant === "youtube-guide") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="185" y="160" width="830" height="325" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <circle cx="245" cy="212" r="18" fill="#FDECEC"/>
        <text x="245" y="218" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#B42318">▶</text>
        <text x="276" y="219" font-family="Georgia, serif" font-size="28" fill="#1A1916">YouTube Premium Family</text>
        <rect x="820" y="194" width="150" height="34" rx="17" fill="#FDF3DF"/>
        <text x="895" y="216" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" font-weight="600" fill="#8A5600">₦2,800 / month</text>
        <line x1="228" y1="248" x2="972" y2="248" stroke="#ECE9E2"/>

        <rect x="228" y="274" width="232" height="102" rx="14" fill="#F7F5F0"/>
        <text x="250" y="306" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#8C887E">HOUSEHOLD SEATS</text>
        <text x="250" y="346" font-family="Georgia, serif" font-size="32" fill="#1A1916">Manager + 5</text>

        <rect x="484" y="274" width="232" height="102" rx="14" fill="#F7F5F0"/>
        <text x="506" y="306" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#8C887E">FULL SPLIT (6 WAYS)</text>
        <text x="506" y="346" font-family="Georgia, serif" font-size="32" fill="#2D6A4F">~₦467 / mo</text>

        <rect x="740" y="274" width="232" height="102" rx="14" fill="#FFF8EB" stroke="#EED7A8"/>
        <text x="762" y="306" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#8A5600">GOOGLE GROUP LIMIT</text>
        <text x="762" y="346" font-family="Georgia, serif" font-size="30" fill="#1A1916">1 switch / 12m</text>

        <text x="228" y="428" font-family="-apple-system, sans-serif" font-size="14.5" fill="#6B6860">Includes ad-free YouTube, background play &amp; YouTube Music Premium on web/Android pricing.</text>
      </g>
    `;
  } else if (post.coverVariant === "claude-guide") {
    diagram = `
      <!-- Left: Claude Max (Individual) -->
      <g filter="url(#cardShadow)">
        <rect x="130" y="175" width="445" height="290" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <rect x="166" y="210" width="160" height="28" rx="14" fill="#FBECE8"/>
        <text x="246" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#9E3B24">CLAUDE MAX ($100+)</text>
        <text x="166" y="278" font-family="Georgia, serif" font-size="31" fill="#1A1916">Single-user only</text>
        <text x="166" y="318" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Built for 1 power user (5x–20x)</text>
        <text x="166" y="349" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Shared logins violate Terms</text>
        <text x="166" y="380" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">• Risks ban without refund</text>
        <text x="166" y="424" font-family="-apple-system, sans-serif" font-size="14" font-weight="600" fill="#9E3B24">Do not share credentials</text>
      </g>
      <!-- Right: Claude Team (Shared) -->
      <g filter="url(#cardShadow)">
        <rect x="625" y="175" width="445" height="290" rx="22" fill="#163826"/>
        <rect x="661" y="210" width="170" height="28" rx="14" fill="rgba(255,255,255,0.14)"/>
        <text x="746" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#A8E5C3">CLAUDE TEAM (2+ SEATS)</text>
        <text x="661" y="278" font-family="Georgia, serif" font-size="31" fill="#FFFFFF">Official group plan</text>
        <text x="661" y="318" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">✓ Starts at just 2 seats ($25–$30/seat)</text>
        <text x="661" y="349" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">✓ Private login &amp; chats per member</text>
        <text x="661" y="380" font-family="-apple-system, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)">✓ One admin card, split in Naira</text>
        <text x="661" y="424" font-family="-apple-system, sans-serif" font-size="14" font-weight="600" fill="#A8E5C3">100% provider-compliant</text>
      </g>
    `;
  } else if (post.coverVariant === "essay-group-chat") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="230" y="145" width="740" height="350" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <text x="276" y="192" font-family="-apple-system, sans-serif" font-size="14" font-weight="600" fill="#6B6860">Family Plan Group · 6 members</text>
        <line x1="265" y1="212" x2="935" y2="212" stroke="#ECE9E2"/>

        <rect x="276" y="232" width="290" height="42" rx="16" fill="#F4F1EA"/>
        <text x="298" y="258" font-family="-apple-system, sans-serif" font-size="14.5" fill="#1A1916">Did anyone see that match last night?</text>
        <text x="580" y="258" font-family="-apple-system, sans-serif" font-size="12" fill="#9A968E">10:12 AM</text>

        <rect x="276" y="286" width="276" height="42" rx="16" fill="#F4F1EA"/>
        <text x="298" y="312" font-family="-apple-system, sans-serif" font-size="14.5" fill="#1A1916">Drop the link! Sending memes now</text>
        <text x="566" y="312" font-family="-apple-system, sans-serif" font-size="12" fill="#9A968E">10:13 AM</text>

        <rect x="445" y="346" width="480" height="48" rx="16" fill="#163826"/>
        <text x="470" y="375" font-family="-apple-system, sans-serif" font-size="14.5" font-weight="500" fill="#FFFFFF">Hey guys, renewal is Friday. Everyone sending ₦1,500?</text>

        <text x="600" y="446" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13.5" font-style="italic" fill="#9E3B24">Seen by everyone · 0 replies since 10:15 AM</text>
      </g>
    `;
  } else if (post.coverVariant === "essay-one-thousand-naira") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="220" y="155" width="760" height="335" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <text x="270" y="212" font-family="Georgia, serif" font-size="38" fill="#1A1916">Share owed: ₦1,000</text>
        <rect x="775" y="184" width="155" height="34" rx="17" fill="#FBECE8"/>
        <text x="852" y="206" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#9E3B24">3rd follow-up</text>
        <line x1="270" y1="238" x2="930" y2="238" stroke="#ECE9E2"/>

        <text x="270" y="286" font-family="-apple-system, sans-serif" font-size="16" fill="#6B6860">1st reminder (Monday)</text>
        <text x="930" y="286" text-anchor="end" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#2D6A4F">"No wahala, sending tonight"</text>
        <line x1="270" y1="308" x2="930" y2="308" stroke="#F2EFE8"/>

        <text x="270" y="346" font-family="-apple-system, sans-serif" font-size="16" fill="#6B6860">2nd reminder (Thursday)</text>
        <text x="930" y="346" text-anchor="end" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#8A5600">Feels like nagging</text>
        <line x1="270" y1="368" x2="930" y2="368" stroke="#F2EFE8"/>

        <text x="270" y="406" font-family="-apple-system, sans-serif" font-size="16" fill="#6B6860">3rd reminder (Sunday)</text>
        <text x="930" y="406" text-anchor="end" font-family="-apple-system, sans-serif" font-size="15" font-weight="600" fill="#9E3B24">Admin quietly eats the ₦1,000</text>
      </g>
    `;
  } else if (post.coverVariant === "essay-dont-ghost") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="215" y="165" width="770" height="315" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <text x="265" y="218" font-family="Georgia, serif" font-size="30" fill="#1A1916">YouTube Family renews in 7 days</text>
        <text x="265" y="248" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">Still in for next month? Pick one in 1 tap so the group can plan.</text>
        <line x1="265" y1="274" x2="935" y2="274" stroke="#ECE9E2"/>

        <rect x="265" y="304" width="315" height="62" rx="16" fill="#163826"/>
        <text x="422" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="16" font-weight="600" fill="#FFFFFF">✓ Yes, I'm still in (₦467)</text>

        <rect x="610" y="304" width="325" height="62" rx="16" fill="#F7F5F0" stroke="#CCC9C0"/>
        <text x="772" y="341" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="16" font-weight="600" fill="#1A1916">Sitting next month out</text>

        <text x="600" y="428" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" fill="#6B6860">Both answers keep friendships intact. Only silence breaks the split.</text>
      </g>
    `;
  } else if (post.coverVariant === "essay-who-reminds") {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="200" y="160" width="800" height="325" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <text x="248" y="212" font-family="Georgia, serif" font-size="29" fill="#1A1916">The "Organized Friend" Mental Calendar</text>
        <rect x="780" y="186" width="172" height="34" rx="17" fill="#E8F5EF"/>
        <text x="866" y="208" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#2D6A4F">Automated on Duepad</text>
        <line x1="248" y1="238" x2="952" y2="238" stroke="#ECE9E2"/>

        <rect x="248" y="264" width="336" height="82" rx="14" fill="#F7F5F0"/>
        <text x="272" y="298" font-family="-apple-system, sans-serif" font-size="15.5" font-weight="600" fill="#1A1916">Spotify Family · 4th of month</text>
        <text x="272" y="324" font-family="-apple-system, sans-serif" font-size="13.5" fill="#2D6A4F">Check-ins sent automatically</text>

        <rect x="616" y="264" width="336" height="82" rx="14" fill="#F7F5F0"/>
        <text x="640" y="298" font-family="-apple-system, sans-serif" font-size="15.5" font-weight="600" fill="#1A1916">YouTube Family · 12th of month</text>
        <text x="640" y="324" font-family="-apple-system, sans-serif" font-size="13.5" fill="#2D6A4F">5 of 5 shares settled</text>

        <rect x="248" y="366" width="336" height="82" rx="14" fill="#F7F5F0"/>
        <text x="272" y="400" font-family="-apple-system, sans-serif" font-size="15.5" font-weight="600" fill="#1A1916">Canva Teams · 19th of month</text>
        <text x="272" y="426" font-family="-apple-system, sans-serif" font-size="13.5" fill="#2D6A4F">USD → NGN rate locked</text>

        <rect x="616" y="366" width="336" height="82" rx="14" fill="#F7F5F0"/>
        <text x="640" y="400" font-family="-apple-system, sans-serif" font-size="15.5" font-weight="600" fill="#1A1916">Apple One · 27th of month</text>
        <text x="640" y="426" font-family="-apple-system, sans-serif" font-size="13.5" fill="#2D6A4F">Zero manual reminders</text>
      </g>
    `;
  } else if (
    post.coverVariant === "roundup-shared-apps" ||
    post.coverVariant === "roundup-splitwise-alt" ||
    post.coverVariant === "roundup-nigeria-collect"
  ) {
    const rows =
      post.coverVariant === "roundup-shared-apps"
        ? [
          ["Trips & uneven IOUs", "Splitwise / Tricount", "#EAF0FB", "#2B4C8C"],
          ["Solo subscription audit", "Rocket Money", "#F4F1EA", "#6B6860"],
          ["Recurring group plans", "Duepad (Pre-renewal)", "#E8F5EF", "#2D6A4F"],
        ]
        : post.coverVariant === "roundup-splitwise-alt"
          ? [
            ["Group vacations", "Tricount (Free)", "#EAF0FB", "#2B4C8C"],
            ["Open-source web tab", "Spliit.app", "#F4F1EA", "#6B6860"],
            ["Monthly shared plans", "Duepad + Paystack", "#E8F5EF", "#2D6A4F"],
          ]
          : [
            ["One-off event / aso-ebi", "Paystack Pages", "#EAF0FB", "#2B4C8C"],
            ["Long-term group savings", "PiggyVest Targets", "#FDF3DF", "#8A5600"],
            ["Monthly subscriptions", "Duepad (Auto-cycle)", "#E8F5EF", "#2D6A4F"],
          ];
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="195" y="155" width="810" height="335" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <text x="245" y="206" font-family="Georgia, serif" font-size="27" fill="#1A1916">Match the tool to the job</text>
        <line x1="245" y1="230" x2="955" y2="230" stroke="#ECE9E2"/>

        ${rows
        .map(
          ([scenario, winner, bg, fg], idx) => `
          <text x="245" y="${280 + idx * 72}" font-family="-apple-system, sans-serif" font-size="17" font-weight="500" fill="#1A1916">${esc(scenario)}</text>
          <rect x="695" y="${254 + idx * 72}" width="260" height="38" rx="19" fill="${bg}"/>
          <text x="825" y="${279 + idx * 72}" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14.5" font-weight="600" fill="${fg}">${esc(winner)}</text>
          ${idx < 2 ? `<line x1="245" y1="${308 + idx * 72}" x2="955" y2="${308 + idx * 72}" stroke="#F2EFE8"/>` : ""}
        `,
        )
        .join("")}
      </g>
    `;
  } else {
    diagram = `
      <g filter="url(#cardShadow)">
        <rect x="210" y="155" width="780" height="335" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
        <text x="260" y="208" font-family="Georgia, serif" font-size="28" fill="#1A1916">Canva Teams · Next cycle</text>
        <rect x="810" y="184" width="130" height="32" rx="16" fill="#FFF3D6"/>
        <text x="875" y="205" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#8A5A00">1 opted out</text>
        <line x1="260" y1="234" x2="940" y2="234" stroke="#ECE9E2"/>

        <circle cx="280" cy="284" r="18" fill="#E8F5EF"/><text x="280" y="289" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">ME</text>
        <circle cx="323" cy="284" r="18" fill="#E8F5EF"/><text x="323" y="289" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">CH</text>
        <circle cx="366" cy="284" r="18" fill="#E8F5EF"/><text x="366" y="289" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="700" fill="#2D6A4F">OB</text>
        <circle cx="409" cy="284" r="18" fill="#F4F1EA" stroke="#CCC9C0" stroke-dasharray="3 3"/><text x="409" y="289" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" fill="#9A968E">LT</text>

        <text x="505" y="290" font-family="-apple-system, sans-serif" font-size="16" fill="#8C887E" text-decoration="line-through">₦2,400</text>
        <text x="578" y="292" font-family="Georgia, serif" font-size="32" fill="#1A1916">₦3,200</text>
        <text x="712" y="290" font-family="-apple-system, sans-serif" font-size="15" fill="#6B6860">per confirmed seat</text>

        <rect x="260" y="332" width="680" height="118" rx="14" fill="#F7F5F0" stroke="#E5E1D8"/>
        <text x="290" y="368" font-family="-apple-system, sans-serif" font-size="14.5" font-weight="600" fill="#1A1916">Access protection triggered</text>
        <text x="290" y="395" font-family="-apple-system, sans-serif" font-size="14" fill="#6B6860">Lara opted out and was removed from workspace access notes.</text>
        <text x="290" y="419" font-family="-apple-system, sans-serif" font-size="14" fill="#6B6860">Rotate your provider invite or PIN before renewing.</text>
      </g>
    `;
  }

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
    ${baseBg}
    ${diagram}
    <text x="600" y="575" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" fill="#8C887E">duepad.com · Shared subscriptions without the awkward follow-up</text>
  </svg>`;
}

function navAndModalsHtml(activeSection = "blog") {
  return {
    nav: `  <nav id="nav">
    <a href="/" class="nav-logo"><img src="/Assets/Logo.svg" alt="Duepad logo"></a>
    <div class="nav-links">
      <a href="/#how">How it works</a>
      <a href="/#features">Features</a>
      <a href="/#calculator">Calculator</a>
      <a href="/#pricing">Pricing</a>
      <a href="/blog"${activeSection === "blog" ? ' style="color: var(--ink); font-weight: 500;"' : ""}>Blog</a>
      <div class="nav-dropdown">
        <button type="button" class="nav-dropdown-trigger${activeSection === "compare" ? " is-active" : ""}" aria-expanded="false" aria-haspopup="true">
          Compare
          <svg class="nav-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <div class="nav-dropdown-menu" role="menu">
          <a href="/compare/subify" class="nav-compare-item" role="menuitem">
            <img src="/Assets/compare/subify.jpg" alt="Duepad vs. Subify" class="nav-compare-thumb" width="76" height="40" loading="lazy" />
            <span class="nav-compare-title">Duepad vs. Subify</span>
          </a>
          <a href="/compare/whatsapp" class="nav-compare-item" role="menuitem">
            <img src="/Assets/compare/whatsapp.jpg" alt="Duepad vs. WhatsApp Group Chats" class="nav-compare-thumb" width="76" height="40" loading="lazy" />
            <span class="nav-compare-title">Duepad vs. WhatsApp Group Chats</span>
          </a>
          <a href="/compare/splitwise" class="nav-compare-item" role="menuitem">
            <img src="/Assets/compare/splitwise.webp" alt="Duepad vs. Splitwise" class="nav-compare-thumb" width="76" height="40" loading="lazy" />
            <span class="nav-compare-title">Duepad vs. Splitwise</span>
          </a>
          <a href="/compare" class="nav-compare-all" role="menuitem">All comparisons →</a>
        </div>
      </div>
    </div>
    <div class="nav-actions">
      <a href="/#waitlist" class="nav-cta" data-open-waitlist>Get early access</a>
      <button type="button" class="nav-burger" aria-label="Toggle navigation menu" aria-expanded="false">
        <span class="nav-burger-bars" aria-hidden="true"><span></span><span></span><span></span></span>
      </button>
    </div>
  </nav>`,
    footerAndModals: `  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="/" class="footer-logo"><img src="/Assets/Logo.svg" alt="Duepad logo"></a>
          <p class="footer-tagline">Split subscriptions. Not friendships.<br />Duepad is the shared subscription manager that automates pre-renewal check-ins, fair cost splits, and payment collection for families, friends, and teams. Never chase a friend on renewal day. Let Duepad be the bad guy.</p>
          <div class="footer-socials">
            <a href="https://x.com/duepad" target="_blank" rel="noopener noreferrer" aria-label="Duepad on X" class="footer-social-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>@duepad</span>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h3 class="footer-col-title">Product</h3>
          <ul class="footer-links">
            <li><a href="/#how">How it works</a></li>
            <li><a href="/#calculator">Split calculator</a></li>
            <li><a href="/#pricing">Pricing</a></li>
            <li><a href="/#faq">FAQ</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-col-title">Compare</h3>
          <ul class="footer-links">
            <li><a href="/compare/splitwise">Duepad vs. Splitwise</a></li>
            <li><a href="/compare/subify">Duepad vs. Subify</a></li>
            <li><a href="/compare/subby">Duepad vs. Subby</a></li>
            <li><a href="/compare/spliiit">Duepad vs. Spliiit</a></li>
            <li><a href="/compare/subtracker">Duepad vs. SubTracker</a></li>
            <li><a href="/compare/whatsapp">Duepad vs. WhatsApp</a></li>
            <li><a href="/compare/google-sheets">Duepad vs. Google Sheets</a></li>
            <li><a href="/compare">All comparisons</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-col-title">Resources</h3>
          <ul class="footer-links">
            <li><a href="/blog">Blog &amp; Guides</a></li>
            <!-- <li><a href="https://app.duepad.com/help">Help Center</a></li> -->
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-copy">© 2026 Duepad. All rights reserved.</div>
        <a href="mailto:support@duepad.com" class="footer-contact">support@duepad.com</a>
      </div>
    </div>
  </footer>

  <div class="modal-overlay" id="earlyAccessModal">
    <div class="modal-content" style="position: relative; max-width: 450px;">
      <button type="button" id="closeEarlyAccessIcon" aria-label="Close modal"
        style="position: absolute; top: 16px; right: 16px; background: none; border: none; font-size: 24px; cursor: pointer; color: var(--muted); line-height: 1;">&times;</button>
      <div class="modal-icon pro-shimmer" style="background: var(--accent); color: white; border: none;">✦</div>
      <h3 class="modal-title">Get early access</h3>
      <p class="modal-desc">Stop chasing friends for splits. Drop your email for early access when we launch.</p>
      <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 1.5rem; align-items: center;">
        <input type="email" id="earlyAccessEmailInput" placeholder="you@email.com"
          style="width: 100%; max-width: 320px; font-size: 16px; padding: 0 1rem; border: 1px solid var(--border); border-radius: 32px; height: 48px; outline: none; background: transparent; color: var(--ink);" />
        <button type="button" id="earlyAccessSubmitBtn" class="btn-primary"
          style="width: 100%; max-width: 320px; height: 48px; margin: 0; justify-content: center;">Get early access</button>
      </div>
    </div>
  </div>

  <div class="modal-overlay" id="successModal">
    <div class="modal-content">
      <div class="modal-icon">✓</div>
      <h3 class="modal-title">You're on the list!</h3>
      <p class="modal-desc">Thanks for joining the Duepad waitlist. We'll send you an email when we launch!</p>
      <button class="modal-close" id="closeModalBtn">Got it</button>
    </div>
  </div>

  <script src="/script.js?v=32"></script>`,
  };
}

function buildShareButtonsHtml(post, canonical, compact = false) {
  const shareText = `${post.title} (${canonical})`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const xHref = `https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(canonical)}`;

  const waIcon = `<svg width="14" height="14" viewBox="30 30 116 116" fill="currentColor" aria-hidden="true"><path d="m126.8 49.2a54.57 54.57 0 0 0 -87.42 63.13l-5.79 28.11a2.08 2.08 0 0 0 .33 1.63 2.11 2.11 0 0 0 2.24.87l27.55-6.53a54.56 54.56 0 0 0 63.09-87.21zm-8.59 68.56a42.74 42.74 0 0 1 -49.22 8l-3.84-1.9-16.89 4 .05-.21 3.5-17-1.88-3.71a42.72 42.72 0 0 1 7.86-49.59 42.73 42.73 0 0 1 60.42 0 2.28 2.28 0 0 0 .22.22 42.72 42.72 0 0 1 -.22 60.19z"/><path d="m116.71 105.29c-2.07 3.26-5.34 7.25-9.45 8.24-7.2 1.74-18.25.06-32-12.76l-.17-.15c-12.09-11.21-15.23-20.54-14.47-27.94.42-4.2 3.92-8 6.87-10.48a3.93 3.93 0 0 1 6.15 1.41l4.45 10a3.91 3.91 0 0 1 -.49 4l-2.25 2.92a3.87 3.87 0 0 0 -.35 4.32c1.26 2.21 4.28 5.46 7.63 8.47 3.76 3.4 7.93 6.51 10.57 7.57a3.82 3.82 0 0 0 4.19-.88l2.61-2.63a4 4 0 0 1 3.9-1l10.57 3a4 4 0 0 1 2.24 5.91z"/></svg>`;
  const xIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
  const linkIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;

  return `<div class="article-share-btns${compact ? " is-compact" : ""}">
      <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="share-pill share-pill-wa" aria-label="Share on WhatsApp">
        ${waIcon}
        <span>${compact ? "WhatsApp" : "Share on WhatsApp"}</span>
      </a>
      <a href="${xHref}" target="_blank" rel="noopener noreferrer" class="share-pill" aria-label="Share on X">
        ${xIcon}
        <span>${compact ? "Post" : "Post on X"}</span>
      </a>
      <button type="button" class="share-pill" data-copy-article-url="${esc(canonical)}" aria-label="Copy link">
        ${linkIcon}
        <span data-copy-label>Copy link</span>
      </button>
    </div>`;
}

function buildArticleHtml(post, allPosts) {
  const { nav, footerAndModals } = navAndModalsHtml();
  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const ogPng = `${SITE_URL}/Assets/blog/${post.slug}.png`;
  const coverSvgPath = `/Assets/blog/${post.slug}.webp`;

  const related = [
    ...allPosts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...allPosts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription,
        image: [ogPng],
        datePublished: post.publishedIso,
        dateModified: post.updatedIso,
        author: authorJsonLd(),
        publisher: {
          "@type": "Organization",
          name: "Duepad",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/favicon.png`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
      ...(post.faqs?.length
        ? [
          {
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.a,
              },
            })),
          },
        ]
        : []),
    ],
  };

  const faqHtml = post.faqs?.length
    ? `<section class="article-faq">
        <h2 class="article-faq-heading">Frequently asked questions</h2>
        <div class="faq-list">
          ${post.faqs
      .map(
        (f, idx) => `<div class="faq-item${idx === 0 ? " active" : ""}">
            <button class="faq-q">
              <span>${esc(f.q)}</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="faq-a">
              <div class="faq-a-inner">${esc(f.a)}</div>
            </div>
          </div>`,
      )
      .join("\n")}
        </div>
      </section>`
    : "";

  const relatedHtml = related.length
    ? `<section class="article-related">
        <h2 class="article-related-heading">Keep reading</h2>
        <div class="blog-grid">
          ${related
      .map(
        (r) => `<a href="/blog/${r.slug}" class="blog-card">
            <div class="blog-cover-frame">
              <img src="/Assets/blog/${r.slug}.webp" alt="${esc(r.coverAlt)}" loading="lazy" />
            </div>
            <div class="blog-card-body">
              <div class="blog-meta-row">
                <span class="blog-cat-pill ${getCategoryTheme(r.category).cls}">${esc(r.category)}</span>
                <span>${esc(r.readTime)}</span>
              </div>
              <h3 class="blog-card-title">${esc(r.title)}</h3>
              <span class="blog-read-more">Read guide →</span>
            </div>
          </a>`,
      )
      .join("\n")}
        </div>
      </section>`
    : "";

  return `<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(post.seoTitle || `${post.title} · Duepad`)}</title>
  <meta name="description" content="${esc(post.metaDescription)}" />
  <meta name="keywords" content="${esc(post.keywords.join(", "))}" />
  <meta name="author" content="${esc(BLOG_AUTHOR.name)}" />
  <link rel="canonical" href="${canonical}" />

  <!-- Open Graph -->
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${esc(post.title)}" />
  <meta property="og:description" content="${esc(post.metaDescription)}" />
  <meta property="og:image" content="${ogPng}" />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${canonical}" />
  <meta name="twitter:title" content="${esc(post.title)}" />
  <meta name="twitter:description" content="${esc(post.metaDescription)}" />
  <meta name="twitter:image" content="${ogPng}" />

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/style.css?v=34" />
  <link rel="stylesheet" href="/blog/blog.css?v=10" />
  <link rel="icon" href="/favicon.png" type="image/png" />
  <link rel="apple-touch-icon" href="/favicon.png" />
</head>

<body>
${nav}

  <article class="article-shell">
    <div class="article-breadcrumb" role="navigation" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="article-breadcrumb-sep" aria-hidden="true">/</span>
      <a href="/blog">Blog</a>
      <span class="article-breadcrumb-sep" aria-hidden="true">/</span>
      <span class="article-breadcrumb-current">${esc(post.category)}</span>
    </div>

    <h1 class="article-title">${esc(post.title)}</h1>
    <p class="article-subtitle">${esc(post.subtitle)}</p>

    <div class="article-byline">
      <div class="article-byline-left">
        ${authorBylineHtml()}
        <div class="article-byline-meta">
          <span class="blog-cat-pill ${getCategoryTheme(post.category).cls}">${esc(post.category)}</span>
          <span>Updated ${esc(post.displayDate)}</span>
          <span>·</span>
          <span>${esc(post.readTime)}</span>
        </div>
      </div>
      ${buildShareButtonsHtml(post, canonical, true)}
    </div>

    <div class="article-hero-cover">
      <img src="${coverSvgPath}" alt="${esc(post.coverAlt)}" width="1200" height="630" />
    </div>

    ${post.quickAnswerHtml
      ? `<div class="article-tldr">
      <div class="article-tldr-label">Quick answer</div>
      <p>${post.quickAnswerHtml}</p>
    </div>`
      : ""
    }

    <div class="article-prose">
${post.bodyHtml}
    </div>

    <div class="article-share-bar">
      <div class="article-share-prompt">
        <strong>Know a group chat that needs this?</strong>
        <span>Send it over to them.</span>
      </div>
      ${buildShareButtonsHtml(post, canonical, false)}
    </div>

    <div class="article-cta-box">
      <div>
        <h3>Share subscriptions without the monthly chase.</h3>
        <p>Duepad checks who is still in before renewal, locks fair splits, and collects shares straight to your Nigerian bank account via Paystack.</p>
      </div>
      <div class="article-cta-actions">
        <a href="/#waitlist" class="article-cta-btn" data-open-waitlist>Get early access →</a>
        <a href="/#calculator" class="article-cta-link">Try split calculator</a>
      </div>
    </div>

    ${faqHtml}
    ${relatedHtml}
  </article>

  <script>
    (function () {
      document.querySelectorAll("[data-copy-article-url]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var url = btn.getAttribute("data-copy-article-url") || window.location.href;
          var label = btn.querySelector("[data-copy-label]");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url);
          }
          btn.classList.add("is-copied");
          if (label) label.textContent = "Copied!";
          setTimeout(function () {
            btn.classList.remove("is-copied");
            if (label) label.textContent = "Copy link";
          }, 2000);
        });
      });
    })();
  </script>

${footerAndModals}
</body>

</html>
`;
}

function buildBlogIndexHtml(posts, comparisons = []) {
  const { nav, footerAndModals } = navAndModalsHtml();
  const [featured, ...rest] = posts;
  const canonical = `${SITE_URL}/blog`;

  const comparisonItems = comparisons.map((c) => ({
    href: `/compare/${c.slug}`,
    coverSrc: compareCoverSrc(c.slug),
    coverAlt: c.coverAlt,
    category: "Comparisons",
    displayDate: c.displayDate,
    publishedIso: c.publishedIso,
    readTime: c.readTime,
    title: c.title,
    subtitle: c.subtitle,
    ctaLabel: "Read comparison →",
  }));

  const postItems = rest.map((p) => ({
    href: `/blog/${p.slug}`,
    coverSrc: `/Assets/blog/${p.slug}.webp`,
    coverAlt: p.coverAlt,
    category: p.category,
    displayDate: p.displayDate,
    publishedIso: p.publishedIso,
    readTime: p.readTime,
    title: p.title,
    subtitle: p.subtitle,
    ctaLabel: "Read guide →",
  }));

  const gridItems = [...postItems, ...comparisonItems].sort((a, b) =>
    (b.publishedIso || "").localeCompare(a.publishedIso || ""),
  );
  const totalCount = posts.length + comparisons.length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Duepad Guides & Journal",
    description:
      "Practical guides on splitting shared family and team subscriptions, managing USD-to-NGN subscription costs in Nigeria, and collecting group shares without chasing friends.",
    url: canonical,
    publisher: {
      "@type": "Organization",
      name: "Duepad",
      url: SITE_URL,
    },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.metaDescription,
      datePublished: p.publishedIso,
      url: `${SITE_URL}/blog/${p.slug}`,
    })),
  };

  return `<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Blog &amp; Guides · Shared Subscriptions in Nigeria | Duepad</title>
  <meta name="description" content="Practical guides on splitting shared family and team subscriptions, paying for USD plans in Naira, and collecting recurring group contributions without chasing friends." />
  <link rel="canonical" href="${canonical}" />

  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="Duepad Guides · Shared subscriptions without the awkward follow-up" />
  <meta property="og:description" content="Practical guides on splitting shared family and team subscriptions, USD-to-NGN pricing, and group payment collection." />
  <meta property="og:image" content="${SITE_URL}/Assets/blog/${featured.slug}.png" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Duepad Guides · Shared subscriptions without the awkward follow-up" />
  <meta name="twitter:description" content="Practical guides on splitting shared family and team subscriptions, USD-to-NGN pricing, and group payment collection." />
  <meta name="twitter:image" content="${SITE_URL}/Assets/blog/${featured.slug}.png" />

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/style.css?v=34" />
  <link rel="stylesheet" href="/blog/blog.css?v=10" />
  <link rel="icon" href="/favicon.png" type="image/png" />
  <link rel="apple-touch-icon" href="/favicon.png" />
</head>

<body>
${nav}

  <header class="blog-hero">
    <p class="section-label">Journal &amp; guides</p>
    <h1 class="blog-hero-title">Practical guides for<br /><em>shared subscriptions.</em></h1>
    <p class="blog-hero-sub">
      Clear breakdowns on splitting family and team plans, handling USD renewals in Naira, and keeping group subscriptions fair every cycle.
    </p>
  </header>

  <main class="blog-index-wrap">
    <div class="blog-filter-bar" role="tablist" aria-label="Filter articles by category">
      <button type="button" class="blog-filter-btn active" data-blog-filter="all">All (${totalCount})</button>
      ${["Guides", "Perspectives", "Playbooks", "Comparisons"]
      .map((cat) => {
        const count =
          posts.filter((p) => p.category === cat).length +
          (cat === "Comparisons" ? comparisons.length : 0);
        return `<button type="button" class="blog-filter-btn" data-blog-filter="${esc(cat)}">${esc(cat)} (${count})</button>`;
      })
      .join("\n      ")}
    </div>

    <a href="/blog/${featured.slug}" class="blog-featured" data-post-cat="${esc(featured.category)}">
      <div class="blog-cover-frame">
        <img src="/Assets/blog/${featured.slug}.webp" alt="${esc(featured.coverAlt)}" width="1200" height="630" />
      </div>
      <div class="blog-featured-body">
        <div class="blog-meta-row">
          <span class="blog-cat-pill ${getCategoryTheme(featured.category).cls}">${esc(featured.category)}</span>
          <span>${esc(featured.displayDate)}</span>
          <span>·</span>
          <span>${esc(featured.readTime)}</span>
        </div>
        <h2 class="blog-featured-title">${esc(featured.title)}</h2>
        <p class="blog-card-excerpt">${esc(featured.subtitle)}</p>
        <span class="blog-read-more">Read full guide →</span>
      </div>
    </a>

    <div class="blog-grid">
      ${gridItems
      .map(
        (item) => `<a href="${item.href}" class="blog-card" data-post-cat="${esc(item.category)}">
        <div class="blog-cover-frame">
          <img src="${item.coverSrc}" alt="${esc(item.coverAlt)}" width="1200" height="630" loading="lazy" />
        </div>
        <div class="blog-card-body">
          <div class="blog-meta-row">
            <span class="blog-cat-pill ${getCategoryTheme(item.category).cls}">${esc(item.category)}</span>
            <span>${esc(item.displayDate)}</span>
            <span>·</span>
            <span>${esc(item.readTime)}</span>
          </div>
          <h2 class="blog-card-title">${esc(item.title)}</h2>
          <p class="blog-card-excerpt">${esc(item.subtitle)}</p>
          <span class="blog-read-more">${item.ctaLabel}</span>
        </div>
      </a>`,
      )
      .join("\n")}
    </div>
  </main>

  <script>
    (function () {
      var btns = document.querySelectorAll("[data-blog-filter]");
      var items = document.querySelectorAll("[data-post-cat]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var cat = btn.getAttribute("data-blog-filter");
          btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
          items.forEach(function (el) {
            var match = cat === "all" || el.getAttribute("data-post-cat") === cat;
            el.style.display = match ? "" : "none";
          });
        });
      });
    })();
  </script>

${footerAndModals}
</body>

</html>
`;
}

function buildCompareCoverSvg(comp) {
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E6E2D9" stroke-width="1"/>
      </pattern>
      <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#1A1916" flood-opacity="0.06"/>
      </filter>
    </defs>
    <rect width="1200" height="630" fill="#F5F3EE"/>
    <rect width="1200" height="630" fill="url(#grid)" opacity="0.55"/>
    <circle cx="1020" cy="110" r="240" fill="#EAF0FB" opacity="0.8"/>
    <circle cx="180" cy="540" r="210" fill="#EAE6DC" opacity="0.7"/>
    ${duepadMarkSvg(64, 54, 38)}
    <text x="114" y="80" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="18" font-weight="600" fill="#1A1916">Duepad</text>
    <rect x="950" y="54" width="186" height="36" rx="18" fill="#EAF0FB" stroke="#C9D8F4"/>
    <text x="1043" y="77" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" font-weight="600" fill="#2B4C8C">Honest Comparison</text>

    <!-- Left: Competitor -->
    <g filter="url(#cardShadow)">
      <rect x="125" y="175" width="435" height="285" rx="22" fill="#FFFFFF" stroke="#E0DDD6"/>
      <rect x="162" y="210" width="160" height="28" rx="14" fill="#F4F1EA"/>
      <text x="242" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#6B6860">WHEN IT WINS</text>
      <text x="162" y="284" font-family="Georgia, serif" font-size="36" fill="#1A1916">${esc(comp.competitor)}</text>
      <line x1="162" y1="312" x2="522" y2="312" stroke="#ECE9E2"/>
      <text x="162" y="352" font-family="-apple-system, sans-serif" font-size="15.5" fill="#6B6860">Great for who owes what right now</text>
      <text x="162" y="384" font-family="-apple-system, sans-serif" font-size="14.5" fill="#8C887E">One-off tabs, casual chats, or DIY sheets</text>
    </g>

    <!-- VS Pill -->
    <g filter="url(#cardShadow)">
      <circle cx="600" cy="318" r="28" fill="#1A1916"/>
      <text x="600" y="324" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF">VS</text>
    </g>

    <!-- Right: Duepad -->
    <g filter="url(#cardShadow)">
      <rect x="640" y="175" width="435" height="285" rx="22" fill="#163826"/>
      <rect x="677" y="210" width="168" height="28" rx="14" fill="rgba(255,255,255,0.14)"/>
      <text x="761" y="229" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#A8E5C3">WHEN DUEPAD WINS</text>
      <text x="677" y="284" font-family="Georgia, serif" font-size="36" fill="#FFFFFF">Duepad</text>
      <line x1="677" y1="312" x2="1037" y2="312" stroke="rgba(255,255,255,0.14)"/>
      <text x="677" y="352" font-family="-apple-system, sans-serif" font-size="15.5" fill="#FFFFFF">Built for next month, and the month after</text>
      <text x="677" y="384" font-family="-apple-system, sans-serif" font-size="14.5" fill="#A8E5C3">Pre-renewal check-ins &amp; Paystack Naira splits</text>
    </g>

    <text x="600" y="575" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="14" fill="#8C887E">duepad.com/compare/${esc(comp.slug)}</text>
  </svg>`;
}

function buildComparePageHtml(comp, allComparisons) {
  const { nav, footerAndModals } = navAndModalsHtml("compare");
  const canonical = `${SITE_URL}/compare/${comp.slug}`;
  const ogPng = `${SITE_URL}/Assets/compare/${comp.slug}.png`;
  const coverSvgPath = compareCoverSrc(comp.slug);
  const otherComparisons = allComparisons.filter((c) => c.slug !== comp.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: comp.title,
        description: comp.metaDescription,
        image: [ogPng],
        datePublished: comp.publishedIso,
        dateModified: comp.updatedIso,
        author: authorJsonLd(),
        publisher: {
          "@type": "Organization",
          name: "Duepad",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
          { "@type": "ListItem", position: 3, name: comp.title, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: comp.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return `<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(comp.seoTitle)}</title>
  <meta name="description" content="${esc(comp.metaDescription)}" />
  <meta name="keywords" content="${esc(comp.keywords.join(", "))}" />
  <meta name="author" content="${esc(BLOG_AUTHOR.name)}" />
  <link rel="canonical" href="${canonical}" />

  <meta property="og:type" content="article" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${esc(comp.title)}" />
  <meta property="og:description" content="${esc(comp.metaDescription)}" />
  <meta property="og:image" content="${ogPng}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${canonical}" />
  <meta name="twitter:title" content="${esc(comp.title)}" />
  <meta name="twitter:description" content="${esc(comp.metaDescription)}" />
  <meta name="twitter:image" content="${ogPng}" />

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/style.css?v=34" />
  <link rel="stylesheet" href="/blog/blog.css?v=10" />
  <link rel="icon" href="/favicon.png" type="image/png" />
  <link rel="apple-touch-icon" href="/favicon.png" />
</head>

<body>
${nav}

  <article class="article-shell">
    <div class="article-breadcrumb" role="navigation" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span class="article-breadcrumb-sep" aria-hidden="true">/</span>
      <a href="/compare">Compare</a>
      <span class="article-breadcrumb-sep" aria-hidden="true">/</span>
      <span class="article-breadcrumb-current">${esc(comp.title)}</span>
    </div>

    <h1 class="article-title">${esc(comp.title)}</h1>
    <p class="article-subtitle">${esc(comp.subtitle)}</p>

    <div class="article-byline">
      <div class="article-byline-left">
        ${authorBylineHtml()}
        <div class="article-byline-meta">
          <span class="blog-cat-pill cat-indigo">Comparison</span>
          <span>Updated ${esc(comp.displayDate)}</span>
          <span>·</span>
          <span>${esc(comp.readTime)}</span>
        </div>
      </div>
      ${buildShareButtonsHtml(comp, canonical, true)}
    </div>

    <div class="article-hero-cover">
      <img src="${coverSvgPath}" alt="${esc(comp.coverAlt)}" width="1200" height="630" />
    </div>

    <div class="compare-verdict-grid">
      <div class="compare-verdict-card is-other">
        <h2 class="compare-verdict-title">${esc(comp.competitorWinsTitle)}</h2>
        <ul class="compare-verdict-list">
          ${comp.competitorWins.map((item) => `<li>${esc(item)}</li>`).join("\n          ")}
        </ul>
      </div>
      <div class="compare-verdict-card is-duepad">
        <h2 class="compare-verdict-title">${esc(comp.duepadWinsTitle)}</h2>
        <ul class="compare-verdict-list">
          ${comp.duepadWins.map((item) => `<li>${esc(item)}</li>`).join("\n          ")}
        </ul>
      </div>
    </div>

    <div class="article-prose">
      <h2>Side-by-side breakdown</h2>
      <div class="article-table-wrap">
        <table class="article-table">
          <thead>
            <tr>
              <th>Capability</th>
              <th>Duepad</th>
              <th>${esc(comp.competitor)}</th>
            </tr>
          </thead>
          <tbody>
            ${comp.tableRows
      .map(
        (r) => `<tr>
              <td><strong>${esc(r.feature)}</strong></td>
              <td>${esc(r.duepad)}</td>
              <td>${esc(r.other)}</td>
            </tr>`,
      )
      .join("\n            ")}
          </tbody>
        </table>
      </div>

${comp.bodyHtml}
    </div>

    <div class="article-share-bar">
      <div class="article-share-prompt">
        <strong>Deciding how to run your group's shared plans?</strong>
        <span>Share this breakdown with your group.</span>
      </div>
      ${buildShareButtonsHtml(comp, canonical, false)}
    </div>

    <div class="article-cta-box">
      <div>
        <h3>Built for next month, and the month after that.</h3>
        <p>Automate pre-renewal check-ins, fair cost splits, and Paystack Naira collection for up to 3 shared workspaces free.</p>
      </div>
      <div class="article-cta-actions">
        <a href="/#waitlist" class="article-cta-btn" data-open-waitlist>Get early access →</a>
        <a href="/#calculator" class="article-cta-link">Try split calculator</a>
      </div>
    </div>

    <section class="article-faq">
      <h2 class="article-faq-heading">Frequently asked questions</h2>
      <div class="faq-list">
        ${comp.faqs
      .map(
        (f, idx) => `<div class="faq-item${idx === 0 ? " active" : ""}">
          <button class="faq-q">
            <span>${esc(f.q)}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <div class="faq-a">
            <div class="faq-a-inner">${esc(f.a)}</div>
          </div>
        </div>`,
      )
      .join("\n")}
      </div>
    </section>

    <section class="article-related">
      <h2 class="article-related-heading">Compare others</h2>
      <div class="blog-grid">
        ${otherComparisons
      .map(
        (c) => `<a href="/compare/${c.slug}" class="blog-card">
          <div class="blog-cover-frame">
            <img src="${compareCoverSrc(c.slug)}" alt="${esc(c.coverAlt)}" loading="lazy" />
          </div>
          <div class="blog-card-body">
            <div class="blog-meta-row">
              <span class="blog-cat-pill cat-indigo">Comparison</span>
              <span>${esc(c.readTime)}</span>
            </div>
            <h3 class="blog-card-title">${esc(c.title)}</h3>
            <span class="blog-read-more">Compare side by side →</span>
          </div>
        </a>`,
      )
      .join("\n")}
      </div>
    </section>
  </article>

  <script>
    (function () {
      document.querySelectorAll("[data-copy-article-url]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var url = btn.getAttribute("data-copy-article-url") || window.location.href;
          var label = btn.querySelector("[data-copy-label]");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url);
          }
          btn.classList.add("is-copied");
          if (label) label.textContent = "Copied!";
          setTimeout(function () {
            btn.classList.remove("is-copied");
            if (label) label.textContent = "Copy link";
          }, 2000);
        });
      });
    })();
  </script>

${footerAndModals}
</body>

</html>
`;
}

function buildCompareHubHtml(comparisons, posts) {
  const { nav, footerAndModals } = navAndModalsHtml("compare");
  const canonical = `${SITE_URL}/compare`;
  const roundups = posts.filter((p) => p.category === "Comparisons");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Duepad Comparisons · Expense Splitting vs. Subscription Management",
    description: COMPARE_TAGLINE,
    url: canonical,
  };

  return `<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Compare Duepad · Expense Splitting vs. Subscription Management</title>
  <meta name="description" content="Honest comparisons of Duepad vs. Subify, Subby, Splitwise, Spliiit, SubTracker, WhatsApp, and Google Sheets for shared subscription management." />
  <link rel="canonical" href="${canonical}" />

  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="Compare Duepad · Expense Splitting vs. Subscription Management" />
  <meta property="og:description" content="${esc(COMPARE_TAGLINE)}" />
  <meta property="og:image" content="${SITE_URL}/Assets/compare/splitwise.png" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Compare Duepad · Expense Splitting vs. Subscription Management" />
  <meta name="twitter:description" content="${esc(COMPARE_TAGLINE)}" />
  <meta name="twitter:image" content="${SITE_URL}/Assets/compare/splitwise.png" />

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/style.css?v=34" />
  <link rel="stylesheet" href="/blog/blog.css?v=10" />
  <link rel="icon" href="/favicon.png" type="image/png" />
  <link rel="apple-touch-icon" href="/favicon.png" />
</head>

<body>
${nav}

  <header class="blog-hero">
    <p class="section-label">Compare</p>
    <h1 class="blog-hero-title">Expense splitting vs.<br /><em>subscription management.</em></h1>
    <div class="compare-thesis-banner">
      "${esc(COMPARE_TAGLINE)}"
    </div>
    <p class="blog-hero-sub">
      Every tool below is good at what it was designed for. Here is an honest look at when another app fits your group better, and when Duepad saves you hours every month.
    </p>
  </header>

  <main class="blog-index-wrap">
    <div class="blog-grid">
      ${comparisons
      .map(
        (c) => `<a href="/compare/${c.slug}" class="blog-card">
        <div class="blog-cover-frame">
          <img src="${compareCoverSrc(c.slug)}" alt="${esc(c.coverAlt)}" width="1200" height="630" />
        </div>
        <div class="blog-card-body">
          <div class="blog-meta-row">
            <span class="blog-cat-pill cat-indigo">Head-to-Head</span>
            <span>${esc(c.readTime)}</span>
          </div>
          <h2 class="blog-card-title">${esc(c.title)}</h2>
          <p class="blog-card-excerpt">${esc(c.subtitle)}</p>
          <span class="blog-read-more">Read comparison →</span>
        </div>
      </a>`,
      )
      .join("\n")}
    </div>

    ${roundups.length
      ? `<h2 class="compare-hub-section-title">Multi-app roundups &amp; alternatives</h2>
    <div class="blog-grid">
      ${roundups
        .map(
          (p) => `<a href="/blog/${p.slug}" class="blog-card">
        <div class="blog-cover-frame">
          <img src="/Assets/blog/${p.slug}.webp" alt="${esc(p.coverAlt)}" width="1200" height="630" loading="lazy" />
        </div>
        <div class="blog-card-body">
          <div class="blog-meta-row">
            <span class="blog-cat-pill cat-indigo">Roundup</span>
            <span>${esc(p.readTime)}</span>
          </div>
          <h3 class="blog-card-title">${esc(p.title)}</h3>
          <p class="blog-card-excerpt">${esc(p.subtitle)}</p>
          <span class="blog-read-more">Read roundup →</span>
        </div>
      </a>`,
        )
        .join("\n")}
    </div>`
      : ""
    }
  </main>

${footerAndModals}
</body>

</html>
`;
}

function buildSitemapXml(posts, comparisons) {
  const today = "2026-12-10";
  const staticPages = [
    { loc: `${SITE_URL}/`, lastmod: today, priority: "1.0" },
    { loc: `${SITE_URL}/compare`, lastmod: today, priority: "0.9" },
    ...comparisons.map((c) => ({
      loc: `${SITE_URL}/compare/${c.slug}`,
      lastmod: c.updatedIso,
      priority: "0.85",
    })),
    { loc: `${SITE_URL}/blog`, lastmod: today, priority: "0.9" },
    ...posts.map((p) => ({
      loc: `${SITE_URL}/blog/${p.slug}`,
      lastmod: p.updatedIso,
      priority: "0.8",
    })),
    { loc: `${SITE_URL}/privacy`, lastmod: today, priority: "0.4" },
    { loc: `${SITE_URL}/terms`, lastmod: today, priority: "0.4" },
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages
      .map(
        (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`,
      )
      .join("\n")}
</urlset>
`;
}

for (const post of POSTS) {
  if (!post.customCover) {
    const svg = buildCoverSvg(post);
    fs.writeFileSync(path.join(ASSETS_BLOG_DIR, `${post.slug}.svg`), svg, "utf8");
  }
  const html = buildArticleHtml(post, POSTS);
  const postDir = path.join(BLOG_DIR, post.slug);
  fs.mkdirSync(postDir, { recursive: true });
  fs.writeFileSync(path.join(postDir, "index.html"), html, "utf8");
  const legacyFlatFile = path.join(BLOG_DIR, `${post.slug}.html`);
  if (fs.existsSync(legacyFlatFile)) {
    fs.unlinkSync(legacyFlatFile);
  }
}

fs.writeFileSync(path.join(BLOG_DIR, "index.html"), buildBlogIndexHtml(POSTS, COMPARISONS), "utf8");

for (const comp of COMPARISONS) {
  if (!comp.customCover) {
    const svg = buildCompareCoverSvg(comp);
    fs.writeFileSync(path.join(ASSETS_COMPARE_DIR, `${comp.slug}.svg`), svg, "utf8");
  }
  const html = buildComparePageHtml(comp, COMPARISONS);
  const compDir = path.join(COMPARE_DIR, comp.slug);
  fs.mkdirSync(compDir, { recursive: true });
  fs.writeFileSync(path.join(compDir, "index.html"), html, "utf8");
}
fs.writeFileSync(
  path.join(COMPARE_DIR, "index.html"),
  buildCompareHubHtml(COMPARISONS, POSTS),
  "utf8",
);

// Redirect legacy /blog/duepad-vs-splitwise-recurring-subscriptions -> /compare/splitwise
const legacySplitwiseDir = path.join(
  BLOG_DIR,
  "duepad-vs-splitwise-recurring-subscriptions",
);
fs.mkdirSync(legacySplitwiseDir, { recursive: true });
fs.writeFileSync(
  path.join(legacySplitwiseDir, "index.html"),
  `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta http-equiv="refresh" content="0; url=/compare/splitwise"/><link rel="canonical" href="${SITE_URL}/compare/splitwise"/><title>Redirecting to Duepad vs. Splitwise</title></head><body><p>Redirecting to <a href="/compare/splitwise">Duepad vs. Splitwise</a>...</p></body></html>`,
  "utf8",
);

fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  buildSitemapXml(POSTS, COMPARISONS),
  "utf8",
);

console.log(
  `Built ${POSTS.length} blog posts, ${COMPARISONS.length} /compare pages, SVG covers, and sitemap.xml.`,
);
