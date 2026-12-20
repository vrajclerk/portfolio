/**
 * Frontend route-group layout.
 *
 * Imports the full Tailwind CSS stylesheet (including preflight) that applies
 * only to public-facing pages grouped under (frontend). The Payload admin
 * uses a separate CSS entry without preflight (D5).
 *
 * Sets up Google Fonts via next/font and provides site-wide layout structure
 * including Header and Footer powered by SiteSettings global.
 */

import { Suspense } from "react";
import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/MotionProvider";
import { PortfolioBackground, type BackgroundStyle } from "@/components/PortfolioBackground";
import { CustomCursor } from "@/components/CustomCursor";
import { TerminalDrawer } from "@/components/TerminalDrawer";
import { CommandPalette } from "@/components/CommandPalette";
import {
  getHomepageSettings,
  getProfile,
  getPublishedPosts,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/cms";
import { getLiveSiteUrl } from "@/utilities/siteUrl";
import "@/styles/globals.css";

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

// ---------------------------------------------------------------------------
// Fonts
// ---------------------------------------------------------------------------

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

// ---------------------------------------------------------------------------
// Dynamic Metadata
// ---------------------------------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = settings.siteName || "Developer Portfolio";
  const siteUrl = getLiveSiteUrl(settings.siteUrl);
  const defaultDesc =
    settings.defaultDescription ||
    "Software engineer portfolio specializing in backend systems, TypeScript architectures, and modern web applications.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      template: `%s | ${siteName}`,
      default: siteName,
    },
    description: defaultDesc,
    alternates: {
      canonical: "/",
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title: siteName,
      description: defaultDesc,
      url: siteUrl,
      images: [
        {
          url: `${siteUrl.replace(/\/$/, "")}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${siteName} — Software Engineer & Systems Architect`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteName,
      description: defaultDesc,
      images: [`${siteUrl.replace(/\/$/, "")}/opengraph-image`],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
  };
}

// ---------------------------------------------------------------------------
// Layout component
// ---------------------------------------------------------------------------

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [siteSettings, homepageSettings, profile, projects, posts] = await Promise.all([
    getSiteSettings(),
    getHomepageSettings(),
    getProfile(),
    getPublishedProjects({ limit: 12 }),
    getPublishedPosts({ limit: 12 }),
  ]);

  const showProjects =
    homepageSettings.sectionsVisibility?.showProjects !== false;
  const showBlog = homepageSettings.sectionsVisibility?.showPosts !== false;

  const animConfig = homepageSettings.animationConfig;
  const motionAttr = animConfig?.enabled === false ? "disabled" : "enabled";
  const speedAttr = animConfig?.speed || "normal";
  const intensityAttr = animConfig?.intensity || "balanced";
  const backgroundStyle = (homepageSettings.themeConfig?.backgroundStyle ||
    "aurora") as BackgroundStyle;
  const defaultThemeMode =
    homepageSettings.themeConfig?.defaultMode === "light" ? "light" : "dark";
  const enableBackgroundAnimation =
    animConfig?.enabled !== false && animConfig?.enableBackgroundTopology !== false;
  const enableCustomCursor =
    animConfig?.enabled !== false && animConfig?.enableCustomCursor !== false;

  const lightAccent =
    homepageSettings.themeConfig?.lightAccent &&
    HEX_COLOR_RE.test(homepageSettings.themeConfig.lightAccent.trim())
      ? homepageSettings.themeConfig.lightAccent.trim()
      : null;
  const darkAccent =
    homepageSettings.themeConfig?.darkAccent &&
    HEX_COLOR_RE.test(homepageSettings.themeConfig.darkAccent.trim())
      ? homepageSettings.themeConfig.darkAccent.trim()
      : null;

  const accentOverrideCss = [
    lightAccent ? `:root { --accent: ${lightAccent}; }` : "",
    darkAccent ? `.dark, [data-theme="dark"] { --accent: ${darkAccent}; --badge-accent: ${darkAccent}; }` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const publicEmail = siteSettings.publicEmail || "vrajclerk04@gmail.com";
  const resumeUrl =
    profile.resumeFile &&
    typeof profile.resumeFile === "object" &&
    "url" in profile.resumeFile &&
    profile.resumeFile.url
      ? (profile.resumeFile.url as string)
      : "/media/VRAJ_Python_Developer.pdf";

  const socialLinks = siteSettings.socialLinks || [];
  const githubUrl =
    socialLinks.find((l) => l.label.toLowerCase().includes("github"))?.url ||
    "https://github.com/vrajclerk";
  const linkedinUrl =
    socialLinks.find((l) => l.label.toLowerCase().includes("linkedin"))?.url ||
    "https://linkedin.com/in/vraj-clerk";

  const terminalProjects = projects.map((p) => ({
    title: p.title,
    slug: p.slug,
    projectType: p.projectType,
    role: p.role,
  }));

  const terminalSkills = (profile.skills || []).map((g) => ({
    category: g.category,
    items: (g.items || []).map((i) => ({ name: i.name })),
  }));

  const terminalExperiences = (profile.experience || []).map((e) => ({
    role: e.role,
    organization: e.organization,
    period: e.current ? "Present" : undefined,
    summary: e.summary,
  }));

  const paletteProjects = projects.map((p) => ({
    title: p.title,
    slug: p.slug,
    projectType: p.projectType,
  }));

  const palettePosts = posts.map((p) => ({
    title: p.title,
    slug: p.slug,
  }));

  return (
    <html
      lang="en"
      className={defaultThemeMode === "light" ? "h-full" : "dark h-full"}
      data-theme={defaultThemeMode}
      data-bg-style={backgroundStyle}
      data-motion={motionAttr}
      data-motion-speed={speedAttr}
      data-motion-intensity={intensityAttr}
      suppressHydrationWarning
    >
      <head>
        {accentOverrideCss && (
          <style dangerouslySetInnerHTML={{ __html: accentOverrideCss }} />
        )}
        {/* Inline script to prevent theme flash; falls back to CMS defaultMode */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=${JSON.stringify(defaultThemeMode)};var s=localStorage.getItem('theme');var m=s==='light'||s==='dark'?s:d;if(m==='light'){document.documentElement.classList.remove('dark');document.documentElement.setAttribute('data-theme','light');}else{document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} flex min-h-full flex-col font-sans antialiased`}
      >
        <MotionProvider enabled={animConfig?.enabled !== false}>
          <CustomCursor enabled={enableCustomCursor} />
          <CommandPalette
            projects={paletteProjects}
            posts={palettePosts}
            email={publicEmail}
            resumeUrl={resumeUrl}
            showProjects={showProjects}
            showBlog={showBlog}
          />
          <TerminalDrawer
            headline={profile.headline}
            email={publicEmail}
            githubUrl={githubUrl}
            linkedinUrl={linkedinUrl}
            projects={terminalProjects}
            skills={terminalSkills}
            experiences={terminalExperiences}
            resumeUrl={resumeUrl}
          />
          {/* Skip to main content link for keyboard and screen reader accessibility (WCAG 2.2 AA) */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Skip to main content
          </a>

          <div className="relative flex min-h-screen flex-col bg-background text-foreground isolate">
            <PortfolioBackground
              styleMode={backgroundStyle}
              intensity={intensityAttr}
              enabled={enableBackgroundAnimation}
            />
            <div className="relative z-10 flex min-h-screen flex-col">
              <Suspense fallback={<div className="h-16 w-full border-b border-border/70" />}>
                <Header
                  siteName={siteSettings.siteName}
                  showProjects={showProjects}
                  showBlog={showBlog}
                />
              </Suspense>
              <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
                {children}
              </main>
              <Footer
                siteSettings={siteSettings}
                statusLabel={profile.availability?.statusLabel}
                showProjects={showProjects}
                showBlog={showBlog}
              />
            </div>
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
