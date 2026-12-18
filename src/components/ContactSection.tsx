import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { bangladeshDivisionsAndDistricts, servicesData } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import type { CalculatorSummary } from './SolarCalculator';

interface ContactSectionProps {
  preselectedInterest?: string;
  calculatorSummary?: CalculatorSummary | null;
}

export function ContactSection({
  preselectedInterest,
  calculatorSummary,
}: ContactSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Dhaka');
  const [propertyType, setPropertyType] = useState('Home');
  const [interestedService, setInterestedService] = useState(
    servicesData[0].title
  );
  const [monthlyBill, setMonthlyBill] = useState('');
  const [message, setMessage] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync when user clicks a Solution or Service CTA
  useEffect(() => {
    if (preselectedInterest) {
      setInterestedService(preselectedInterest);
    }
  }, [preselectedInterest]);

  // Sync when user clicks "Get a Personalized Solar Assessment" from the calculator
  useEffect(() => {
    if (!calculatorSummary) return;
    const typeMap: Record<string, string> = {
      home: 'Home',
      commercial: 'Commercial',
      industrial: 'Industrial',
      agricultural: 'Agricultural',
    };
    setPropertyType(typeMap[calculatorSummary.propertyType] ?? 'Home');
    setMonthlyBill(`৳${calculatorSummary.monthlyBillBdt.toLocaleString('en-US')}`);
    setInterestedService('Solar Consultation & Energy Assessment');

    const lines = [
      `Calculator Indicative Summary:`,
      `- Estimated Capacity: ${calculatorSummary.capacityRangeKw}`,
      `- Indicative Price Range: ${calculatorSummary.priceRangeBdt}`,
      `- Est. Panels: ${calculatorSummary.panelRange}`,
      `- Est. Roof Area: ${calculatorSummary.areaRequiredRangeSqFt}`,
      calculatorSummary.batteryRangeKwh
        ? `- Backup Battery Range: ${calculatorSummary.batteryRangeKwh}`
        : `- Backup Battery: None (Grid-Tied)`,
      calculatorSummary.rooftopAreaSqFt
        ? `- Available Roof Space Noted: ${calculatorSummary.rooftopAreaSqFt} sq ft`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    setMessage(lines);
  }, [calculatorSummary]);

  /**
   * Integration point for backend/CRM/email webhook.
   * Currently builds a formatted inquiry summary for WhatsApp, Email, or Clipboard.
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const formatted = [
      `New Solar Inquiry — ${siteConfig.brand.namePrimary} ${siteConfig.brand.nameSecondary}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Location / District: ${district}`,
      `Property Type: ${propertyType}`,
      `Interested Service: ${interestedService}`,
      monthlyBill.trim() ? `Monthly Bill: ${monthlyBill.trim()}` : null,
      message.trim() ? `Requirements:\n${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedPayload(formatted);
    setCopied(false);
  };

  const whatsappHref = submittedPayload
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        submittedPayload
      )}`
    : `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        'Hello, I would like to discuss a solar energy solution.'
      )}`;

  const mailtoHref = submittedPayload
    ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        `Solar Consultation Request — ${name || 'New Inquiry'}`
      )}&body=${encodeURIComponent(submittedPayload)}`
    : `mailto:${siteConfig.contact.email}`;

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="border-t border-black/8 bg-[#202421] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Positioning & Direct Contact Options */}
          <div className={`reveal ${isVisible ? 'is-visible' : ''} lg:col-span-5`}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              Start a Conversation
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s Find the Right Energy Solution for You.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/72">
              Tell us about your property, electricity requirements, or project. We&apos;ll
              help you understand the options and the next steps.
            </p>

            {/* Direct Contact Cards (Placeholder / Easily Replaceable) */}
            <div className="mt-9 space-y-3.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-white/12 bg-white/5 p-4 transition-colors hover:border-amber-400/45 hover:bg-white/8"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-white/55">WhatsApp</p>
                  <p className="font-mono text-sm font-semibold text-white">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-white/12 bg-white/5 p-4 transition-colors hover:border-amber-400/45 hover:bg-white/8"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-white/55">Phone</p>
                  <p className="font-mono text-sm font-semibold text-white">
                    {siteConfig.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-4 rounded-xl border border-white/12 bg-white/5 p-4 transition-colors hover:border-amber-400/45 hover:bg-white/8"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-white/55">Email</p>
                  <p className="font-mono text-sm font-semibold text-white break-all">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-white/50">
              Service Coverage: {siteConfig.brand.coverage}. Contact details above are
              placeholder endpoints ready to be updated with finalized business numbers.
            </p>
          </div>

          {/* Right: Inquiry Form */}
          <div
            className={`reveal ${
              isVisible ? 'is-visible' : ''
            } rounded-2xl border border-white/10 bg-[#2A2F2B] p-6 sm:p-8 lg:col-span-7`}
          >
            {submittedPayload ? (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
                  <Check className="h-3.5 w-3.5" />
                  <span>Inquiry Prepared</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Your Inquiry Summary Is Ready to Send
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  This site currently runs as a frontend-only build (no backend server is
                  connected yet, so this form has not been automatically transmitted).
                  Send your prepared inquiry directly using one of the options below:
                </p>

                <pre className="max-h-56 overflow-auto rounded-xl border border-white/10 bg-[#202421] p-4 font-mono text-xs leading-relaxed text-white/85 whitespace-pre-wrap">
                  {submittedPayload}
                </pre>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-[#202421] transition-colors hover:bg-amber-300"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/14"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Email Draft</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/8"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-amber-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  className="text-xs font-medium text-white/55 underline-offset-4 hover:text-white hover:underline"
                >
                  Edit inquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX-XXXXXX"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-district"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                    >
                      Location / District *
                    </label>
                    <select
                      id="contact-district"
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      {bangladeshDivisionsAndDistricts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-property"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                    >
                      Property Type
                    </label>
                    <select
                      id="contact-property"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="Home">Home / Residential</option>
                      <option value="Commercial">Shop / Office / Commercial</option>
                      <option value="Industrial">Factory / Industrial</option>
                      <option value="Agricultural">Farm / Irrigation / Agricultural</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-bill"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                    >
                      Monthly Electricity Bill (Optional)
                    </label>
                    <input
                      id="contact-bill"
                      type="text"
                      value={monthlyBill}
                      onChange={(e) => setMonthlyBill(e.target.value)}
                      placeholder="e.g. ৳15,000 / month"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                  >
                    Interested Service or Solution
                  </label>
                  <select
                    id="contact-service"
                    value={interestedService}
                    onChange={(e) => setInterestedService(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <optgroup label="Solutions">
                      <option value="Solar for Homes">Solar for Homes</option>
                      <option value="Solar for Businesses">Solar for Businesses</option>
                      <option value="Industrial Solar">Industrial Solar</option>
                      <option value="Solar + Battery Storage">Solar + Battery Storage</option>
                      <option value="Off-Grid & Remote Energy">Off-Grid &amp; Remote Energy</option>
                      <option value="Agricultural Solar">Agricultural Solar</option>
                    </optgroup>
                    <optgroup label="Services">
                      {servicesData.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                  >
                    Message / Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your roof availability, backup needs, or any questions..."
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#202421] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-3.5 text-sm font-semibold text-[#202421] transition-all hover:bg-amber-300"
                >
                  <Send className="h-4 w-4" />
                  <span>Request a Consultation</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
