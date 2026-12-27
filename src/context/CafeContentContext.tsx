import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  ABOUT_VALUES,
  CAFE_IMAGES,
  CAFE_INFO,
  CafeHour,
  EXPERIENCE_GALLERY,
  MENU_ITEMS,
  MenuItem,
  POPULAR_ITEM_IDS,
  SAMPLE_TESTIMONIALS,
  Testimonial,
  WHY_CHOOSE_US,
} from '../data/cafeData';

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface CafeInfoContent {
  name: string;
  tagline: string;
  shortDescription: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  addressLine1: string;
  addressLine2: string;
  country: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  domain: string;
  contactFormEndpoint: string;
  hours: CafeHour[];
  socials: SocialLink[];
}

export interface NumberedItem {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  span: string;
}

export interface CafeContent {
  info: CafeInfoContent;
  hero: {
    subtitle: string;
    heading: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  intro: {
    kicker: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    linkLabel: string;
    image: string;
    imageAlt: string;
  };
  popularSection: {
    kicker: string;
    heading: string;
    note: string;
    itemIds: string[];
  };
  whyChooseUs: {
    kicker: string;
    heading: string;
    items: NumberedItem[];
  };
  gallery: {
    kicker: string;
    heading: string;
    note: string;
    items: GalleryItem[];
  };
  reviews: {
    kicker: string;
    heading: string;
    note: string;
    items: Testimonial[];
  };
  locationSection: {
    kicker: string;
    heading: string;
    hoursNote: string;
    mapPlaceholderNote: string;
  };
  about: {
    kicker: string;
    heading: string;
    intro: string;
    heroImage: string;
    heroImageAlt: string;
    storyHeading: string;
    storyNote: string;
    storyParagraphs: string[];
    missionHeading: string;
    missionText: string;
    visionHeading: string;
    visionText: string;
    valuesKicker: string;
    valuesHeading: string;
    values: NumberedItem[];
    qualityKicker: string;
    qualityHeading: string;
    qualityParagraph1: string;
    qualityParagraph2: string;
    qualityImage: string;
    qualityImageAlt: string;
    commitmentKicker: string;
    commitmentHeading: string;
    commitmentText: string;
    commitmentImage: string;
    commitmentImageAlt: string;
  };
  menuPage: {
    kicker: string;
    heading: string;
    intro: string;
    footerHeading: string;
    footerText: string;
  };
  contactPage: {
    kicker: string;
    heading: string;
    intro: string;
    formHeading: string;
    formNote: string;
  };
  menuItems: MenuItem[];
}

export const STORAGE_KEY = 'hearth_bean_cafe_content_v2';

export const DEFAULT_CAFE_CONTENT: CafeContent = {
  info: {
    ...CAFE_INFO,
    hours: CAFE_INFO.hours.map((h) => ({ ...h })),
    socials: CAFE_INFO.socials.map((s) => ({ ...s })),
  },
  hero: {
    subtitle: 'Neighbourhood Coffee & Kitchen',
    heading: 'Good Coffee. Great Food. Beautiful Moments.',
    description:
      'Welcome to Hearth & Bean Café, a neighbourhood gathering place for good coffee, delicious food, and meaningful moments. From freshly brewed coffee to thoughtfully prepared seasonal dishes, we bring together comforting flavours and a relaxed atmosphere where everyone feels at home.',
    primaryCta: 'Explore Our Menu',
    secondaryCta: 'Visit Us',
    image: CAFE_IMAGES.heroInterior,
    imageAlt:
      'Sunlit Hearth & Bean Café interior with wooden tables, indoor plants, and espresso bar',
  },
  intro: {
    kicker: 'Our Philosophy',
    heading: 'More than what’s in your cup or on your plate',
    paragraph1:
      "We believe the best café experiences are about more than what's in your cup or on your plate. They're about feeling welcome, enjoying good food, sharing conversations, and making everyday moments a little more special.",
    paragraph2:
      "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
    linkLabel: 'Read our story',
    image: CAFE_IMAGES.coffeeLatte,
    imageAlt: 'Barista pouring latte art into a handmade ceramic mug',
  },
  popularSection: {
    kicker: 'From the Counter & Kitchen',
    heading: 'Popular Favorites',
    note: 'A selection of our most-loved drinks, breakfast plates, and daily bakes. Prices shown are editable placeholders.',
    itemIds: [...POPULAR_ITEM_IDS],
  },
  whyChooseUs: {
    kicker: 'Our Brand Promise',
    heading: "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
    items: WHY_CHOOSE_US.map((w) => ({ ...w })),
  },
  gallery: {
    kicker: 'Café Experience',
    heading: 'Inside the Café',
    note: 'Sunlight, warm timber, hand-poured drinks, and fresh plates made to be shared slowly.',
    items: EXPERIENCE_GALLERY.map((g) => ({ ...g })),
  },
  reviews: {
    kicker: 'Guest Reflections',
    heading: 'Customer Reviews',
    note: 'Demo testimonial placeholders shown below. Replace with genuine customer reviews before going live.',
    items: SAMPLE_TESTIMONIALS.map((r) => ({ ...r })),
  },
  locationSection: {
    kicker: 'Location & Hours',
    heading: 'Visit Us',
    hoursNote: 'Sample schedule — update with your actual opening hours.',
    mapPlaceholderNote:
      'Replace this placeholder with your live Google Maps embed URL in Admin → Business & Contact once your street address is finalized.',
  },
  about: {
    kicker: 'About Us',
    heading: 'Rooted in good coffee, delicious food, and meaningful moments',
    intro:
      'Welcome to Hearth & Bean Café, a neighbourhood gathering place for good coffee, delicious food, and meaningful moments. From freshly brewed coffee to thoughtfully prepared seasonal dishes, we bring together comforting flavours and a relaxed atmosphere where everyone feels at home.',
    heroImage: CAFE_IMAGES.heroInterior,
    heroImageAlt: 'Natural sunlit interior of Hearth & Bean Café with oak seating and coffee counter',
    storyHeading: 'Our Philosophy',
    storyNote:
      'Sample narrative — customize further in Admin → About Us anytime.',
    storyParagraphs: [
      "We believe the best café experiences are about more than what's in your cup or on your plate. They're about feeling welcome, enjoying good food, sharing conversations, and making everyday moments a little more special.",
      'From freshly brewed morning coffee to thoughtfully prepared seasonal dishes, our goal is simple: comforting flavours and a relaxed atmosphere where everyone feels at home.',
      "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
    ],
    missionHeading: 'Serve every guest thoughtfully, one cup at a time',
    missionText:
      'To offer balanced specialty coffee, wholesome freshly prepared meals, and welcoming hospitality in a space where people can slow down, connect, and feel comfortable every day.',
    visionHeading: 'A lasting gathering place for our community',
    visionText:
      'To grow thoughtfully as a trusted neighbourhood café recognized for reliable craft, honest sourcing, warm service, and a dining room that brings neighbours together season after season.',
    valuesKicker: 'Our Values',
    valuesHeading: 'What guides our kitchen and counter',
    values: ABOUT_VALUES.map((v) => ({ ...v })),
    qualityKicker: 'Fresh Ingredients',
    qualityHeading: 'Food quality built on simplicity',
    qualityParagraph1:
      'Good food does not need unnecessary complication. We focus on crisp greens, warm crusty bread, fresh herbs, pasture eggs, and small-batch baking timed so plates reach the table at their best.',
    qualityParagraph2:
      'Our kitchen pairs naturally with our coffee bar—from buttery morning pastries alongside cappuccino to savory flatbreads and chilled iced drinks for relaxed midday lunches.',
    qualityImage: CAFE_IMAGES.breakfastPlate,
    qualityImageAlt: 'Fresh breakfast avocado sourdough and flaky croissant on linen table',
    commitmentKicker: 'Our Brand Promise',
    commitmentHeading: "Fresh flavours, friendly faces, and a place you'll always enjoy coming back to.",
    commitmentText:
      'A welcoming neighbourhood café serving freshly brewed coffee, seasonal kitchen favourites, and a little warmth in every visit. Come for the coffee, enjoy the food, and stay for the moments.',
    commitmentImage: CAFE_IMAGES.dessertCheesecake,
    commitmentImageAlt: 'Artisanal caramelized cheesecake with figs beside a flaky cardamom pastry',
  },
  menuPage: {
    kicker: 'Digital Menu',
    heading: 'Our Menu',
    intro:
      'Browse freshly prepared breakfast plates, lunch flatbreads, espresso drinks, cold beverages, desserts, and light meals. All items and prices below are editable samples.',
    footerHeading: 'Planning a group visit or have dietary questions?',
    footerText:
      'Placeholder pricing ($XX.XX) is shown for layout demonstration. Reach out to ask about ingredients or allergens.',
  },
  contactPage: {
    kicker: 'Contact Us',
    heading: 'Get in touch or stop by for a cup',
    intro:
      'Reach out with questions about our menu, opening hours, group tables, or general inquiries. Placeholder contact details are marked for easy updating.',
    formHeading: 'Send a Message',
    formNote:
      'All fields marked with * are required. Because no live email server is connected yet, submitting will validate your details and prepare a draft message instead of sending automatically.',
  },
  menuItems: MENU_ITEMS.map((m) => ({ ...m })),
};

function mergeContent(parsed: Partial<CafeContent>): CafeContent {
  return {
    info: {
      ...DEFAULT_CAFE_CONTENT.info,
      ...(parsed.info || {}),
      hours: Array.isArray(parsed.info?.hours)
        ? parsed.info.hours
        : DEFAULT_CAFE_CONTENT.info.hours,
      socials: Array.isArray(parsed.info?.socials)
        ? parsed.info.socials
        : DEFAULT_CAFE_CONTENT.info.socials,
    },
    hero: { ...DEFAULT_CAFE_CONTENT.hero, ...(parsed.hero || {}) },
    intro: { ...DEFAULT_CAFE_CONTENT.intro, ...(parsed.intro || {}) },
    popularSection: {
      ...DEFAULT_CAFE_CONTENT.popularSection,
      ...(parsed.popularSection || {}),
      itemIds: Array.isArray(parsed.popularSection?.itemIds)
        ? parsed.popularSection.itemIds
        : DEFAULT_CAFE_CONTENT.popularSection.itemIds,
    },
    whyChooseUs: {
      ...DEFAULT_CAFE_CONTENT.whyChooseUs,
      ...(parsed.whyChooseUs || {}),
      items: Array.isArray(parsed.whyChooseUs?.items)
        ? parsed.whyChooseUs.items
        : DEFAULT_CAFE_CONTENT.whyChooseUs.items,
    },
    gallery: {
      ...DEFAULT_CAFE_CONTENT.gallery,
      ...(parsed.gallery || {}),
      items: Array.isArray(parsed.gallery?.items)
        ? parsed.gallery.items
        : DEFAULT_CAFE_CONTENT.gallery.items,
    },
    reviews: {
      ...DEFAULT_CAFE_CONTENT.reviews,
      ...(parsed.reviews || {}),
      items: Array.isArray(parsed.reviews?.items)
        ? parsed.reviews.items
        : DEFAULT_CAFE_CONTENT.reviews.items,
    },
    locationSection: {
      ...DEFAULT_CAFE_CONTENT.locationSection,
      ...(parsed.locationSection || {}),
    },
    about: {
      ...DEFAULT_CAFE_CONTENT.about,
      ...(parsed.about || {}),
      storyParagraphs: Array.isArray(parsed.about?.storyParagraphs)
        ? parsed.about.storyParagraphs
        : DEFAULT_CAFE_CONTENT.about.storyParagraphs,
      values: Array.isArray(parsed.about?.values)
        ? parsed.about.values
        : DEFAULT_CAFE_CONTENT.about.values,
    },
    menuPage: { ...DEFAULT_CAFE_CONTENT.menuPage, ...(parsed.menuPage || {}) },
    contactPage: { ...DEFAULT_CAFE_CONTENT.contactPage, ...(parsed.contactPage || {}) },
    menuItems: Array.isArray(parsed.menuItems)
      ? parsed.menuItems
      : DEFAULT_CAFE_CONTENT.menuItems,
  };
}

function loadInitialContent(): CafeContent {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CAFE_CONTENT;
    const parsed = JSON.parse(raw) as Partial<CafeContent>;
    return mergeContent(parsed);
  } catch {
    return DEFAULT_CAFE_CONTENT;
  }
}

