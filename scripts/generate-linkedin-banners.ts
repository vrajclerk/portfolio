import fs from "fs";
import path from "path";

const outputDir = path.resolve(process.cwd(), "public/media");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const artifactDir = "C:\\Users\\vrajc\\.gemini\\antigravity\\brain\\f46e8c4a-24a7-417f-8544-c881a89af29f";

// =============================================================================
// PRESET 1: "Sleek Minimal Systems" (High Contrast, Bold, Zero Clutter)
// Designed for 100% legibility on mobile & desktop screens
// =============================================================================
function generateBanner1_SleekMinimal(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1584 396" width="1584" height="396">
  <defs>
    <!-- Rich Orange Glow -->
    <radialGradient id="bg-glow" cx="85%" cy="35%" r="55%">
      <stop offset="0%" stop-color="#FF6B00" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#FF6B00" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="cyan-glow" cx="45%" cy="90%" r="40%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0" />
    </radialGradient>
    <!-- Clean Minimal Grid -->
    <pattern id="clean-grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255, 255, 255, 0.04)" stroke-width="1" />
      <circle cx="48" cy="48" r="1.2" fill="rgba(255, 107, 0, 0.4)" />
    </pattern>
  </defs>

  <!-- Deep Obsidian Solid Background -->
  <rect width="1584" height="396" fill="#0A0E17" />
  <rect width="1584" height="396" fill="url(#bg-glow)" />
  <rect width="1584" height="396" fill="url(#cyan-glow)" />
  <rect width="1584" height="396" fill="url(#clean-grid)" />

  <!-- Subtle Top & Bottom Architectural Accent Lines -->
  <line x1="0" y1="0" x2="1584" y2="0" stroke="#FF6B00" stroke-width="3" />
  <line x1="390" y1="0" x2="390" y2="396" stroke="rgba(255, 255, 255, 0.04)" stroke-width="1" stroke-dasharray="6,6" />

  <!-- Corner Brackets -->
  <g stroke="#FF6B00" stroke-width="2" fill="none" opacity="0.7">
    <path d="M 28 44 L 28 28 L 44 28" />
    <path d="M 1556 44 L 1556 28 L 1540 28" />
    <path d="M 28 352 L 28 368 L 44 368" />
    <path d="M 1556 352 L 1556 368 L 1540 368" />
  </g>

  <!-- Left Safe-Zone Visual: Elegant Concentric Node Rings (Frames avatar gracefully) -->
  <g transform="translate(185, 200)" opacity="0.35">
    <circle cx="0" cy="0" r="145" fill="none" stroke="rgba(255, 107, 0, 0.2)" stroke-width="1.5" stroke-dasharray="8,8" />
    <circle cx="0" cy="0" r="105" fill="none" stroke="rgba(56, 189, 248, 0.25)" stroke-width="1.5" />
    <circle cx="0" cy="0" r="65" fill="none" stroke="rgba(255, 255, 255, 0.1)" stroke-width="1" />
    <line x1="0" y1="0" x2="180" y2="-60" stroke="#FF6B00" stroke-width="1.5" />
    <line x1="0" y1="0" x2="200" y2="40" stroke="#38BDF8" stroke-width="1.5" />
    <circle cx="180" cy="-60" r="5" fill="#FF6B00" />
    <circle cx="200" cy="40" r="5" fill="#38BDF8" />
  </g>

  <!-- ================= MAIN CONTENT: BOLD, LARGE, ZERO CLUTTER ================= -->
  <g transform="translate(430, 95)">
    
    <!-- Top Credential Pill: High Contrast & Crisp -->
    <g transform="translate(0, 0)">
      <rect width="280" height="32" rx="16" fill="rgba(255, 107, 0, 0.12)" stroke="#FF6B00" stroke-width="1.5" />
      <circle cx="18" cy="16" r="4.5" fill="#FF6B00" />
      <text x="32" y="21" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="1">SOFTWARE DEVELOPER @ TECHLUSION</text>
    </g>

    <!-- Large Bold Headline: 52px, Instant Readability -->
    <text x="0" y="82" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="52" font-weight="900" letter-spacing="-1">
      Scalable Backend Systems &amp; APIs
    </text>

    <!-- Subtitle: 25px, Vibrant Orange, High Contrast -->
    <text x="0" y="130" fill="#FF8A00" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="25" font-weight="700" letter-spacing="-0.2">
      Python  •  FastAPI  •  PostgreSQL  •  AWS Cloud  •  OpenSearch
    </text>

    <!-- Supporting Value Statement: 19px, Crisp Slate White -->
    <text x="0" y="174" fill="#E2E8F0" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="19" font-weight="500">
      Building high-throughput microservices, distributed search &amp; cloud infrastructure.
    </text>

    <!-- Cloud Partner Proof (Right bottom corner) -->
    <g transform="translate(0, 222)">
      <text x="0" y="16" fill="#94A3B8" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="14" font-weight="600" letter-spacing="0.5">
        OFFICIAL CLOUD PARTNERS: <tspan fill="#FF9900" font-weight="800">AWS</tspan>  •  <tspan fill="#38BDF8" font-weight="800">Azure</tspan>  •  <tspan fill="#FFFFFF" font-weight="800">Google Cloud</tspan>
      </text>
    </g>

  </g>
</svg>`;
}

// =============================================================================
// PRESET 2: "The 3-Pillar Systems Focus" (Bold, Modern, Ultra Clear)
// =============================================================================
function generateBanner2_ThreePillars(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1584 396" width="1584" height="396">
  <defs>
    <radialGradient id="pillar-glow" cx="80%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="1584" height="396" fill="#080C14" />
  <rect width="1584" height="396" fill="url(#pillar-glow)" />

  <!-- Subtle Horizontal Grid Lines -->
  <line x1="0" y1="99" x2="1584" y2="99" stroke="rgba(255, 255, 255, 0.03)" stroke-width="1" />
  <line x1="0" y1="198" x2="1584" y2="198" stroke="rgba(255, 255, 255, 0.03)" stroke-width="1" />
  <line x1="0" y1="297" x2="1584" y2="297" stroke="rgba(255, 255, 255, 0.03)" stroke-width="1" />

  <!-- Accent Top Border -->
  <rect width="1584" height="3" fill="#38BDF8" />

  <!-- ================= 3 BOLD PILLARS ================= -->
  <g transform="translate(430, 85)">
    
    <text x="0" y="0" fill="#38BDF8" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="14" font-weight="800" letter-spacing="2">
      PYTHON &amp; BACKEND SYSTEMS ENGINEER
    </text>

    <!-- Three Giant Punchy Lines -->
    <text x="0" y="58" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="44" font-weight="900" letter-spacing="-1">
      High-Throughput APIs.
    </text>
    <text x="0" y="112" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="44" font-weight="900" letter-spacing="-1">
      Distributed Search. <tspan fill="#38BDF8">Cloud Scale.</tspan>
    </text>

    <!-- High-Contrast Tech Stack -->
    <g transform="translate(0, 168)">
      <text x="0" y="0" fill="#CBD5E1" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="22" font-weight="700">
        FastAPI  <tspan fill="#38BDF8">•</tspan>  PostgreSQL  <tspan fill="#38BDF8">•</tspan>  AWS Cloud  <tspan fill="#38BDF8">•</tspan>  OpenSearch  <tspan fill="#38BDF8">•</tspan>  Docker
      </text>
      <text x="0" y="32" fill="#94A3B8" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="15" font-weight="600">
        Software Developer @ Techlusion
      </text>
    </g>

  </g>
</svg>`;
}

