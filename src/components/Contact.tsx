import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Download,
  Send,
  Phone,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData, isPlaceholderUrl } from '../data/portfolioData';

interface ContactProps {
  onPlaceholderClick: (fieldLabel: string) => void;
  onNotify: (text: string, variant?: 'info' | 'success') => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact({ onPlaceholderClick, onNotify }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const hasEndpoint = Boolean(portfolioData.contact.formEndpoint.trim());

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      onNotify('Email copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Email: ${portfolioData.contact.email}`, 'info');
    }
  };

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    fieldPath: string
  ) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onPlaceholderClick(fieldPath);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!hasEndpoint) {
      const subject = encodeURIComponent(
        form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `Hi Anjali,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
      );
      window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      setStatusMessage(
        'Opening your default email client with your drafted message.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const res = await fetch(portfolioData.contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || 'Portfolio Contact',
          message: form.message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to send message');
      }

      setStatus('sent');
      setStatusMessage('Thank you! Your message has been delivered.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setStatusMessage(
        `Unable to submit via endpoint right now. You can email directly at ${portfolioData.contact.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left details */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e2b96f]">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {portfolioData.contact.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {portfolioData.contact.supportingText}
            </p>

            {/* Direct email card */}
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111116] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Direct Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-[#e2b96f]"
                >
                  <Mail className="h-4 w-4 text-[#e2b96f]" />
                  <span className="break-all">{portfolioData.contact.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#e2b96f]/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {portfolioData.contact.showPhone && (
                <div className="mt-4 border-t border-white/[0.07] pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm text-zinc-200">
                    <Phone className="h-4 w-4 text-[#e2b96f]" />
                    <span>{portfolioData.contact.phone}</span>
                  </p>
                </div>
              )}
            </div>

            {/* Links & Resume */}
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={portfolioData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleSocialClick(
                    e,
                    portfolioData.social.linkedin,
                    'social.linkedin'
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#e2b96f]/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-[#e2b96f]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={portfolioData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleSocialClick(
                    e,
                    portfolioData.social.github,
                    'social.github'
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#e2b96f]/40 hover:text-white"
              >
                <Github className="h-4 w-4 text-[#e2b96f]" />
                <span>GitHub</span>
              </a>

              <a
                href={portfolioData.profile.resumePath}
                download={portfolioData.profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#e2b96f]/40 hover:text-white"
              >
                <Download className="h-4 w-4 text-[#e2b96f]" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right validated contact composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/[0.08] bg-[#111116] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                <h3 className="text-lg font-semibold text-zinc-100">
                  Send a message
                </h3>
                <span className="font-mono text-[11px] text-zinc-500">
                  {hasEndpoint
                    ? 'Direct form delivery enabled'
                    : 'Composes via your email client'}
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Name <span className="text-[#e2b96f]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e2b96f] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Email <span className="text-[#e2b96f]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e2b96f] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Software engineering role, project collaboration, etc."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e2b96f] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Message <span className="text-[#e2b96f]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about the opportunity or project..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e2b96f] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    status === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[11px] text-zinc-500">
                  Prefer direct email? Reach out at{' '}
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    className="text-zinc-300 underline decoration-zinc-700 underline-offset-4 hover:text-[#e2b96f]"
                  >
                    {portfolioData.contact.email}
                  </a>
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e2b96f] px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-[#f3d79b] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2b96f]"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === 'submitting'
                      ? 'Sending...'
                      : hasEndpoint
                      ? 'Send Message'
                      : 'Compose Email'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
