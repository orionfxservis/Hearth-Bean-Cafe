import { ArrowUpRight } from 'lucide-react';
import { useCafeContent } from '../context/CafeContentContext';
import { PAGE_SEO, PageId } from '../data/cafeData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const QUICK_LINKS: PageId[] = ['home', 'about', 'menu', 'contact'];

export function Footer({ onNavigate }: FooterProps) {
  const { content } = useCafeContent();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href={PAGE_SEO.home.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-2xl text-white tracking-tight inline-block mb-4"
            >
              {content.info.name}
            </a>
            <p className="text-sm text-cream/80 leading-relaxed max-w-sm">
              {content.info.shortDescription}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-beige mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((page) => (
                <li key={page}>
                  <a
                    href={PAGE_SEO[page].path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(page);
                    }}
                    className="text-cream/80 hover:text-white transition-colors"
                  >
                    {PAGE_SEO[page].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-beige mb-4">
              Visit &amp; Contact
            </h2>
            <address className="not-italic space-y-2 text-sm text-cream/80 leading-relaxed">
              <p>
                {content.info.addressLine1}
                <br />
                {content.info.addressLine2}
              </p>
              <p>
                <a
                  href={content.info.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {content.info.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${content.info.email}`}
                  className="hover:text-white transition-colors"
                >
                  {content.info.email}
                </a>
              </p>
            </address>
          </div>

          {/* Social links */}
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-beige mb-4">
              Follow
            </h2>
            <ul className="space-y-2.5 text-sm">
              {content.info.socials.map((social) => (
                <li key={`${social.label}-${social.href}`}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cream/80 hover:text-white transition-colors"
                  >
                    {social.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/70">
          <p className="tabular-nums">
            © {year} {content.info.name}. All rights reserved.
          </p>
          <a
            href={PAGE_SEO.admin.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('admin');
            }}
            className="text-cream/75 hover:text-white underline underline-offset-4 transition-colors"
          >
            Admin Editor
          </a>
        </div>
      </div>
    </footer>
  );
}