// =============================================================================
// PRESET 3: "Techlusion Cloud Partner (Clean & Elevated)"
// Upgraded version of his original banner with 10x better typography & breathing room
// =============================================================================
function generateBanner3_TechlusionClean(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1584 396" width="1584" height="396">
  <defs>
    <linearGradient id="tc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B0F19" />
      <stop offset="50%" stop-color="#111827" />
      <stop offset="100%" stop-color="#19112E" />
    </linearGradient>
    <linearGradient id="iris-accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7C3AED" />
      <stop offset="50%" stop-color="#C084FC" />
      <stop offset="100%" stop-color="#EC4899" />
    </linearGradient>
  </defs>

  <rect width="1584" height="396" fill="url(#tc-grad)" />
  <rect width="1584" height="3" fill="url(#iris-accent)" />

  <!-- Left Side: Techlusion Company Credentials -->
  <g transform="translate(410, 110)">
    <!-- Aperture Hexagon -->
    <g transform="scale(0.58)">
      <polygon points="50,5 90,27 90,45 60,35 50,20" fill="url(#iris-accent)" opacity="0.9" />
      <polygon points="90,27 90,73 75,70 65,45 60,35" fill="url(#iris-accent)" opacity="0.95" />
      <polygon points="90,73 50,95 40,80 50,55 65,45" fill="url(#iris-accent)" opacity="0.85" />
      <polygon points="50,95 10,73 10,55 40,65 40,80" fill="url(#iris-accent)" opacity="0.9" />
      <polygon points="10,73 10,27 25,30 35,55 40,65" fill="url(#iris-accent)" opacity="0.95" />
      <polygon points="10,27 50,5 60,20 50,45 35,55" fill="url(#iris-accent)" opacity="0.85" />
      <polygon points="50,32 65,42 65,58 50,68 35,58 35,42" fill="#0F172A" />
    </g>

    <!-- Company Name -->
    <g transform="translate(74, 4)">
      <text x="0" y="26" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="30" font-weight="900" letter-spacing="1">TECHLUSION</text>
      <text x="0" y="48" fill="#C084FC" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="3">INSPIRE. CREATE. INNOVATE</text>
    </g>

    <!-- Cloud Partner Row -->
    <g transform="translate(0, 95)">
      <text x="0" y="16" fill="#94A3B8" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="600" letter-spacing="0.5">TRUSTED CLOUD PARTNERS</text>
      <g transform="translate(0, 26)">
        <text x="0" y="22" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="800">
          <tspan fill="#FF9900">AWS</tspan>  •  <tspan fill="#38BDF8">Azure</tspan>  •  <tspan fill="#34A853">Google Cloud</tspan>
        </text>
      </g>
    </g>
  </g>

  <!-- Glowing Divider Line -->
  <g transform="translate(760, 60)">
    <line x1="0" y1="0" x2="0" y2="280" stroke="rgba(255, 255, 255, 0.12)" stroke-width="1" />
    <line x1="0" y1="50" x2="0" y2="230" stroke="url(#iris-accent)" stroke-width="2" />
  </g>

  <!-- Right Side: Vraj Clerk & Engineering Focus -->
  <g transform="translate(810, 105)">
    <text x="0" y="0" fill="#E879F9" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="800" letter-spacing="1.5">
      BACKEND &amp; CLOUD SYSTEMS
    </text>

    <!-- Big Bold Value -->
    <text x="0" y="48" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="40" font-weight="900" letter-spacing="-0.5">
      Transforming Industries With
    </text>
    <text x="0" y="94" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="40" font-weight="900" letter-spacing="-0.5">
      Scalable Technology.
    </text>

    <!-- Tech Stack -->
    <text x="0" y="146" fill="#E2E8F0" font-family="'Plus Jakarta Sans', sans-serif" font-size="20" font-weight="700">
      Python  •  FastAPI  •  PostgreSQL  •  OpenSearch  •  AWS
    </text>
    <text x="0" y="176" fill="#C084FC" font-family="'Plus Jakarta Sans', sans-serif" font-size="15" font-weight="600">
      Software Developer — Vraj Clerk
    </text>
  </g>
</svg>`;
}

// =============================================================================
// PRESET 4: "Nordic Minimalist" (Clean Light Mode, High Contrast)
// =============================================================================
function generateBanner4_NordicLight(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1584 396" width="1584" height="396">
  <!-- Crisp Light Slate / Frost Background -->
  <rect width="1584" height="396" fill="#F8FAFC" />

  <!-- Subtle Light Grid -->
  <pattern id="light-grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(15, 23, 42, 0.04)" stroke-width="1" />
  </pattern>
  <rect width="1584" height="396" fill="url(#light-grid)" />

  <line x1="0" y1="0" x2="1584" y2="0" stroke="#0284C7" stroke-width="3" />

  <!-- Right Accent Architectural Arc -->
  <circle cx="1450" cy="200" r="280" fill="none" stroke="rgba(2, 132, 199, 0.08)" stroke-width="1.5" />
  <circle cx="1450" cy="200" r="180" fill="none" stroke="rgba(2, 132, 199, 0.12)" stroke-width="1.5" stroke-dasharray="6,6" />

  <!-- ================= MAIN CONTENT (Ultra High Contrast Dark on Light) ================= -->
  <g transform="translate(430, 95)">
    <g transform="translate(0, 0)">
      <rect width="270" height="30" rx="15" fill="#E0F2FE" stroke="#BAE6FD" stroke-width="1" />
      <circle cx="16" cy="15" r="4" fill="#0284C7" />
      <text x="30" y="20" fill="#0369A1" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="800" letter-spacing="1">SOFTWARE DEVELOPER @ TECHLUSION</text>
    </g>

    <text x="0" y="76" fill="#0F172A" font-family="'Plus Jakarta Sans', sans-serif" font-size="48" font-weight="900" letter-spacing="-1">
      Scalable Backend Systems &amp; APIs
    </text>

    <text x="0" y="122" fill="#0284C7" font-family="'Plus Jakarta Sans', sans-serif" font-size="24" font-weight="700">
      Python  •  FastAPI  •  PostgreSQL  •  AWS Cloud  •  OpenSearch
    </text>

    <text x="0" y="162" fill="#475569" font-family="'Plus Jakarta Sans', sans-serif" font-size="18" font-weight="500">
      Architecting high-throughput microservices, distributed search &amp; cloud solutions.
    </text>

    <g transform="translate(0, 210)">
      <text x="0" y="16" fill="#64748B" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700">
        CLOUD PARTNERS: <tspan fill="#D97706">AWS</tspan>  •  <tspan fill="#0284C7">Azure</tspan>  •  <tspan fill="#16A34A">Google Cloud</tspan>
      </text>
    </g>
  </g>
</svg>`;
}

