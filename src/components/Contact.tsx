"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Facebook,
  AtSign,
  Mail,
  Send,
  MessageCircle,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import DownloadResumeButton from "./DownloadResumeButton";
import SectionHeading from "./SectionHeading";
import { CircularWipeBand } from "./MotionPrimitives";
import { profile } from "@/lib/data";

const socials = [
  { label: "WhatsApp", href: profile.whatsapp, Icon: WhatsAppIcon },
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "TikTok", href: profile.tiktok, Icon: TikTokIcon },
  { label: "Instagram", href: profile.instagram, Icon: Instagram },
  { label: "Threads", href: profile.threads, Icon: AtSign },
  { label: "YouTube", href: profile.youtube, Icon: Youtube },
  { label: "Facebook", href: profile.facebook, Icon: Facebook },
];

const SUBJECTS = [
  "Software engineering internship",
  "AI / Agentic engineering opportunity",
  "Full-stack web project",
  "Hackathon / collaboration",
  "Campus / student platform",
  "Something else",
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const WEB3FORMS_KEY = "a79c8b21-638c-402a-91b5-0234e1bf4676";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          replyto: form.email,
          subject: form.subject
            ? `Portfolio Message: ${form.subject} (from ${form.name})`
            : `Portfolio Message from ${form.name}`,
          message: form.message,
          from_name: `${form.name} via MattieTech Portfolio`,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to send message. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error. Please try again or reach out directly via email or WhatsApp."
      );
    }
  }

  return (
    <CircularWipeBand
      id="contact"
      bgClass="bg-blush"
      className="py-20 md:py-28 scroll-mt-16 bg-black text-espresso"
    >
      <div className="container-content">
        <SectionHeading
          icon={MessageCircle}
          index="10"
          eyebrow="SAY HI"
          title="LET'S BUILD SOMETHING REAL."
          description="Open to software engineering internships, AI roles, and collaborative projects."
          tone="blush"
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            <div className="rounded-[14px] bg-white text-espresso p-5 card-tactile">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-blush/40 text-blush-crimson grid place-items-center">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-espresso-muted">
                    DIRECT EMAIL
                  </h4>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-display font-bold text-lg hover:text-blush-crimson transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <p className="text-xs text-espresso-muted">
                Form submissions land directly in this inbox with 1-click reply support.
              </p>
            </div>

            <div className="rounded-[14px] bg-olive text-bone p-5 card-tactile">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-lime-acid text-olive grid place-items-center">
                    <WhatsAppIcon size={18} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-lime-acid">
                      WHATSAPP INSTANT CHAT
                    </h4>
                    <a
                      href={profile.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display font-bold text-lg text-bone hover:text-lime-acid transition-colors"
                    >
                      {profile.whatsappNumber}
                    </a>
                  </div>
                </div>

                <a
                  href={`${profile.whatsapp}?text=${encodeURIComponent(
                    "Hello Matthew, I'm reaching out from your portfolio."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-lime-acid text-olive font-mono text-[11px] uppercase tracking-wider font-semibold px-4 py-2 hover:bg-white transition-colors"
                >
                  Message
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-blush-crimson font-semibold mb-3">
                ・ VERIFIED SOCIALS
              </h4>
              <div className="flex flex-wrap gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/85 text-espresso px-3.5 py-2 text-xs font-mono uppercase tracking-wider hover:bg-espresso hover:text-lime-acid transition-colors"
                  >
                    <Icon size={14} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <DownloadResumeButton variant="text" label="Download CV (PDF)" />
            </div>
          </motion.div>

          {/* Right: Crisp White Contact Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-[14px] bg-white text-espresso p-6 sm:p-8 card-tactile space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Name"
                id="name"
                value={form.name}
                onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                required
              />
              <Field
                label="Email"
                id="email"
                type="email"
                value={form.email}
                onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                required
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="text-[11px] font-mono uppercase tracking-[0.18em] text-espresso-muted"
              >
                Subject
              </label>
              <select
                id="subject"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                className="mt-2 w-full rounded-lg border border-espresso/20 bg-bone/50 px-4 py-3 text-sm text-espresso outline-none focus:border-blush-crimson transition-colors cursor-pointer"
              >
                <option value="">What&apos;s this about?</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="text-[11px] font-mono uppercase tracking-[0.18em] text-espresso-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-2 w-full rounded-lg border border-espresso/20 bg-bone/50 px-4 py-3 text-sm text-espresso outline-none focus:border-blush-crimson transition-colors resize-none"
                placeholder="Tell me about your role, project, or collaboration…"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              data-cursor="SEND"
              className="btn-espresso w-full sm:w-auto disabled:opacity-70"
            >
              {status === "sending" ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={14} />
                </>
              )}
            </button>

            {status === "success" && (
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-lime-acid/30 border border-espresso/20 text-espresso text-xs font-medium">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>Message sent! I&apos;ll get back to you soon.</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-blush/30 border border-blush-crimson/40 text-blush-crimson text-xs font-medium">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </CircularWipeBand>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-[11px] font-mono uppercase tracking-[0.18em] text-espresso-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-espresso/20 bg-bone/50 px-4 py-3 text-sm text-espresso outline-none focus:border-blush-crimson transition-colors"
      />
    </div>
  );
}

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 2a9.94 9.94 0 0 0-8.544 15.073L2 22l4.98-1.306A9.947 9.947 0 0 0 12 22c5.514 0 10-4.486 10-10S17.514 2 12 2zm0 18c-1.663 0-3.238-.453-4.597-1.242l-.329-.193-2.957.776.79-2.884-.212-.338A7.954 7.954 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
    </svg>
  );
}

function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82c-1.02-.9-1.6-2.19-1.6-3.62h-3.14v13.44c0 1.55-1.26 2.8-2.8 2.8a2.8 2.8 0 0 1 0-5.6c.26 0 .51.03.75.1V9.8a5.94 5.94 0 0 0-.75-.05A5.95 5.95 0 1 0 15 15.7V9.24a7.09 7.09 0 0 0 4.14 1.32V7.42a4.85 4.85 0 0 1-2.54-1.6Z" />
    </svg>
  );
}
