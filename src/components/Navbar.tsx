import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X, ArrowLeft } from 'lucide-react';
import { BkMonogram } from './BkMonogram';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  isResumePage: boolean;
  onNavigateHome: (sectionId?: string) => void;
}

export function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  isResumePage,
  onNavigateHome,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="no-print fixed top-3 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="liquid-glass-nav rounded-2xl px-3 sm:px-5 h-14 flex items-center justify-between gap-4">
          {/* Zone 1: BK Monogram Brand Mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group focus-visible:rounded-xl"
            aria-label="Bingi Karthik — Return to Home"
          >
            <BkMonogram size="sm" className="transition-transform duration-200 group-hover:scale-[1.03]" />
            <span className="font-display text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 hidden sm:inline whitespace-nowrap">
              Bingi Karthik
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          {!isResumePage ? (
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-2"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors duration-150 ${
                      isActive
                        ? 'text-zinc-950 dark:text-white bg-zinc-950/[0.07] dark:bg-white/[0.11]'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          ) : (
            <nav aria-label="Resume navigation" className="hidden lg:flex items-center">
              <button
                type="button"
                onClick={() => onNavigateHome('home')}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to Portfolio
              </button>
            </nav>
          )}

          {/* Zone 3: Theme Switcher & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {isResumePage && (
              <button
                type="button"
                onClick={() => onNavigateHome('home')}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Portfolio
              </button>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-zinc-950/10 dark:border-white/12 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-950/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {!isResumePage && (
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-menu"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-zinc-950/10 dark:border-white/12 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-950/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Responsive Mobile Dropdown Menu */}
        {mobileOpen && !isResumePage && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="lg:hidden mt-2 liquid-glass-nav rounded-2xl p-3 grid grid-cols-2 gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2.5 text-sm font-medium rounded-xl transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-950/5 dark:hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
