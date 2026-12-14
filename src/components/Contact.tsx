import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Linkedin,
  Github,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Pencil,
  Check,
  X,
  Send,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { ContactInfo } from '../data/portfolioData';

interface ContactProps {
  contact: ContactInfo;
  onChange: (updated: ContactInfo) => void;
}

export function Contact({ contact, onChange }: ContactProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingLinks, setEditingLinks] = useState(false);
  const [draft, setDraft] = useState<ContactInfo>(contact);

  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [directMailNotice, setDirectMailNotice] = useState(false);
  const [composeNotice, setComposeNotice] = useState(false);

  const handleOpenEdit = () => {
    setDraft(contact);
    setEditingLinks(true);
  };

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    onChange({
      email: draft.email.trim() || contact.email,
      phone: draft.phone.trim() || contact.phone,
      linkedinUrl: draft.linkedinUrl.trim() || contact.linkedinUrl,
      githubUrl: draft.githubUrl.trim() || contact.githubUrl,
      location: draft.location.trim() || contact.location,
      availabilityNote: draft.availabilityNote.trim() || contact.availabilityNote,
    });
    setEditingLinks(false);
  };

  const resolvedSubject =
    subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
  const resolvedBody = `${message.trim() || 'Hello Poorvika,'}\n\nBest regards,\n${senderName.trim() || ''}`.trim();

  const directMailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent('Portfolio Inquiry')}`;
  const directGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent('Portfolio Inquiry')}`;

  const composedMailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(resolvedBody)}`;
  const composedGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(resolvedBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleCopyDraft = async () => {
    const fullText = `To: ${contact.email}\nSubject: ${resolvedSubject}\n\n${resolvedBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const telHref = `tel:${contact.phone.replace(/\s+/g, '')}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[#E5E5E5]/60 border-t border-[#392B2B]/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-medium text-[#702C42] mb-2">
              Get in Touch
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#702C42]">
              Let&apos;s Connect!
            </h2>
          </motion.div>

          {!editingLinks && (
            <button
              type="button"
              onClick={handleOpenEdit}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#702C42] border border-[#702C42]/25 hover:border-[#702C42] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="w-4 h-4" aria-hidden="true" />
              <span>Edit Contact Links</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clickable Links & Editable Profiles */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {editingLinks ? (
              <form
                onSubmit={handleSaveLinks}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#392B2B]/10 space-y-4"
              >
                <h3 className="font-display text-xl font-semibold text-[#392B2B]">
                  Update Contact &amp; Social Links
                </h3>
                <label className="block">
                  <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                    Email Address
                  </span>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    value={draft.phone}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                    LinkedIn Profile URL
                  </span>
                  <input
                    type="url"
                    value={draft.linkedinUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, linkedinUrl: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                    GitHub Profile URL
                  </span>
                  <input
                    type="url"
                    value={draft.githubUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, githubUrl: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-[#392B2B]/75 mb-1">
                    Location / Institution
                  </span>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={(e) =>
                      setDraft({ ...draft, location: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-lg bg-[#F5EBDD]/40 border border-[#392B2B]/20 text-sm text-[#392B2B] focus:outline-none focus:border-[#702C42]"
                  />
                </label>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingLinks(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-[#E5E5E5] text-[#392B2B] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span>Cancel</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-[#702C42] text-white cursor-pointer"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Save Links</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#392B2B]/10 space-y-6">
                <p className="text-base text-[#392B2B]/85 leading-relaxed">
                  {contact.availabilityNote}
                </p>

                <div className="space-y-3">
                  {/* Email Card with direct mailto + quick copy */}
                  <div className="flex items-center justify-between gap-2 p-4 rounded-xl bg-[#F5EBDD]/55 border border-[#392B2B]/10">
                    <a
                      href={directMailtoHref}
                      target="_top"
                      onClick={() => setDirectMailNotice(true)}
                      className="group flex items-center gap-3.5 min-w-0 flex-1"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white text-[#702C42] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#392B2B]/70">
                          Email
                        </div>
                        <div className="text-sm sm:text-base font-medium text-[#392B2B] group-hover:text-[#702C42] transition-colors truncate">
                          {contact.email}
                        </div>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-xs font-medium text-[#702C42] border border-[#702C42]/20 hover:border-[#702C42] transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone Link */}
                  <a
                    href={telHref}
                    target="_top"
                    className="group flex items-center justify-between p-4 rounded-xl bg-[#F5EBDD]/55 hover:bg-[#F5EBDD] border border-[#392B2B]/10 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-white text-[#702C42] flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#392B2B]/70">
                          Phone
                        </div>
                        <div className="text-sm sm:text-base font-medium text-[#392B2B] tabular-nums truncate">
                          {contact.phone}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#702C42] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  {/* LinkedIn Link */}
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-xl bg-[#F5EBDD]/55 hover:bg-[#F5EBDD] border border-[#392B2B]/10 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-white text-[#702C42] flex items-center justify-center shrink-0">
                        <Linkedin className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#392B2B]/70">
                          LinkedIn
                        </div>
                        <div className="text-sm sm:text-base font-medium text-[#392B2B] truncate">
                          {contact.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#702C42] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  {/* GitHub Link */}
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-xl bg-[#F5EBDD]/55 hover:bg-[#F5EBDD] border border-[#392B2B]/10 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-white text-[#702C42] flex items-center justify-center shrink-0">
                        <Github className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#392B2B]/70">
                          GitHub
                        </div>
                        <div className="text-sm sm:text-base font-medium text-[#392B2B] truncate">
                          {contact.githubUrl.replace(/^https?:\/\/(www\.)?/, '')}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#702C42] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#E5E5E5]/45 border border-[#392B2B]/10">
                    <div className="w-10 h-10 rounded-lg bg-white text-[#702C42] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#392B2B]/70">
                        Location &amp; Institution
                      </div>
                      <div className="text-sm sm:text-base font-medium text-[#392B2B]">
                        {contact.location}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Email Actions: Gmail Web + Default Mail App */}
                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={directGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#702C42] text-white text-sm font-medium hover:bg-[#572032] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send Direct Email</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
                    </a>

                    <a
                      href={directMailtoHref}
                      target="_top"
                      onClick={() => setDirectMailNotice(true)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F5EBDD] text-[#702C42] border border-[#702C42]/25 hover:border-[#702C42] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Default Mail App</span>
                    </a>
                  </div>

                  {directMailNotice && (
                    <p className="text-xs text-[#392B2B]/80 bg-[#F5EBDD]/70 border border-[#392B2B]/10 rounded-lg px-3.5 py-2.5">
                      If your device didn&apos;t open a mail app automatically, use{' '}
                      <a
                        href={directGmailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#702C42] underline underline-offset-2"
                      >
                        Send Direct Email (Gmail Web)
                      </a>{' '}
                      or copy <span className="font-medium">{contact.email}</span> above.
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Email Message Composer */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white border border-[#392B2B]/10"
          >
            <h3 className="font-display text-2xl font-semibold text-[#392B2B] mb-2">
              Start a Conversation
            </h3>
            <p className="text-sm text-[#392B2B]/75 mb-6">
              Draft a note below and open it directly in Gmail or your default
              email client addressed to{' '}
              <span className="font-medium text-[#702C42]">{contact.email}</span>.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setComposeNotice(true);
              }}
              className="space-y-4"
            >
              <label className="block">
                <span className="block text-xs font-medium text-[#392B2B]/75 mb-1.5">
                  Your Name
                </span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F5EBDD]/40 border border-[#392B2B]/18 text-sm text-[#392B2B] placeholder:text-[#392B2B]/45 focus:outline-none focus:border-[#702C42]"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-[#392B2B]/75 mb-1.5">
                  Subject
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, Collaboration, or Project Inquiry"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F5EBDD]/40 border border-[#392B2B]/18 text-sm text-[#392B2B] placeholder:text-[#392B2B]/45 focus:outline-none focus:border-[#702C42]"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-[#392B2B]/75 mb-1.5">
                  Message
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F5EBDD]/40 border border-[#392B2B]/18 text-sm text-[#392B2B] placeholder:text-[#392B2B]/45 focus:outline-none focus:border-[#702C42]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={composedGmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#702C42] text-white text-sm font-medium hover:bg-[#572032] transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Gmail</span>
                </a>

                <a
                  href={composedMailtoHref}
                  target="_top"
                  onClick={() => setComposeNotice(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F5EBDD] text-[#702C42] border border-[#702C42]/25 hover:border-[#702C42] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#E5E5E5]/70 hover:bg-[#E5E5E5] text-[#392B2B] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="w-4 h-4 text-[#702C42]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              {composeNotice && (
                <p className="text-xs text-[#392B2B]/80 bg-[#F5EBDD]/70 border border-[#392B2B]/10 rounded-lg px-3.5 py-2.5">
                  Triggered your device&apos;s default email app. If nothing
                  opened (common when no desktop mail client is configured),
                  click{' '}
                  <a
                    href={composedGmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#702C42] underline underline-offset-2"
                  >
                    Open in Gmail
                  </a>{' '}
                  or use <span className="font-medium">Copy Message</span>.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
