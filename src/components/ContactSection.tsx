import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormNotice('Please complete your name, email address, and message.');
      return;
    }

    setFormNotice(
      `Message draft prepared for ${PORTFOLIO_PROFILE.contact.emailPlaceholder}. Connect a form service or replace the placeholder email to receive submissions directly.`
    );
    setName('');
    setEmail('');
    setMessage('');
  };

  const contactLinks = [
    {
      key: 'email',
      label: 'Email Address (Placeholder)',
      value: PORTFOLIO_PROFILE.contact.emailPlaceholder,
      href: `mailto:${PORTFOLIO_PROFILE.contact.emailPlaceholder}`,
      external: false,
      icon: Mail,
    },
    {
      key: 'github',
      label: 'GitHub Profile (Placeholder)',
      value: PORTFOLIO_PROFILE.contact.githubHandlePlaceholder,
      href: PORTFOLIO_PROFILE.contact.githubUrlPlaceholder,
      external: true,
      icon: Github,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn Profile (Placeholder)',
      value: PORTFOLIO_PROFILE.contact.linkedinHandlePlaceholder,
      href: PORTFOLIO_PROFILE.contact.linkedinUrlPlaceholder,
      external: true,
      icon: Linkedin,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-20 bg-[#070B16] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-blue-400">Contact</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Get in touch
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Use the placeholder profile links below or send a quick message. Replace these links with your active contact details before publishing.
            </p>

            <div className="mt-7 space-y-3.5">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedKey === item.key;

                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#0B1222] p-4 transition-colors duration-150 hover:border-blue-500/40"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070B16] text-blue-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">{item.label}</p>
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="mt-0.5 block truncate text-sm font-medium text-slate-100 transition-colors duration-150 hover:text-blue-400"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.value)}
                        aria-label={`Copy ${item.label}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#070B16] text-slate-300 transition-colors duration-150 hover:border-slate-700 hover:text-white"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      {item.external && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${item.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#070B16] text-slate-300 transition-colors duration-150 hover:border-slate-700 hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/90 bg-[#0B1222] p-6 sm:p-8"
            >
              <h3 className="text-xl font-semibold text-slate-50">Send a message</h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Quick message composer for inquiries, academic projects, or collaboration.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    required
                    className="mt-2 w-full rounded-lg border border-slate-800 bg-[#070B16] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors duration-150 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    className="mt-2 w-full rounded-lg border border-slate-800 bg-[#070B16] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors duration-150 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Write your message here..."
                  required
                  className="mt-2 w-full resize-y rounded-lg border border-slate-800 bg-[#070B16] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors duration-150 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {formNotice && (
                <p role="status" className="mt-4 text-xs font-medium text-blue-300">
                  {formNotice}
                </p>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
