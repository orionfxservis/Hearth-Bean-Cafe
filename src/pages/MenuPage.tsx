import { useEffect, useState } from 'react';
import { CafeImage } from '../components/CafeImage';
import { useCafeContent } from '../context/CafeContentContext';
import { MENU_CATEGORIES, MenuCategory, PageId } from '../data/cafeData';

interface MenuPageProps {
  onNavigate: (page: PageId) => void;
}

type CategoryFilter = 'All' | MenuCategory;

export function MenuPage({ onNavigate }: MenuPageProps) {
  const { content } = useCafeContent();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [activeScrollCategory, setActiveScrollCategory] = useState<MenuCategory | null>(null);

  const categoriesToShow =
    selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];

  const getCount = (cat: CategoryFilter) =>
    cat === 'All'
      ? content.menuItems.length
      : content.menuItems.filter((item) => item.category === cat).length;

  useEffect(() => {
    if (selectedCategory !== 'All') {
      setActiveScrollCategory(selectedCategory);
      return;
    }

    const updateActiveCategory = () => {
      if (window.scrollY < 140) {
        setActiveScrollCategory(null);
        return;
      }
      const headerOffset = (window.innerWidth >= 768 ? 80 : 64) + 76 + 80;
      let current: MenuCategory | null = null;
      for (const cat of MENU_CATEGORIES) {
        const el = document.getElementById(cat.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
        if (el && el.getBoundingClientRect().top <= headerOffset) {
          current = cat;
        }
      }
      setActiveScrollCategory(current);
    };

    updateActiveCategory();
    window.addEventListener('scroll', updateActiveCategory, { passive: true });
    window.addEventListener('resize', updateActiveCategory, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveCategory);
      window.removeEventListener('resize', updateActiveCategory);
    };
  }, [selectedCategory, content.menuItems]);

  const highlightedCategory: CategoryFilter =
    selectedCategory === 'All' ? activeScrollCategory ?? 'All' : selectedCategory;

  return (
    <div>
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-6 lg:pt-20 lg:pb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
            {content.menuPage.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] text-espresso mb-5">
            {content.menuPage.heading}
          </h1>
          <p className="text-base sm:text-lg text-muted-brown leading-relaxed">
            {content.menuPage.intro}
          </p>
        </div>
      </section>

      {/* Sticky Category Filter & Scroll-Spy Bar */}
      <div className="sticky top-16 md:top-20 z-30 bg-cream-soft/95 backdrop-blur-sm border-b border-beige mb-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap"
          >
            {(['All', ...MENU_CATEGORIES] as CategoryFilter[]).map((cat) => {
              const active = highlightedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-coffee text-white border-coffee'
                      : 'bg-white text-muted-brown border-beige hover:border-coffee/50 hover:text-espresso'
                  }`}
                >
                  {cat}{' '}
                  <span
                    className={`ml-1 text-xs tabular-nums ${
                      active ? 'text-cream/85' : 'text-muted-brown/75'
                    }`}
                  >
                    {getCount(cat)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Category Sections */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 space-y-16">
        {categoriesToShow.map((category) => {
          const items = content.menuItems.filter((item) => item.category === category);
          if (items.length === 0) return null;
          return (
            <div
              key={category}
              id={category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
              className="scroll-mt-40"
            >
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-beige mb-8">
                <h2 className="font-display text-2xl sm:text-3xl text-espresso">
                  {category}
                </h2>
                <span className="text-xs text-muted-brown tabular-nums whitespace-nowrap">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl border border-beige p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-stretch"
                  >
                    <div className="w-full sm:w-36 md:w-40 aspect-[4/3] sm:aspect-square shrink-0 rounded-xl overflow-hidden bg-cream">
                      <CafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0 justify-between">
                      <div>
                        <div className="flex items-baseline justify-between gap-3 mb-1.5">
                          <h3 className="font-display text-lg sm:text-xl text-espresso">
                            {item.name}
                          </h3>
                          <span className="text-sm font-semibold text-coffee tabular-nums shrink-0">
                            {item.pricePlaceholder}
                          </span>
                        </div>
                        {item.note && (
                          <p className="text-xs font-medium text-forest mb-2">
                            {item.note}
                          </p>
                        )}
                        <p className="text-sm text-muted-brown leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        {/* Pricing note & visit CTA */}
        <div className="bg-cream rounded-2xl border border-beige p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl text-espresso mb-1.5">
              {content.menuPage.footerHeading}
            </h2>
            <p className="text-sm text-muted-brown">
              {content.menuPage.footerText}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-dark transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}
