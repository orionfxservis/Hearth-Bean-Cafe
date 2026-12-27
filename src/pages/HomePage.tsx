import { ArrowRight, MapPin } from 'lucide-react';
import { CafeImage } from '../components/CafeImage';
import { LocationCard } from '../components/LocationCard';
import { useCafeContent } from '../context/CafeContentContext';
import { PageId } from '../data/cafeData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { content } = useCafeContent();

  const popularItems = content.popularSection.itemIds
    .map((id) => content.menuItems.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const scrollToLocation = () => {
    const el = document.getElementById('visit-us');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('contact');
    }
  };

  return (
    <div>
      {/* B. Hero Section */}
      <section
        data-hero-banner="true"
        data-nav-section="home"
        className="relative w-full min-h-[540px] lg:min-h-[640px] flex items-end lg:items-center overflow-hidden bg-espresso"
      >
        <div className="absolute inset-0">
          <CafeImage
            src={content.hero.image}
            alt={content.hero.imageAlt}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/50 to-espresso/20"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-cream/90 mb-4">
              {content.info.name} · {content.hero.subtitle}
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.85rem)] leading-[1.08] font-medium text-white mb-6">
              {content.hero.heading}
            </h1>
            <p className="text-base sm:text-lg text-cream/90 leading-relaxed max-w-xl mb-8">
              {content.hero.description}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cream text-espresso text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {content.hero.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={scrollToLocation}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/60 text-white text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                {content.hero.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* C. Introduction Section */}
      <section data-nav-section="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
              {content.intro.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-espresso leading-tight mb-6">
              {content.intro.heading}
            </h2>
            <p className="text-base text-muted-brown leading-relaxed mb-5 max-w-xl">
              {content.intro.paragraph1}
            </p>
            <p className="text-base text-muted-brown leading-relaxed mb-8 max-w-xl">
              {content.intro.paragraph2}
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-coffee hover:text-coffee-dark underline underline-offset-4 transition-colors cursor-pointer"
              >
                {content.intro.linkLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] rounded-2xl overflow-hidden bg-cream">
              <CafeImage
                src={content.intro.image}
                alt={content.intro.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* D. Popular Items */}
      <section data-nav-section="menu" className="bg-white border-y border-beige py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
                {content.popularSection.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-espresso">
                {content.popularSection.heading}
              </h2>
            </div>
            <p className="text-sm text-muted-brown max-w-sm">
              {content.popularSection.note}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {popularItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col bg-cream-soft rounded-2xl border border-beige overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-cream">
                  <CafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-brown mb-2">
                    <span>
                      {item.category}
                      {item.note && (
                        <>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span className="text-forest font-medium">{item.note}</span>
                        </>
                      )}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-espresso mb-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted-brown leading-relaxed mb-5 flex-1">
                    {item.description}
                  </p>
                  <div className="pt-4 border-t border-beige flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-coffee tabular-nums">
                      {item.pricePlaceholder}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="text-xs font-semibold text-espresso hover:text-coffee underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View in Menu
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-coffee text-white text-sm font-medium hover:bg-coffee-dark transition-colors cursor-pointer"
            >
              Explore Full Menu
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* E. Why Choose Us */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="max-w-xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
            {content.whyChooseUs.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-espresso leading-tight">
            {content.whyChooseUs.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.whyChooseUs.items.map((pillar, idx) => (
            <div key={`${pillar.number}-${idx}`} className="pt-6 border-t border-coffee/25">
              <p className="font-display text-sm text-coffee mb-3 tabular-nums">
                {pillar.number}
              </p>
              <h3 className="font-display text-xl text-espresso mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-brown leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* F. Café Experience Gallery */}
      <section className="bg-cream py-20 lg:py-24 border-y border-beige">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
                {content.gallery.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-espresso">
                {content.gallery.heading}
              </h2>
            </div>
            <p className="text-sm text-muted-brown max-w-sm">
              {content.gallery.note}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.gallery.items.map((photo, index) => (
              <figure
                key={`${photo.caption}-${index}`}
                className={`${photo.span} group overflow-hidden rounded-2xl bg-white border border-beige flex flex-col`}
              >
                <div
                  className={`overflow-hidden bg-beige/40 ${
                    index === 0 ? 'aspect-[16/9] md:aspect-[2/1]' : 'aspect-[4/3]'
                  }`}
                >
                  <CafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm text-muted-brown">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* G. Customer Reviews */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
              {content.reviews.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-espresso">
              {content.reviews.heading}
            </h2>
          </div>
          <p className="text-xs text-muted-brown max-w-xs">
            {content.reviews.note}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.reviews.items.map((review) => (
            <blockquote
              key={review.id}
              className="bg-white rounded-2xl border border-beige p-7 flex flex-col justify-between"
            >
              <p className="text-sm sm:text-base text-espresso leading-relaxed mb-6">
                “{review.quote}”
              </p>
              <footer className="pt-4 border-t border-cream">
                <p className="text-sm font-semibold text-espresso">{review.author}</p>
                <p className="text-xs text-muted-brown mt-0.5">{review.context}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* H. Location & Visit */}
      <section
        id="visit-us"
        data-nav-section="contact"
        className="max-w-6xl mx-auto px-5 sm:px-8 pb-8 scroll-mt-24"
      >
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
            {content.locationSection.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-espresso">
            {content.locationSection.heading} · {content.info.name}
          </h2>
        </div>
        <LocationCard />
      </section>
    </div>
  );
}
