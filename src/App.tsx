import { useCallback, useEffect, useState } from 'react';
import {
  PERSONAL_INFO,
  VERIFIED_GITHUB_FALLBACK,
  type GitHubProfileSnapshot,
  type GitHubRepoSummary,
} from './data/portfolio';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubSection } from './components/GitHubSection';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { ResumeSection } from './components/ResumeSheet';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'bk-theme';
const GITHUB_CACHE_KEY = 'bk-github-cache-v1';
const GITHUB_CACHE_TTL_MS = 10 * 60 * 1000;

function getInitialDarkState(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
  } catch {
    return true;
  }
}

function isResumePath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/resume';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);
  const [isResumePage, setIsResumePage] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isResumePath(window.location.pathname) : false,
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [githubProfile, setGithubProfile] = useState<GitHubProfileSnapshot>(
    VERIFIED_GITHUB_FALLBACK,
  );
  const [githubLoading, setGithubLoading] = useState<boolean>(false);
  const [githubError, setGithubError] = useState<string | null>(null);

  // Sync Tailwind v4 dark mode class and theme-color meta tag
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors in restricted frames
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#060608' : '#F5F5F7');
    }
  }, [isDark]);

  // Sync browser back/forward navigation between / and /resume
  useEffect(() => {
    const onPopState = () => {
      setIsResumePage(isResumePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title for dedicated resume view
  useEffect(() => {
    document.title = isResumePage
      ? 'Resume — Bingi Karthik | Aspiring DevOps & Cloud Engineer'
      : 'Bingi Karthik — Aspiring DevOps & Cloud Engineer';
  }, [isResumePage]);

  // Track active section smoothly while scrolling main page
  useEffect(() => {
    if (isResumePage) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isResumePage]);

  // Lightweight GitHub fetch with localStorage cache, server proxy, direct public fallback, and verified snapshot fallback
  const loadGitHubProfile = useCallback(async (forceRefresh = false) => {
    if (!forceRefresh) {
      try {
        const raw = window.localStorage.getItem(GITHUB_CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { savedAt: number; data: GitHubProfileSnapshot };
          if (Date.now() - parsed.savedAt < GITHUB_CACHE_TTL_MS && parsed.data?.repos?.length) {
            setGithubProfile({ ...parsed.data, source: 'cache' });
            return;
          }
        }
      } catch {
        // Ignore corrupt cache entries
      }
    }

    setGithubLoading(true);
    setGithubError(null);

    try {
      const apiRes = await fetch(
        forceRefresh ? '/api/github?refresh=1' : '/api/github',
        { headers: { Accept: 'application/json' } },
      );

      if (apiRes.ok) {
        const payload = (await apiRes.json()) as GitHubProfileSnapshot;
        if (payload?.login && Array.isArray(payload.repos)) {
          setGithubProfile(payload);
          try {
            window.localStorage.setItem(
              GITHUB_CACHE_KEY,
              JSON.stringify({ savedAt: Date.now(), data: payload }),
            );
          } catch {
            // Ignore storage errors
          }
          setGithubLoading(false);
          return;
        }
      }
    } catch {
      // Fall through to direct public GitHub REST API (supports static deployments like GitHub Pages)
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PERSONAL_INFO.githubUsername}`, {
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(
          `https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?per_page=100&sort=updated`,
          { headers: { Accept: 'application/vnd.github+json' } },
        ),
      ]);

      if (userRes.ok && reposRes.ok) {
        const user = await userRes.json();
        const repos = (await reposRes.json()) as GitHubRepoSummary[];
        const liveSnapshot: GitHubProfileSnapshot = {
          login: user.login || PERSONAL_INFO.githubUsername,
          name: PERSONAL_INFO.fullName,
          location: user.location || 'Hyderabad',
          public_repos:
            typeof user.public_repos === 'number'
              ? user.public_repos
              : VERIFIED_GITHUB_FALLBACK.public_repos,
          followers: typeof user.followers === 'number' ? user.followers : 0,
          following: typeof user.following === 'number' ? user.following : 0,
          html_url: user.html_url || PERSONAL_INFO.githubUrl,
          created_at: user.created_at || VERIFIED_GITHUB_FALLBACK.created_at,
          repos: Array.isArray(repos) ? repos : VERIFIED_GITHUB_FALLBACK.repos,
          fetchedAt: new Date().toISOString(),
          source: 'live',
        };
        setGithubProfile(liveSnapshot);
        try {
          window.localStorage.setItem(
            GITHUB_CACHE_KEY,
            JSON.stringify({ savedAt: Date.now(), data: liveSnapshot }),
          );
        } catch {
          // Ignore storage errors
        }
        setGithubLoading(false);
        return;
      }
    } catch {
      // Fall back to verified snapshot
    }

    setGithubProfile(VERIFIED_GITHUB_FALLBACK);
    setGithubError(
      'GitHub API is currently rate-limited or offline — displaying the verified repository snapshot.',
    );
    setGithubLoading(false);
  }, []);

  useEffect(() => {
    void loadGitHubProfile(false);
  }, [loadGitHubProfile]);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      if (isResumePage) {
        window.history.pushState({}, '', '/');
        setIsResumePage(false);
        if (sectionId) {
          setTimeout(() => {
            const target = document.getElementById(sectionId);
            target?.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(sectionId);
          }, 50);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (sectionId) {
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(sectionId);
      }
    },
    [isResumePage],
  );

  const handleOpenResumePage = useCallback(() => {
    window.history.pushState({}, '', '/resume');
    setIsResumePage(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#060608] text-[#0A0A0C] dark:text-[#F5F5F7] transition-colors duration-200">
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-zinc-950 focus:text-white dark:focus:bg-white dark:focus:text-zinc-950 text-sm font-medium"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        isResumePage={isResumePage}
        onNavigateHome={handleNavigateHome}
      />

      <main id="main-content">
        {isResumePage ? (
          <ResumeSection standalone />
        ) : (
          <>
            <HeroSection
              onNavigateSection={handleNavigateHome}
              onOpenResumePage={handleOpenResumePage}
              publicRepoCount={githubProfile.public_repos}
            />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <GitHubSection
              profile={githubProfile}
              loading={githubLoading}
              error={githubError}
              onRefresh={() => void loadGitHubProfile(true)}
            />
            <EducationExperienceSection />
            <ResumeSection onOpenStandalone={handleOpenResumePage} />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateHome} />
    </div>
  );
}
