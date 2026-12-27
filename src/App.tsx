/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { GoToTopButton } from './components/GoToTopButton';
import { Header } from './components/Header';
import { CafeContentProvider, useCafeContent } from './context/CafeContentContext';
import { PAGE_SEO, PageId } from './data/cafeData';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

function getPageFromLocation(): PageId {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/about') return 'about';
  if (path === '/menu') return 'menu';
  if (path === '/contact') return 'contact';
  if (path === '/admin') return 'admin';
  return 'home';
}

function CafeAppShell() {
  const { content } = useCafeContent();
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromLocation());

  const navigate = (page: PageId) => {
    const nextPath = PAGE_SEO[page].path;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page }, '', nextPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync page-specific SEO metadata dynamically (uses live café name)
  useEffect(() => {
    const seo = PAGE_SEO[currentPage];
    const title =
      currentPage === 'admin'
        ? `Admin Editor | ${content.info.name}`
        : seo.title.replace('Hearth & Bean Café', content.info.name);
    document.title = title;

    const updateMeta = (selector: string, val: string, attr = 'content') => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };

    updateMeta('meta[name="description"]', seo.description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', seo.description);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', seo.description);

    const canonicalUrl = `${window.location.origin}${seo.path}`;
    updateMeta('link[rel="canonical"]', canonicalUrl, 'href');
    updateMeta('meta[property="og:url"]', canonicalUrl);

    let robotsTag = document.querySelector('meta[name="robots"]');
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.setAttribute('name', 'robots');
      document.head.appendChild(robotsTag);
    }
    robotsTag.setAttribute(
      'content',
      currentPage === 'admin' ? 'noindex, nofollow' : 'index, follow'
    );
  }, [currentPage, content.info.name]);

  return (
    <div className="min-h-screen flex flex-col bg-cream-soft text-espresso">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-espresso focus:text-white focus:text-sm"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'menu' && <MenuPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'admin' && <AdminPage onNavigate={navigate} />}
      </main>

      {currentPage !== 'admin' && <Footer onNavigate={navigate} />}
      <GoToTopButton />
    </div>
  );
}

export default function App() {
  return (
    <CafeContentProvider>
      <CafeAppShell />
    </CafeContentProvider>
  );
}
