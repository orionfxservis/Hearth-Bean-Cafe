import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCafeContent } from '../context/CafeContentContext';
import { PAGE_SEO, PageId } from '../data/cafeData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_PAGES: PageId[] = ['home', 'about', 'menu', 'contact'];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { content } = useCafeContent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [scrollActivePage, setScrollActivePage] = useState<PageId>('home');

  useEffect(() => {
    const checkScroll = () => {
      const headerHeight = window.innerWidth >= 768 ? 80 : 64;
      const hero = document.querySelector('[data-hero-banner="true"]');
      if (hero) {
        setIsScrolledPastHero(hero.getBoundingClientRect().bottom <= headerHeight);
      } else {
        setIsScrolledPastHero(window.scrollY > 240);
      }

      // Scroll-spy highlighting for Home page sections
      if (currentPage === 'home') {
        const sections = Array.from(
          document.querySelectorAll<HTMLElement>('[data-nav-section]')
        );
        if (sections.length > 0) {
          const probeLine = headerHeight + window.innerHeight * 0.25;
          const nearBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 60;

          if (nearBottom) {
            const lastKey = sections[sections.length - 1].dataset.navSection as PageId;
            if (NAV_PAGES.includes(lastKey)) {
              setScrollActivePage(lastKey);
              return;
            }
          }

          let active: PageId = 'home';
          for (const section of sections) {
            const rect = section.getBoundingClientRect();
            const key = section.dataset.navSection as PageId;
            if (rect.top <= probeLine && NAV_PAGES.includes(key)) {
              active = key;
            }
          }
          setScrollActivePage(active);
        }
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [currentPage]);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    if (page === 'home') {
      setScrollActivePage('home');
    }
    onNavigate(page);
  };

  const dark = isScrolledPastHero;
  const highlightedPage: PageId =
    currentPage === 'home' ? scrollActivePage : currentPage;

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        dark
          ? 'bg-espresso border-white/15 text-cream'
          : 'bg-cream-soft/95 backdrop-blur-sm border-beige text-espresso'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href={PAGE_SEO.home.path}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className={`font-display text-xl md:text-2xl font-medium tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm ${
            dark
              ? 'text-cream hover:text-white'
              : 'text-espresso hover:text-coffee'
          }`}
        >
          {content.info.name}
        </a>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_PAGES.map((page) => {
            const isActive = highlightedPage === page;
            return (
              <a
                key={page}
                href={PAGE_SEO[page].path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(page);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm ${
                  dark
                    ? isActive
                      ? 'text-white font-semibold'
                      : 'text-cream/80 hover:text-white'
                    : isActive
                      ? 'text-espresso font-semibold'
                      : 'text-muted-brown hover:text-espresso'
                }`}
              >
                {PAGE_SEO[page].label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-colors ${
                      dark ? 'bg-cream' : 'bg-coffee'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('menu')}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              dark
                ? 'bg-cream text-espresso hover:bg-white'
                : 'bg-coffee text-white hover:bg-coffee-dark'
            }`}
          >
            Explore Menu
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer ${
              dark
                ? 'text-cream hover:bg-white/10'
                : 'text-espresso hover:bg-beige/60'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t transition-colors ${
            dark
              ? 'border-white/15 bg-espresso'
              : 'border-beige bg-cream-soft'
          }`}
        >
          <nav aria-label="Mobile navigation" className="px-5 py-5 flex flex-col gap-1">
            {NAV_PAGES.map((page) => {
              const isActive = highlightedPage === page;
              return (
                <a
                  key={page}
                  href={PAGE_SEO[page].path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(page);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 px-3 rounded-lg text-base transition-colors ${
                    dark
                      ? isActive
                        ? 'bg-white/10 text-white font-semibold'
                        : 'text-cream/80 hover:bg-white/5 hover:text-white'
                      : isActive
                        ? 'bg-cream text-espresso font-semibold'
                        : 'text-muted-brown hover:bg-cream/60 hover:text-espresso'
                  }`}
                >
                  {PAGE_SEO[page].label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('menu')}
              className={`mt-3 w-full py-3 px-5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                dark
                  ? 'bg-cream text-espresso hover:bg-white'
                  : 'bg-coffee text-white hover:bg-coffee-dark'
              }`}
            >
              Explore Menu
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
