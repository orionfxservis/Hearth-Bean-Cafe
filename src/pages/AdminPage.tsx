import { ChangeEvent, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  ExternalLink,
  Plus,
  RotateCcw,
  ShieldAlert,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { CafeImage } from '../components/CafeImage';
import { useCafeContent } from '../context/CafeContentContext';
import {
  IMAGE_PRESETS,
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
  PageId,
} from '../data/cafeData';

interface AdminPageProps {
  onNavigate: (page: PageId) => void;
}

type AdminTab = 'business' | 'home' | 'about' | 'menu' | 'reviews' | 'backup';

const TABS: { id: AdminTab; label: string }[] = [
  { id: 'business', label: 'Business & Contact' },
  { id: 'home', label: 'Home Page' },
  { id: 'about', label: 'About Us' },
  { id: 'menu', label: 'Menu Manager' },
  { id: 'reviews', label: 'Reviews & Notes' },
  { id: 'backup', label: 'Backup & Security' },
];

const inputCls =
  'w-full rounded-xl border border-beige bg-cream-soft px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted-brown/70 focus:bg-white focus:border-forest focus:outline-2 focus:outline-forest transition-colors';
const labelCls = 'block text-xs font-semibold text-espresso mb-1.5';
const cardCls = 'bg-white rounded-2xl border border-beige p-6 sm:p-7 space-y-5';

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="space-y-2.5">
      <label className={labelCls}>{label}</label>
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="w-24 h-16 rounded-lg overflow-hidden border border-beige bg-cream shrink-0">
          <CafeImage src={value} alt={label} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/src/assets/images/... or https://..."
            className={inputCls}
          />
          <div className="flex flex-wrap gap-1.5">
            {IMAGE_PRESETS.map((preset) => (
              <button
                key={preset.url}
                type="button"
                onClick={() => onChange(preset.url)}
                className={`px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                  value === preset.url
                    ? 'bg-coffee text-white border-coffee'
                    : 'bg-cream-soft text-muted-brown border-beige hover:text-espresso'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const { content, lastSavedAt, updateSection, resetToDefaults, importContentJson } =
    useCafeContent();
  const [activeTab, setActiveTab] = useState<AdminTab>('business');
  const [menuFilter, setMenuFilter] = useState<'All' | MenuCategory>('All');
  const [confirmReset, setConfirmReset] = useState(false);
  const [importStatus, setImportStatus] = useState<{ kind: 'idle' | 'ok' | 'err'; msg?: string }>({
    kind: 'idle',
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cafe-content-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importContentJson(String(reader.result || ''));
      if (result.ok) {
        setImportStatus({ kind: 'ok', msg: 'Content backup imported and applied.' });
      } else {
        setImportStatus({ kind: 'err', msg: result.error });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const addMenuItem = () => {
    const targetCategory: MenuCategory =
      menuFilter === 'All' ? 'Coffee & Hot Drinks' : menuFilter;
    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      name: 'New Menu Item',
      category: targetCategory,
      description: 'Short description of ingredients and flavor profile.',
      pricePlaceholder: '$0.00',
      image: IMAGE_PRESETS[1].url,
      imageAlt: 'Café food or beverage item',
    };
    updateSection('menuItems', [newItem, ...content.menuItems]);
  };

  const updateMenuItem = (id: string, patch: Partial<MenuItem>) => {
    updateSection(
      'menuItems',
      content.menuItems.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const deleteMenuItem = (id: string) => {
    updateSection(
      'menuItems',
      content.menuItems.filter((item) => item.id !== id)
    );
    if (content.popularSection.itemIds.includes(id)) {
      updateSection('popularSection', {
        ...content.popularSection,
        itemIds: content.popularSection.itemIds.filter((pid) => pid !== id),
      });
    }
  };

  const togglePopular = (id: string) => {
    const exists = content.popularSection.itemIds.includes(id);
    updateSection('popularSection', {
      ...content.popularSection,
      itemIds: exists
        ? content.popularSection.itemIds.filter((pid) => pid !== id)
        : [...content.popularSection.itemIds, id],
    });
  };

  const filteredMenuItems =
    menuFilter === 'All'
      ? content.menuItems
      : content.menuItems.filter((item) => item.category === menuFilter);

  const activeTabLabel = TABS.find((t) => t.id === activeTab)?.label ?? 'Business & Contact';
  const year = new Date().getFullYear();

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col">
      <div className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-beige mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-1">
            Admin Studio · No Password Required Yet
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-espresso">
            Edit Café Website Content
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {lastSavedAt && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-forest tabular-nums">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Saved {lastSavedAt}
            </span>
          )}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-coffee text-white text-sm font-medium hover:bg-coffee-dark transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            View Live Site
          </button>
        </div>
      </div>

      {/* Passwordless notice */}
      <div className="rounded-2xl border border-coffee/25 bg-cream p-4 sm:p-5 mb-8 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-coffee shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm text-espresso leading-relaxed">
          <strong>Setup mode active (no password login):</strong> All edits update the live website immediately and save in this browser’s local storage. Remember to add password authentication and a live backend before publishing publicly.
        </div>
      </div>

      {/* Tabs + Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <nav
          aria-label="Admin sections"
          className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 lg:sticky lg:top-24"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-coffee text-white'
                    : 'bg-white text-muted-brown border border-beige hover:text-espresso hover:bg-cream/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="lg:col-span-9 space-y-6">
          {/* BUSINESS & CONTACT TAB */}
          {activeTab === 'business' && (
            <>
              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Brand Identity</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Café Name</label>
                    <input
                      type="text"
                      value={content.info.name}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, name: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Tagline</label>
                    <input
                      type="text"
                      value={content.info.tagline}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, tagline: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Short Description (Footer)</label>
                  <textarea
                    rows={2}
                    value={content.info.shortDescription}
                    onChange={(e) =>
                      updateSection('info', {
                        ...content.info,
                        shortDescription: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Contact &amp; Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Phone Display</label>
                    <input
                      type="text"
                      value={content.info.phone}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, phone: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Phone Link (tel:...)</label>
                    <input
                      type="text"
                      value={content.info.phoneHref}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, phoneHref: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Email Address</label>
                    <input
                      type="email"
                      value={content.info.email}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, email: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>WhatsApp Number (digits only)</label>
                    <input
                      type="text"
                      value={content.info.whatsappNumber}
                      onChange={(e) =>
                        updateSection('info', {
                          ...content.info,
                          whatsappNumber: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>WhatsApp Display Text</label>
                    <input
                      type="text"
                      value={content.info.whatsappDisplay}
                      onChange={(e) =>
                        updateSection('info', {
                          ...content.info,
                          whatsappDisplay: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Google Maps Directions URL</label>
                    <input
                      type="url"
                      value={content.info.mapsUrl}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, mapsUrl: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Street Address Line 1</label>
                    <input
                      type="text"
                      value={content.info.addressLine1}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, addressLine1: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>City &amp; Postal Code Line 2</label>
                    <input
                      type="text"
                      value={content.info.addressLine2}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, addressLine2: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Country</label>
                    <input
                      type="text"
                      value={content.info.country}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, country: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Live Google Maps Embed URL (optional)</label>
                    <input
                      type="url"
                      value={content.info.mapsEmbedUrl}
                      onChange={(e) =>
                        updateSection('info', { ...content.info, mapsEmbedUrl: e.target.value })
                      }
                      placeholder="https://www.google.com/maps/embed?pb=..."
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Contact Form Endpoint URL (optional)</label>
                  <input
                    type="url"
                    value={content.info.contactFormEndpoint}
                    onChange={(e) =>
                      updateSection('info', {
                        ...content.info,
                        contactFormEndpoint: e.target.value,
                      })
                    }
                    placeholder="Leave blank for draft-only validation, or enter Formspree / API endpoint"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl text-espresso">Opening Hours</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('info', {
                        ...content.info,
                        hours: [
                          ...content.info.hours,
                          { days: 'New Days', hours: '09:00 AM – 05:00 PM' },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest text-white text-xs font-medium hover:bg-forest-dark cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Row
                  </button>
                </div>
                <div className="space-y-3">
                  {content.info.hours.map((entry, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <input
                        type="text"
                        value={entry.days}
                        onChange={(e) => {
                          const next = content.info.hours.map((h, i) =>
                            i === idx ? { ...h, days: e.target.value } : h
                          );
                          updateSection('info', { ...content.info, hours: next });
                        }}
                        className={`${inputCls} sm:col-span-5`}
                      />
                      <input
                        type="text"
                        value={entry.hours}
                        onChange={(e) => {
                          const next = content.info.hours.map((h, i) =>
                            i === idx ? { ...h, hours: e.target.value } : h
                          );
                          updateSection('info', { ...content.info, hours: next });
                        }}
                        className={`${inputCls} sm:col-span-6`}
                      />
                      <button
                        type="button"
                        aria-label="Remove opening hours row"
                        onClick={() =>
                          updateSection('info', {
                            ...content.info,
                            hours: content.info.hours.filter((_, i) => i !== idx),
                          })
                        }
                        className="sm:col-span-1 inline-flex items-center justify-center p-2.5 rounded-xl text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl text-espresso">Social Media Links</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('info', {
                        ...content.info,
                        socials: [
                          ...content.info.socials,
                          { label: 'New Platform', handle: '@yourcafe', href: 'https://' },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest text-white text-xs font-medium hover:bg-forest-dark cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Link
                  </button>
                </div>
                <div className="space-y-3">
                  {content.info.socials.map((soc, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <input
                        type="text"
                        value={soc.label}
                        placeholder="Label"
                        onChange={(e) => {
                          const next = content.info.socials.map((s, i) =>
                            i === idx ? { ...s, label: e.target.value } : s
                          );
                          updateSection('info', { ...content.info, socials: next });
                        }}
                        className={`${inputCls} sm:col-span-3`}
                      />
                      <input
                        type="text"
                        value={soc.handle}
                        placeholder="@handle"
                        onChange={(e) => {
                          const next = content.info.socials.map((s, i) =>
                            i === idx ? { ...s, handle: e.target.value } : s
                          );
                          updateSection('info', { ...content.info, socials: next });
                        }}
                        className={`${inputCls} sm:col-span-3`}
                      />
                      <input
                        type="url"
                        value={soc.href}
                        placeholder="https://..."
                        onChange={(e) => {
                          const next = content.info.socials.map((s, i) =>
                            i === idx ? { ...s, href: e.target.value } : s
                          );
                          updateSection('info', { ...content.info, socials: next });
                        }}
                        className={`${inputCls} sm:col-span-5`}
                      />
                      <button
                        type="button"
                        aria-label="Remove social link"
                        onClick={() =>
                          updateSection('info', {
                            ...content.info,
                            socials: content.info.socials.filter((_, i) => i !== idx),
                          })
                        }
                        className="sm:col-span-1 inline-flex items-center justify-center p-2.5 rounded-xl text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* HOME PAGE TAB */}
          {activeTab === 'home' && (
            <>
              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Hero Banner</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Small Subtitle</label>
                    <input
                      type="text"
                      value={content.hero.subtitle}
                      onChange={(e) =>
                        updateSection('hero', { ...content.hero, subtitle: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Main Headline</label>
                    <input
                      type="text"
                      value={content.hero.heading}
                      onChange={(e) =>
                        updateSection('hero', { ...content.hero, heading: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Hero Description</label>
                  <textarea
                    rows={3}
                    value={content.hero.description}
                    onChange={(e) =>
                      updateSection('hero', { ...content.hero, description: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Primary Button Label</label>
                    <input
                      type="text"
                      value={content.hero.primaryCta}
                      onChange={(e) =>
                        updateSection('hero', { ...content.hero, primaryCta: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Secondary Button Label</label>
                    <input
                      type="text"
                      value={content.hero.secondaryCta}
                      onChange={(e) =>
                        updateSection('hero', { ...content.hero, secondaryCta: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <ImageField
                  label="Hero Background Image"
                  value={content.hero.image}
                  onChange={(url) => updateSection('hero', { ...content.hero, image: url })}
                />
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Introduction Section</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Kicker</label>
                    <input
                      type="text"
                      value={content.intro.kicker}
                      onChange={(e) =>
                        updateSection('intro', { ...content.intro, kicker: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Story Link Label</label>
                    <input
                      type="text"
                      value={content.intro.linkLabel}
                      onChange={(e) =>
                        updateSection('intro', { ...content.intro, linkLabel: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Heading</label>
                  <input
                    type="text"
                    value={content.intro.heading}
                    onChange={(e) =>
                      updateSection('intro', { ...content.intro, heading: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Paragraph 1</label>
                  <textarea
                    rows={3}
                    value={content.intro.paragraph1}
                    onChange={(e) =>
                      updateSection('intro', { ...content.intro, paragraph1: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Paragraph 2</label>
                  <textarea
                    rows={3}
                    value={content.intro.paragraph2}
                    onChange={(e) =>
                      updateSection('intro', { ...content.intro, paragraph2: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <ImageField
                  label="Introduction Photo"
                  value={content.intro.image}
                  onChange={(url) => updateSection('intro', { ...content.intro, image: url })}
                />
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Why Choose Us</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Section Kicker</label>
                    <input
                      type="text"
                      value={content.whyChooseUs.kicker}
                      onChange={(e) =>
                        updateSection('whyChooseUs', {
                          ...content.whyChooseUs,
                          kicker: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Section Heading</label>
                    <input
                      type="text"
                      value={content.whyChooseUs.heading}
                      onChange={(e) =>
                        updateSection('whyChooseUs', {
                          ...content.whyChooseUs,
                          heading: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  {content.whyChooseUs.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-beige p-4 space-y-3 bg-cream-soft/60"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <input
                          type="text"
                          value={item.number}
                          onChange={(e) => {
                            const next = content.whyChooseUs.items.map((w, i) =>
                              i === idx ? { ...w, number: e.target.value } : w
                            );
                            updateSection('whyChooseUs', { ...content.whyChooseUs, items: next });
                          }}
                          className={inputCls}
                        />
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => {
                            const next = content.whyChooseUs.items.map((w, i) =>
                              i === idx ? { ...w, title: e.target.value } : w
                            );
                            updateSection('whyChooseUs', { ...content.whyChooseUs, items: next });
                          }}
                          className={`${inputCls} sm:col-span-3`}
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) => {
                          const next = content.whyChooseUs.items.map((w, i) =>
                            i === idx ? { ...w, description: e.target.value } : w
                          );
                          updateSection('whyChooseUs', { ...content.whyChooseUs, items: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl text-espresso">Café Experience Gallery</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('gallery', {
                        ...content.gallery,
                        items: [
                          ...content.gallery.items,
                          {
                            src: IMAGE_PRESETS[0].url,
                            alt: 'Café gallery photo',
                            caption: 'New gallery caption',
                            span: 'md:col-span-1',
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest text-white text-xs font-medium hover:bg-forest-dark cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Photo
                  </button>
                </div>
                <div className="space-y-4">
                  {content.gallery.items.map((photo, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-beige p-4 space-y-3 bg-cream-soft/60"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-muted-brown">
                          Gallery Item #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSection('gallery', {
                              ...content.gallery,
                              items: content.gallery.items.filter((_, i) => i !== idx),
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                      <input
                        type="text"
                        value={photo.caption}
                        placeholder="Caption"
                        onChange={(e) => {
                          const next = content.gallery.items.map((g, i) =>
                            i === idx ? { ...g, caption: e.target.value } : g
                          );
                          updateSection('gallery', { ...content.gallery, items: next });
                        }}
                        className={inputCls}
                      />
                      <ImageField
                        label="Image Source"
                        value={photo.src}
                        onChange={(url) => {
                          const next = content.gallery.items.map((g, i) =>
                            i === idx ? { ...g, src: url } : g
                          );
                          updateSection('gallery', { ...content.gallery, items: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ABOUT US TAB */}
          {activeTab === 'about' && (
            <>
              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">About Header &amp; Story</h2>
                <div>
                  <label className={labelCls}>Page Heading</label>
                  <input
                    type="text"
                    value={content.about.heading}
                    onChange={(e) =>
                      updateSection('about', { ...content.about, heading: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Opening Summary</label>
                  <textarea
                    rows={2}
                    value={content.about.intro}
                    onChange={(e) =>
                      updateSection('about', { ...content.about, intro: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <ImageField
                  label="About Hero Image"
                  value={content.about.heroImage}
                  onChange={(url) => updateSection('about', { ...content.about, heroImage: url })}
                />
                <div className="pt-3 border-t border-cream space-y-3">
                  <div className="flex items-center justify-between">
                    <label className={labelCls}>Story Paragraphs</label>
                    <button
                      type="button"
                      onClick={() =>
                        updateSection('about', {
                          ...content.about,
                          storyParagraphs: [...content.about.storyParagraphs, ''],
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-forest hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      Add paragraph
                    </button>
                  </div>
                  {content.about.storyParagraphs.map((para, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <textarea
                        rows={3}
                        value={para}
                        onChange={(e) => {
                          const next = content.about.storyParagraphs.map((p, i) =>
                            i === idx ? e.target.value : p
                          );
                          updateSection('about', { ...content.about, storyParagraphs: next });
                        }}
                        className={inputCls}
                      />
                      <button
                        type="button"
                        aria-label="Remove story paragraph"
                        onClick={() =>
                          updateSection('about', {
                            ...content.about,
                            storyParagraphs: content.about.storyParagraphs.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="p-2.5 text-red-700 hover:bg-red-50 rounded-xl cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Mission &amp; Vision</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-3">
                    <label className={labelCls}>Mission Heading</label>
                    <input
                      type="text"
                      value={content.about.missionHeading}
                      onChange={(e) =>
                        updateSection('about', {
                          ...content.about,
                          missionHeading: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                    <label className={labelCls}>Mission Text</label>
                    <textarea
                      rows={3}
                      value={content.about.missionText}
                      onChange={(e) =>
                        updateSection('about', { ...content.about, missionText: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className={labelCls}>Vision Heading</label>
                    <input
                      type="text"
                      value={content.about.visionHeading}
                      onChange={(e) =>
                        updateSection('about', {
                          ...content.about,
                          visionHeading: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                    <label className={labelCls}>Vision Text</label>
                    <textarea
                      rows={3}
                      value={content.about.visionText}
                      onChange={(e) =>
                        updateSection('about', { ...content.about, visionText: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">
                  Fresh Ingredients &amp; Customer Commitment
                </h2>
                <div>
                  <label className={labelCls}>Ingredients Heading</label>
                  <input
                    type="text"
                    value={content.about.qualityHeading}
                    onChange={(e) =>
                      updateSection('about', { ...content.about, qualityHeading: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <textarea
                  rows={2}
                  value={content.about.qualityParagraph1}
                  onChange={(e) =>
                    updateSection('about', {
                      ...content.about,
                      qualityParagraph1: e.target.value,
                    })
                  }
                  className={inputCls}
                />
                <ImageField
                  label="Ingredients Image"
                  value={content.about.qualityImage}
                  onChange={(url) =>
                    updateSection('about', { ...content.about, qualityImage: url })
                  }
                />
                <div className="pt-4 border-t border-cream space-y-3">
                  <label className={labelCls}>Commitment Heading</label>
                  <input
                    type="text"
                    value={content.about.commitmentHeading}
                    onChange={(e) =>
                      updateSection('about', {
                        ...content.about,
                        commitmentHeading: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                  <textarea
                    rows={3}
                    value={content.about.commitmentText}
                    onChange={(e) =>
                      updateSection('about', {
                        ...content.about,
                        commitmentText: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                  <ImageField
                    label="Commitment Image"
                    value={content.about.commitmentImage}
                    onChange={(url) =>
                      updateSection('about', { ...content.about, commitmentImage: url })
                    }
                  />
                </div>
              </div>
            </>
          )}

          {/* MENU MANAGER TAB */}
          {activeTab === 'menu' && (
            <div className="space-y-6">
              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Menu Page Header</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Page Heading</label>
                    <input
                      type="text"
                      value={content.menuPage.heading}
                      onChange={(e) =>
                        updateSection('menuPage', {
                          ...content.menuPage,
                          heading: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Pricing Note (Footer Banner)</label>
                    <input
                      type="text"
                      value={content.menuPage.footerText}
                      onChange={(e) =>
                        updateSection('menuPage', {
                          ...content.menuPage,
                          footerText: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Intro Text</label>
                  <textarea
                    rows={2}
                    value={content.menuPage.intro}
                    onChange={(e) =>
                      updateSection('menuPage', { ...content.menuPage, intro: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className={cardCls}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl text-espresso">
                      Menu Items ({content.menuItems.length})
                    </h2>
                    <p className="text-xs text-muted-brown mt-0.5">
                      Toggle the star icon to feature an item in Popular Favorites on the homepage.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addMenuItem}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-dark transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    Add Menu Item
                  </button>
                </div>

                {/* Category filter pills */}
                <div className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap">
                  {(['All', ...MENU_CATEGORIES] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setMenuFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap cursor-pointer ${
                        menuFilter === cat
                          ? 'bg-coffee text-white border-coffee'
                          : 'bg-cream-soft text-muted-brown border-beige hover:text-espresso'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  {filteredMenuItems.map((item) => {
                    const isPopularOnHome = content.popularSection.itemIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-beige p-4 sm:p-5 space-y-4 bg-cream-soft/50"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => togglePopular(item.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              isPopularOnHome
                                ? 'bg-forest text-white border-forest'
                                : 'bg-white text-muted-brown border-beige hover:text-espresso'
                            }`}
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${isPopularOnHome ? 'fill-current' : ''}`}
                              aria-hidden="true"
                            />
                            {isPopularOnHome ? 'Featured on Home' : 'Feature on Home'}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteMenuItem(item.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Delete Item
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                          <div className="sm:col-span-5">
                            <label className={labelCls}>Item Name</label>
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) => updateMenuItem(item.id, { name: e.target.value })}
                              className={inputCls}
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className={labelCls}>Price</label>
                            <input
                              type="text"
                              value={item.pricePlaceholder}
                              onChange={(e) =>
                                updateMenuItem(item.id, { pricePlaceholder: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className={labelCls}>Category</label>
                            <select
                              value={item.category}
                              onChange={(e) =>
                                updateMenuItem(item.id, {
                                  category: e.target.value as MenuCategory,
                                })
                              }
                              className={inputCls}
                            >
                              {MENU_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label className={labelCls}>Label</label>
                            <select
                              value={item.note || ''}
                              onChange={(e) =>
                                updateMenuItem(item.id, {
                                  note: e.target.value
                                    ? (e.target.value as MenuItem['note'])
                                    : undefined,
                                })
                              }
                              className={inputCls}
                            >
                              <option value="">None</option>
                              <option value="Popular">Popular</option>
                              <option value="House Favorite">House Favorite</option>
                              <option value="Seasonal">Seasonal</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className={labelCls}>Description</label>
                          <textarea
                            rows={2}
                            value={item.description}
                            onChange={(e) =>
                              updateMenuItem(item.id, { description: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>

                        <ImageField
                          label="Item Photo"
                          value={item.image}
                          onChange={(url) => updateMenuItem(item.id, { image: url })}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* REVIEWS & NOTES TAB */}
          {activeTab === 'reviews' && (
            <>
              <div className={cardCls}>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl text-espresso">Customer Reviews</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('reviews', {
                        ...content.reviews,
                        items: [
                          ...content.reviews.items,
                          {
                            id: `rev-${Date.now()}`,
                            author: 'Customer Name',
                            context: 'Regular Guest',
                            quote: 'Write a genuine customer review here.',
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest text-white text-xs font-medium hover:bg-forest-dark cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Review
                  </button>
                </div>

                <div>
                  <label className={labelCls}>Disclaimer / Helper Note</label>
                  <input
                    type="text"
                    value={content.reviews.note}
                    onChange={(e) =>
                      updateSection('reviews', { ...content.reviews, note: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>

                <div className="space-y-4">
                  {content.reviews.items.map((review) => (
                    <div
                      key={review.id}
                      className="rounded-xl border border-beige p-4 space-y-3 bg-cream-soft/60"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                        <input
                          type="text"
                          value={review.author}
                          placeholder="Author"
                          onChange={(e) =>
                            updateSection('reviews', {
                              ...content.reviews,
                              items: content.reviews.items.map((r) =>
                                r.id === review.id ? { ...r, author: e.target.value } : r
                              ),
                            })
                          }
                          className={`${inputCls} sm:col-span-5`}
                        />
                        <input
                          type="text"
                          value={review.context}
                          placeholder="Context (e.g. Weekend Guest)"
                          onChange={(e) =>
                            updateSection('reviews', {
                              ...content.reviews,
                              items: content.reviews.items.map((r) =>
                                r.id === review.id ? { ...r, context: e.target.value } : r
                              ),
                            })
                          }
                          className={`${inputCls} sm:col-span-6`}
                        />
                        <button
                          type="button"
                          aria-label="Delete review"
                          onClick={() =>
                            updateSection('reviews', {
                              ...content.reviews,
                              items: content.reviews.items.filter((r) => r.id !== review.id),
                            })
                          }
                          className="sm:col-span-1 inline-flex items-center justify-center p-2.5 rounded-xl text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        value={review.quote}
                        onChange={(e) =>
                          updateSection('reviews', {
                            ...content.reviews,
                            items: content.reviews.items.map((r) =>
                              r.id === review.id ? { ...r, quote: e.target.value } : r
                            ),
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Contact Page Copy</h2>
                <div>
                  <label className={labelCls}>Contact Page Heading</label>
                  <input
                    type="text"
                    value={content.contactPage.heading}
                    onChange={(e) =>
                      updateSection('contactPage', {
                        ...content.contactPage,
                        heading: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Contact Intro Text</label>
                  <textarea
                    rows={2}
                    value={content.contactPage.intro}
                    onChange={(e) =>
                      updateSection('contactPage', {
                        ...content.contactPage,
                        intro: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </>
          )}

          {/* BACKUP & SECURITY TAB */}
          {activeTab === 'backup' && (
            <>
              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Export &amp; Import Backup</h2>
                <p className="text-sm text-muted-brown leading-relaxed">
                  Since edits are stored locally in your browser while you finish setting up your café site, download a JSON backup anytime so you never lose changes or can move them to another device.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-coffee text-white text-sm font-medium hover:bg-coffee-dark cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Export JSON Backup
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-coffee/30 bg-white text-espresso text-sm font-medium hover:bg-cream cursor-pointer"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    Import JSON Backup
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportFile}
                    className="sr-only"
                  />
                </div>
                {importStatus.kind !== 'idle' && (
                  <p
                    className={`text-sm font-medium ${
                      importStatus.kind === 'ok' ? 'text-forest' : 'text-red-700'
                    }`}
                  >
                    {importStatus.msg}
                  </p>
                )}
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">
                  Adding Password Login After Completion
                </h2>
                <p className="text-sm text-muted-brown leading-relaxed">
                  As requested, `/admin` currently opens directly without a password so you can edit every section smoothly. Once all content is finalized, ask to enable secure password authentication (for example with a hosted database &amp; login rules) so only authorized staff can edit and changes sync for every visitor across all devices.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-coffee hover:underline cursor-pointer"
                  >
                    Preview Contact Page
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className={cardCls}>
                <h2 className="font-display text-2xl text-espresso">Reset to Starter Content</h2>
                <p className="text-sm text-muted-brown">
                  Restore the original sample café copy, hours, menu items, and placeholders.
                </p>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-red-300 text-red-700 text-sm font-medium hover:bg-red-50 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Reset All Content
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-red-800 font-medium">
                      Replace all saved edits with defaults?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        resetToDefaults();
                        setConfirmReset(false);
                      }}
                      className="px-4 py-2 rounded-full bg-red-700 text-white text-xs font-medium hover:bg-red-800 cursor-pointer"
                    >
                      Yes, Reset Everything
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-4 py-2 rounded-full border border-beige text-espresso text-xs font-medium hover:bg-cream cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      </div>

      {/* Slim Admin Footer matching screenshot with selected menu name centered */}
      <footer className="bg-espresso text-cream mt-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
          <div className="border-t border-white/15 pt-7 grid grid-cols-1 sm:grid-cols-3 items-center gap-3 text-xs text-cream/80">
            <p className="tabular-nums text-left">
              © {year} {content.info.name}. All rights reserved.
            </p>
            <p className="sm:text-center font-medium text-cream">
              {activeTabLabel}
            </p>
            <div className="sm:text-right">
              <a
                href="/admin"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-cream/85 hover:text-white underline underline-offset-4 transition-colors"
              >
                Admin Editor
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