interface CafeContentContextValue {
  content: CafeContent;
  lastSavedAt: string | null;
  updateSection: <K extends keyof CafeContent>(section: K, value: CafeContent[K]) => void;
  resetToDefaults: () => void;
  importContentJson: (rawJson: string) => { ok: boolean; error?: string };
}

const CafeContentContext = createContext<CafeContentContextValue | null>(null);

export function CafeContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<CafeContent>(() => loadInitialContent());
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [content]);

  const updateSection = <K extends keyof CafeContent>(
    section: K,
    value: CafeContent[K]
  ) => {
    setContent((prev) => ({ ...prev, [section]: value }));
    setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const resetToDefaults = () => {
    setContent(DEFAULT_CAFE_CONTENT);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const importContentJson = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<CafeContent>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'JSON file must contain an object.' };
      }
      const merged = mergeContent(parsed);
      setContent(merged);
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file. Check the file format.' };
    }
  };

  return (
    <CafeContentContext.Provider
      value={{ content, lastSavedAt, updateSection, resetToDefaults, importContentJson }}
    >
      {children}
    </CafeContentContext.Provider>
  );
}

export function useCafeContent(): CafeContentContextValue {
  const ctx = useContext(CafeContentContext);
  if (!ctx) {
    throw new Error('useCafeContent must be used inside CafeContentProvider');
  }
  return ctx;
}
