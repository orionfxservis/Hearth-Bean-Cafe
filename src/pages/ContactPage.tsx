import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { LocationCard } from '../components/LocationCard';
import { useCafeContent } from '../context/CafeContentContext';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'needs-endpoint'; mailtoHref: string; whatsappHref: string }
  | { kind: 'sent' }
  | { kind: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number or leave it blank.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a brief subject for your inquiry.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters in your message.';
  }
  return errors;
}

export function ContactPage() {
  const { content } = useCafeContent();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.kind !== 'idle') {
      setSubmitState({ kind: 'idle' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({
        kind: 'error',
        message: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    const composedBody = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : '',
      '',
      values.message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    const endpoint = content.info.contactFormEndpoint.trim();

    if (!endpoint) {
      const mailtoHref = `mailto:${content.info.email}?subject=${encodeURIComponent(
        values.subject.trim()
      )}&body=${encodeURIComponent(composedBody)}`;
      const whatsappHref = `https://wa.me/${content.info.whatsappNumber}?text=${encodeURIComponent(
        `${values.subject.trim()}\n\n${composedBody}`
      )}`;
      setSubmitState({ kind: 'needs-endpoint', mailtoHref, whatsappHref });
      return;
    }

    try {
      setSubmitState({ kind: 'submitting' });
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        throw new Error('Request failed');
      }
      setValues(INITIAL_VALUES);
      setSubmitState({ kind: 'sent' });
    } catch {
      setSubmitState({
        kind: 'error',
        message: 'We could not send your message right now. Please try emailing or messaging us directly.',
      });
    }
  };

  const directWhatsAppHref = `https://wa.me/${content.info.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${content.info.name}, I have a question about visiting.`
  )}`;

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border px-4 py-3 text-sm bg-cream-soft text-espresso placeholder:text-muted-brown/70 transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 ${
      hasError
        ? 'border-red-600 focus:outline-red-600'
        : 'border-beige hover:border-coffee/40 focus:border-forest focus:outline-forest'
    }`;

  return (
    <div>
      {/* Header */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-10 lg:pt-20 lg:pb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
            {content.contactPage.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] text-espresso mb-5">
            {content.contactPage.heading}
          </h1>
          <p className="text-base sm:text-lg text-muted-brown leading-relaxed">
            {content.contactPage.intro}
          </p>
        </div>
      </section>

      {/* Contact Details + Validated Form */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Contact Information */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-beige p-7 sm:p-9 space-y-7">
            <div>
              <h2 className="font-display text-2xl text-espresso mb-1">
                {content.info.name}
              </h2>
              <p className="text-sm text-muted-brown">
                Editable business contact details
              </p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-forest shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-espresso mb-0.5">Phone</p>
                  <a
                    href={content.info.phoneHref}
                    className="text-muted-brown hover:text-coffee transition-colors tabular-nums"
                  >
                    {content.info.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-forest shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-espresso mb-0.5">Email</p>
                  <a
                    href={`mailto:${content.info.email}`}
                    className="text-muted-brown hover:text-coffee transition-colors break-all"
                  >
                    {content.info.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-forest shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-espresso mb-0.5">Address</p>
                  <p className="text-muted-brown leading-relaxed">
                    {content.info.addressLine1}
                    <br />
                    {content.info.addressLine2}
                    <br />
                    {content.info.country}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-cream">
                <Clock className="w-4 h-4 text-forest shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div className="w-full">
                  <p className="font-semibold text-espresso mb-2">Opening Hours</p>
                  <dl className="space-y-1.5">
                    {content.info.hours.map((entry, idx) => (
                      <div key={`${entry.days}-${idx}`} className="flex justify-between gap-2">
                        <dt className="text-muted-brown">{entry.days}</dt>
                        <dd className="text-espresso font-medium tabular-nums">{entry.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-beige space-y-3">
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Message on WhatsApp
              </a>
              <p className="text-xs text-muted-brown text-center">
                WhatsApp: {content.info.whatsappDisplay}
              </p>
            </div>

            <div className="pt-4 border-t border-beige">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-brown mb-3">
                Social Media
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {content.info.socials.map((social) => (
                  <a
                    key={`${social.label}-${social.href}`}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-coffee hover:text-coffee-dark transition-colors"
                  >
                    {social.label}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-beige p-7 sm:p-10">
            <h2 className="font-display text-2xl sm:text-3xl text-espresso mb-2">
              {content.contactPage.formHeading}
            </h2>
            <p className="text-sm text-muted-brown mb-7">
              {content.contactPage.formNote}
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-espresso mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-espresso mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-espresso mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="Optional"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className={inputClass(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-espresso mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="General inquiry, table question, etc."
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={inputClass(Boolean(errors.subject))}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-espresso mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your question or note here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={inputClass(Boolean(errors.message))}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.kind === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.kind === 'needs-endpoint' && (
                <div
                  role="status"
                  className="rounded-xl border border-coffee/30 bg-cream p-5 text-sm text-espresso space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-coffee shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold mb-1">
                        Form validated — not yet connected to a live email service
                      </p>
                      <p className="text-muted-brown leading-relaxed">
                        Your message was not submitted automatically because no form endpoint is configured yet. Use one of the options below to send your drafted inquiry directly:
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={submitState.mailtoHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-coffee text-white text-xs font-medium hover:bg-coffee-dark transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Open Email Draft
                    </a>
                    <a
                      href={submitState.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-forest text-white text-xs font-medium hover:bg-forest-dark transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {submitState.kind === 'sent' && (
                <div
                  role="status"
                  className="rounded-xl border border-forest/30 bg-forest/10 p-4 text-sm text-forest-dark flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Thank you — your message has been received. We will reply as soon as possible.</span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitState.kind === 'submitting'}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-coffee text-white text-sm font-medium hover:bg-coffee-dark transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitState.kind === 'submitting' ? 'Sending...' : 'Validate & Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Location & Map Placeholder */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-8">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
            Directions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-espresso">
            Find Us on the Map
          </h2>
        </div>
        <LocationCard />
      </section>
    </div>
  );
}
