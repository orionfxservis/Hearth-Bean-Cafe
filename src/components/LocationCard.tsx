import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { useCafeContent } from '../context/CafeContentContext';

interface LocationCardProps {
  compact?: boolean;
}

export function LocationCard({ compact = false }: LocationCardProps) {
  const { content } = useCafeContent();
  const embedUrl = content.info.mapsEmbedUrl.trim();
  const hasValidEmbed = embedUrl.startsWith('https://www.google.com/maps/embed');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Info column */}
      <div
        className={`lg:col-span-5 bg-white rounded-2xl border border-beige flex flex-col justify-between ${
          compact ? 'p-7 sm:p-9' : 'p-8 sm:p-10'
        }`}
      >
        <div>
          <div className="flex items-start gap-3 mb-6">
            <MapPin className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h3 className="font-display text-xl text-espresso mb-1.5">Find Us</h3>
              <p className="text-sm text-muted-brown leading-relaxed">
                {content.info.addressLine1}
                <br />
                {content.info.addressLine2}
                <br />
                {content.info.country}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-beige flex items-start gap-3">
            <Clock className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
            <div className="w-full">
              <h3 className="font-display text-xl text-espresso mb-3">Opening Hours</h3>
              <dl className="space-y-2.5 text-sm">
                {content.info.hours.map((entry, idx) => (
                  <div
                    key={`${entry.days}-${idx}`}
                    className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-cream last:border-b-0 last:pb-0"
                  >
                    <dt className="text-muted-brown">{entry.days}</dt>
                    <dd className="font-medium text-espresso tabular-nums">{entry.hours}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-muted-brown">
                {content.locationSection.hoursNote}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <a
            href={content.info.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-dark transition-colors whitespace-nowrap"
          >
            Get Directions
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Live Google Maps iframe if configured, otherwise styled placeholder */}
      <div className="lg:col-span-7 relative min-h-[320px] rounded-2xl overflow-hidden border border-beige bg-cream flex items-center justify-center p-8">
        {hasValidEmbed ? (
          <iframe
            title={`${content.info.name} location map`}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full border-0"
            allowFullScreen
          />
        ) : (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 800 500"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="800" height="500" fill="#F5EBDD" />
              <path d="M0 110 H800 M0 250 H800 M0 385 H800" stroke="#E8DCC8" strokeWidth="18" />
              <path d="M160 0 V500 M395 0 V500 M625 0 V500" stroke="#E8DCC8" strokeWidth="16" />
              <path d="M0 430 L800 185" stroke="#FFFFFF" strokeWidth="10" />
              <path d="M220 0 L540 500" stroke="#FFFFFF" strokeWidth="8" />
              <rect x="425" y="130" width="170" height="100" rx="14" fill="#DCE5DA" />
              <rect x="55" y="275" width="85" height="90" rx="12" fill="#DCE5DA" />
              <circle cx="395" cy="250" r="46" fill="#355E3B" fillOpacity="0.12" />
              <circle cx="395" cy="250" r="10" fill="#355E3B" />
            </svg>

            <div className="relative z-10 max-w-sm bg-white/95 backdrop-blur-sm border border-beige rounded-2xl p-6 text-center shadow-sm">
              <div className="w-11 h-11 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-1">
                Google Maps Embed Placeholder
              </p>
              <h3 className="font-display text-lg text-espresso mb-2">
                {content.info.name}
              </h3>
              <p className="text-sm text-muted-brown leading-relaxed mb-4">
                {content.locationSection.mapPlaceholderNote}
              </p>
              <a
                href={content.info.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-coffee hover:text-coffee-dark underline underline-offset-4 transition-colors"
              >
                Preview directions link
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
