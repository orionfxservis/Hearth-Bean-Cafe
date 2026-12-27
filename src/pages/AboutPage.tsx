import { ArrowRight } from 'lucide-react';
import { CafeImage } from '../components/CafeImage';
import { useCafeContent } from '../context/CafeContentContext';
import { PageId } from '../data/cafeData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { content } = useCafeContent();
  const about = content.about;

  return (
    <div>
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
            {about.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] text-espresso mb-6">
            {about.heading}
          </h1>
          <p className="text-base sm:text-lg text-muted-brown leading-relaxed max-w-2xl">
            {about.intro}
          </p>
        </div>
      </section>

      {/* Feature Photograph */}
      <section data-hero-banner="true" className="max-w-6xl mx-auto px-5 sm:px-8 mb-20">
        <div className="aspect-[16/9] max-h-[520px] w-full rounded-2xl overflow-hidden bg-cream border border-beige">
          <CafeImage
            src={about.heroImage}
            alt={about.heroImageAlt}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Our Café Story & How It Started */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl text-espresso leading-tight mb-4">
              {about.storyHeading}
            </h2>
            <p className="text-sm text-muted-brown">{about.storyNote}</p>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base text-muted-brown leading-relaxed">
            {about.storyParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-cream border-y border-beige py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-beige p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
                Our Mission
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-espresso mb-4">
                {about.missionHeading}
              </h2>
              <p className="text-sm sm:text-base text-muted-brown leading-relaxed">
                {about.missionText}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-beige p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
                Our Vision
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-espresso mb-4">
                {about.visionHeading}
              </h2>
              <p className="text-sm sm:text-base text-muted-brown leading-relaxed">
                {about.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
            {about.valuesKicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-espresso">
            {about.valuesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {about.values.map((val, idx) => (
            <div key={`${val.number}-${idx}`} className="pt-6 border-t border-coffee/25">
              <p className="font-display text-sm text-coffee mb-3 tabular-nums">
                {val.number}
              </p>
              <h3 className="font-display text-xl text-espresso mb-3">
                {val.title}
              </h3>
              <p className="text-sm text-muted-brown leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Food Quality & Fresh Ingredients */}
      <section className="bg-white border-y border-beige py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full rounded-2xl overflow-hidden bg-cream">
                <CafeImage
                  src={about.qualityImage}
                  alt={about.qualityImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
                {about.qualityKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-espresso leading-tight mb-5">
                {about.qualityHeading}
              </h2>
              <p className="text-base text-muted-brown leading-relaxed mb-4">
                {about.qualityParagraph1}
              </p>
              <p className="text-base text-muted-brown leading-relaxed">
                {about.qualityParagraph2}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
                {about.commitmentKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-espresso leading-tight mb-5">
                {about.commitmentHeading}
              </h2>
              <p className="text-base text-muted-brown leading-relaxed mb-8">
                {about.commitmentText}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-coffee text-white text-sm font-medium hover:bg-coffee-dark transition-colors cursor-pointer"
                >
                  Browse Our Menu
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-coffee/30 text-espresso text-sm font-medium hover:bg-cream transition-colors cursor-pointer"
                >
                  Get in Touch
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="aspect-[4/3] lg:h-full rounded-2xl overflow-hidden bg-cream">
                <CafeImage
                  src={about.commitmentImage}
                  alt={about.commitmentImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
