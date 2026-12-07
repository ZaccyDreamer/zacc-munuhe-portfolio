import React, { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Share2,
  Youtube,
} from 'lucide-react';
import { portfolioConfig, SocialLinkConfig } from '../config/portfolioConfig';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const whatsappClean = portfolioConfig.contact.whatsappNumber.replace(/\D/g, '');
  const resolvedSocials: SocialLinkConfig[] = portfolioConfig.socials.map((item) => {
    if (item.id === 'whatsapp' && whatsappClean) {
      return {
        ...item,
        configured: true,
        url: `https://wa.me/${whatsappClean}`,
        handle: `+${whatsappClean}`,
      };
    }
    return item;
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMsg('Please complete your name, email address, and message.');
      return;
    }

    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${portfolioConfig.contact.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatusMsg('Opened your default email client with your structured message ready to send.');
  };

  const renderIcon = (id: SocialLinkConfig['id']) => {
    switch (id) {
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
      case 'whatsapp':
      case 'telegram':
        return <MessageCircle className="h-4 w-4" />;
      case 'youtube':
        return <Youtube className="h-4 w-4" />;
      default:
        return <Share2 className="h-4 w-4" />;
    }
  };

  return (
    <section id="contact" className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info & Social Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
              07 // Connect &amp; Collaborate
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl dark:text-parchment-50">
              Contact &amp; Social Channels
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted dark:text-slate-soft">
              {portfolioConfig.contact.headline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
              {portfolioConfig.contact.subtext}
            </p>

            {/* Direct Email Strip */}
            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-parchment-300 bg-parchment-50 px-4 py-3 dark:border-charcoal-700 dark:bg-charcoal-900">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase text-slate-muted dark:text-slate-soft">
                  Direct Email
                </p>
                <a
                  href={`mailto:${portfolioConfig.contact.email}`}
                  className="block truncate font-mono text-xs font-semibold text-charcoal-900 hover:text-bronze-500 dark:text-parchment-100"
                >
                  {portfolioConfig.contact.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-parchment-300 px-2.5 py-1.5 font-mono text-[11px] text-charcoal-800 hover:border-bronze-400 dark:border-charcoal-700 dark:text-parchment-200"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-olive-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>

            <a
              href={`tel:${portfolioConfig.contact.phone}`}
              className="mt-2 flex items-center gap-3 rounded-xl border border-parchment-300 bg-parchment-50 px-4 py-3 transition-colors hover:border-olive-500 dark:border-charcoal-700 dark:bg-charcoal-900 dark:hover:border-olive-400"
            >
              <Phone className="h-4 w-4 text-olive-700 dark:text-olive-400" />
              <span>
                <span className="block font-mono text-[10px] uppercase text-slate-muted dark:text-slate-soft">Phone</span>
                <span className="font-mono text-xs font-semibold text-charcoal-900 dark:text-parchment-100">{portfolioConfig.contact.phone}</span>
              </span>
            </a>

            {/* Social Directory */}
            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-muted dark:text-slate-soft">
                Verified &amp; Configurable Social Channels
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {resolvedSocials.map((social) =>
                  social.configured && social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target={social.id === 'email' ? undefined : '_blank'}
                      rel={social.id === 'email' ? undefined : 'noreferrer'}
                      className="flex items-center gap-2.5 rounded-lg border border-parchment-300 bg-parchment-50 px-3 py-2.5 transition-colors hover:border-olive-500 dark:border-charcoal-700 dark:bg-charcoal-900 dark:hover:border-olive-400"
                    >
                      <span className="text-olive-700 dark:text-olive-400">{renderIcon(social.id)}</span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-charcoal-900 dark:text-parchment-100">
                          {social.label}
                        </p>
                        <p className="truncate font-mono text-[10px] text-slate-muted dark:text-slate-soft">
                          {social.handle}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div
                      key={social.id}
                      title="Edit src/config/portfolioConfig.ts to activate this channel"
                      className="flex items-center gap-2.5 rounded-lg border border-dashed border-parchment-300/80 bg-parchment-50/40 px-3 py-2.5 opacity-75 dark:border-charcoal-800 dark:bg-charcoal-900/40"
                    >
                      <span className="text-slate-muted dark:text-slate-soft">{renderIcon(social.id)}</span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-charcoal-800 dark:text-parchment-200">
                          {social.label}
                        </p>
                        <p className="truncate font-mono text-[10px] text-slate-muted dark:text-slate-soft">
                          Placeholder · Not linked yet
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="rounded-2xl border border-parchment-300 bg-parchment-50 p-6 lg:col-span-7 dark:border-charcoal-700 dark:bg-charcoal-900">
            <div className="flex items-center justify-between border-b border-parchment-200 pb-4 dark:border-charcoal-800">
              <h3 className="font-display text-lg font-semibold text-charcoal-900 dark:text-parchment-50">
                Send a Direct Inquiry
              </h3>
              <span className="font-mono text-[11px] text-olive-700 dark:text-olive-400">
                RESPONSE VIA EMAIL
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs text-charcoal-800 dark:text-parchment-200">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Jane Doe"
                    className="mt-1.5 w-full rounded-lg border border-parchment-300 bg-parchment-100 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-muted focus:border-bronze-400 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-charcoal-800 dark:text-parchment-200">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="mt-1.5 w-full rounded-lg border border-parchment-300 bg-parchment-100 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-muted focus:border-bronze-400 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block font-mono text-xs text-charcoal-800 dark:text-parchment-200">
                  Topic / Collaboration Area
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Embedded Systems, AI/ML Collaboration, Internship, UNMTA..."
                  className="mt-1.5 w-full rounded-lg border border-parchment-300 bg-parchment-100 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-muted focus:border-bronze-400 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs text-charcoal-800 dark:text-parchment-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project details, engineering challenge, or opportunity..."
                  className="mt-1.5 w-full rounded-lg border border-parchment-300 bg-parchment-100 px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-slate-muted focus:border-bronze-400 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
                />
              </div>

              {statusMsg && (
                <p className="rounded-lg border border-olive-600/30 bg-olive-600/10 px-3 py-2 font-mono text-xs text-olive-700 dark:text-olive-400">
                  {statusMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-olive-600 px-5 py-2.5 text-sm font-medium text-parchment-50 transition-colors hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
              >
                Compose &amp; Send Email
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
