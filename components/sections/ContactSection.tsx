'use client';

import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  MapPin,
  MessageSquare,
  ShieldCheck,
  ArrowUpRight,
  User,
  PenLine,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/ui/SocialIcons';
import { contactFormSchema, ContactFormValues } from '@/lib/validations/contact';

gsap.registerPlugin(ScrollTrigger);

const CONTACT_INFO = {
  email: 'mohamed.web.contactme@gmail.com',
  phone: '01121702436',
  whatsapp: '01013026172',
  github: 'https://github.com/2MohamedHssan',
  linkedin: 'https://www.linkedin.com/in/mohamed-hassan-frontend/',
};

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(CONTACT_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState(null);
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        setSubmitState({
          type: 'error',
          message: payload?.message || 'Failed to send message. Please try again.',
        });
        return;
      }

      setSubmitState({
        type: 'success',
        message: 'Message sent successfully! Confirmation email delivered to your inbox.',
      });
      reset();
    } catch {
      setSubmitState({
        type: 'error',
        message: 'Network error while sending message. Please try again.',
      });
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            refreshPriority: 0,
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-[46] isolate w-full min-h-screen bg-[#000000] text-white py-28 md:py-36 px-5 sm:px-8 md:px-14 lg:px-24 overflow-x-clip select-none border-t border-amber-500/20"
    >
      {/* Subtle Ambient Gold Radial Glow (Zero CSS blur) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 85%, rgba(245,158,11,0.09) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-amber-500/15">
          <div>
            <div className="contact-reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs tracking-[0.2em] uppercase mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
              <span>06 // CONTACT ME</span>
            </div>
            <h2 className="contact-reveal text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none text-white">
              LET&apos;S BUILD{' '}
              <span className="bg-linear-to-r from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                SOMETHING ICONIC
              </span>
            </h2>
          </div>

          <div className="contact-reveal flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />
            <span>AVAILABLE FOR WORLDWIDE CONTRACTS</span>
          </div>
        </div>

        {/* ================= CONTENT DUAL GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT: DIRECT CONTACT DOCK (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="contact-reveal space-y-6">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Have a project in mind or just want to say hi?
              </h3>
              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                Whether you need high-end 3D WebGL immersion, scalable Next.js architecture, or production SaaS dashboards, I am ready to turn your vision into reality.
              </p>

              {/* Direct Action Capsules */}
              <div className="space-y-3 pt-2">
                {/* Email Pill */}
                <div className="p-4 rounded-2xl bg-[#08080a] border border-amber-500/25 flex items-center justify-between gap-3 group hover:border-amber-400/60 transition-colors shadow-lg">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] font-mono text-zinc-400 block uppercase">DIRECT INBOX</span>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-xs sm:text-sm font-mono text-white group-hover:text-amber-300 transition-colors truncate block"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    title="Copy Email"
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-amber-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Pill (Call) */}
                <div className="p-4 rounded-2xl bg-[#08080a] border border-amber-500/25 flex items-center justify-between gap-3 group hover:border-amber-400/60 transition-colors shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400 block uppercase">DIRECT CALL</span>
                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="text-xs sm:text-sm font-mono text-white group-hover:text-amber-300 transition-colors"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyPhone}
                    title="Copy Phone"
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-amber-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* WhatsApp Pill */}
                <div className="p-4 rounded-2xl bg-[#08080a] border border-amber-500/25 flex items-center justify-between gap-3 group hover:border-amber-400/60 transition-colors shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 shrink-0">
                      <WhatsAppIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400 block uppercase">WHATSAPP</span>
                      <a
                        href={`https://wa.me/2${CONTACT_INFO.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs sm:text-sm font-mono text-white group-hover:text-amber-300 transition-colors"
                      >
                        {CONTACT_INFO.whatsapp}
                      </a>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/2${CONTACT_INFO.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Chat on WhatsApp"
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-amber-300 transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Location Pill */}
                <div className="p-4 rounded-2xl bg-[#08080a] border border-amber-500/25 flex items-center gap-3 shadow-lg">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-400 block uppercase">LOCATION &amp; TIMEZONE</span>
                    <span className="text-xs sm:text-sm font-mono text-white">Egypt (UTC+2) • Available Worldwide</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-white hover:border-amber-400/50 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-amber-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-white hover:border-amber-400/50 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4 text-amber-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Bottom Guarantee */}
            <div className="contact-reveal p-4 rounded-2xl bg-[#08080a] border border-amber-500/20 flex items-center gap-3 text-xs font-mono text-zinc-400">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Instant confirmation email &amp; reply within 24 hours.</span>
            </div>
          </div>

          {/* RIGHT: REACT HOOK FORM + ZOD TRANSMISSION FORM (7 COLS) */}
          <div className="lg:col-span-7">
            <div className="contact-reveal relative rounded-3xl p-6 sm:p-10 bg-[#08080b] border border-amber-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
              {/* CAD Corner Brackets */}
              <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-amber-400 pointer-events-none" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-amber-400 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-amber-400 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-amber-400 pointer-events-none" />

              <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2 flex items-center justify-between">
                <span>SEND DIRECT MESSAGE</span>
                <Send className="w-5 h-5 text-amber-400" />
              </h4>
              <p className="text-xs font-mono text-zinc-400 mb-8">
                Fill in the details below — validated with React Hook Form &amp; Zod.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                {/* Row 1: First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-firstName"
                      className="text-[11px] font-mono text-amber-300 block mb-2 uppercase tracking-wider"
                    >
                      First Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-firstName"
                        type="text"
                        disabled={isSubmitting}
                        placeholder="First Name"
                        {...register('firstName')}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors font-mono disabled:opacity-60 ${
                          errors.firstName
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-white/15 focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {errors.firstName && (
                      <p className="mt-1.5 text-[11px] font-mono text-red-400">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-lastName"
                      className="text-[11px] font-mono text-amber-300 block mb-2 uppercase tracking-wider"
                    >
                      Last Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-lastName"
                        type="text"
                        disabled={isSubmitting}
                        placeholder="Last Name"
                        {...register('lastName')}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors font-mono disabled:opacity-60 ${
                          errors.lastName
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-white/15 focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {errors.lastName && (
                      <p className="mt-1.5 text-[11px] font-mono text-red-400">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-mono text-amber-300 block mb-2 uppercase tracking-wider"
                    >
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-email"
                        type="email"
                        disabled={isSubmitting}
                        placeholder="name@company.com"
                        {...register('email')}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors font-mono disabled:opacity-60 ${
                          errors.email
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-white/15 focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 text-[11px] font-mono text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="text-[11px] font-mono text-amber-300 block mb-2 uppercase tracking-wider"
                    >
                      Subject
                    </label>
                    <div className="relative">
                      <PenLine className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-subject"
                        type="text"
                        disabled={isSubmitting}
                        placeholder="Project inquiry or role"
                        {...register('subject')}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors font-mono disabled:opacity-60 ${
                          errors.subject
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-white/15 focus:border-amber-400'
                        }`}
                      />
                    </div>
                    {errors.subject && (
                      <p className="mt-1.5 text-[11px] font-mono text-red-400">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-mono text-amber-300 block mb-2 uppercase tracking-wider"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    disabled={isSubmitting}
                    placeholder="Tell me about your product, timeline, and requirements..."
                    {...register('message')}
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors font-mono resize-y min-h-[140px] disabled:opacity-60 ${
                      errors.message
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/15 focus:border-amber-400'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[11px] font-mono text-red-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-linear-to-r from-amber-500 via-amber-400 to-amber-600 text-black font-black font-mono text-xs uppercase tracking-[0.2em] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-[0_10px_30px_rgba(245,158,11,0.35)] disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SENDING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>

                {submitState && (
                  <div
                    role="status"
                    className={`p-3.5 rounded-xl font-mono text-xs text-center flex items-center justify-center gap-2 border ${
                      submitState.type === 'success'
                        ? 'bg-amber-500/10 border-amber-400/45 text-amber-300'
                        : 'bg-red-500/10 border-red-500/45 text-red-300'
                    }`}
                  >
                    {submitState.type === 'success' ? (
                      <Check className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{submitState.message}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