// Generate all files
const banners = [
  { name: "linkedin-banner-sleek-minimal.svg", content: generateBanner1_SleekMinimal() },
  { name: "linkedin-banner-three-pillars.svg", content: generateBanner2_ThreePillars() },
  { name: "linkedin-banner-techlusion-clean.svg", content: generateBanner3_TechlusionClean() },
  { name: "linkedin-banner-nordic-light.svg", content: generateBanner4_NordicLight() },
  // Also overwrite the original filenames for compatibility
  { name: "linkedin-banner-dark-systems.svg", content: generateBanner1_SleekMinimal() },
  { name: "linkedin-banner-techlusion-pro.svg", content: generateBanner3_TechlusionClean() },
  { name: "linkedin-banner-minimalist.svg", content: generateBanner2_ThreePillars() },
  { name: "linkedin-banner-terminal-hud.svg", content: generateBanner4_NordicLight() },
];

for (const b of banners) {
  const filePath = path.join(outputDir, b.name);
  fs.writeFileSync(filePath, b.content, "utf-8");
  console.log(`Generated: ${filePath}`);
}

if (fs.existsSync(artifactDir)) {
  for (const b of banners) {
    fs.writeFileSync(path.join(artifactDir, b.name), b.content, "utf-8");
  }
  console.log(`Copied SVGs to artifact directory: ${artifactDir}`);
}
