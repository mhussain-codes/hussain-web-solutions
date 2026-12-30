import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Clock, Mail, MessageCircle, Send } from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { siteInfo } from '../data/site';
import { submitFormSubmit } from '../lib/formSubmit';

const services = [
  'Custom Web Development',
  'Shopify & E-Commerce',
  'WordPress & CMS Solutions',
  'Workflow & Bot Automation',
  'Performance & Technical SEO',
  'Custom Web Applications',
  'WordPress Development',
  'WooCommerce Store',
  'Shopify Store',
  'AI Automation',
  'WhatsApp Automation',
  'Website Redesign',
  'SaaS Management System',
  'Dashboard',
  'White-label Agency Partner',
  'Other Project',
];
const times = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00'];
const inputClass = 'w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white text-sm focus:outline-none focus:border-violet-400 transition-colors';
const labelClass = 'block text-xs font-semibold text-slate-300 mb-1.5';

const Booking = () => {
  const detectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Karachi';
  const timezones = useMemo(() => {
    const zones = typeof Intl.supportedValuesOf === 'function'
      ? Intl.supportedValuesOf('timeZone')
      : ['Asia/Karachi','Asia/Dubai','Asia/Riyadh','Europe/London','America/New_York','Australia/Sydney','UTC'];
    return [...new Set([detectedTimezone, 'Asia/Karachi', ...zones])];
  }, [detectedTimezone]);
  const minDate = new Date(Date.now() + 30 * 60 * 1000).toISOString().slice(0, 10);
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service');
  const [form, setForm] = useState({
    name: '', email: '', whatsapp: '', service: services.includes(requestedService) ? requestedService : services[0], date: '', time: '10:00',
    timezone: detectedTimezone, duration: '30', message: '', website: '',
  });
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [submitted, setSubmitted] = useState(null);
  const [loadingLabel, setLoadingLabel] = useState('Sending Meeting Request...');
  const loadingTimers = useRef([]);

  const change = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setErrors((current) => ({ ...current, [event.target.name]: undefined }));
  };

  const clearLoadingTimers = () => {
    loadingTimers.current.forEach(clearTimeout);
    loadingTimers.current = [];
  };
  useEffect(() => clearLoadingTimers, []);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email.';
    if (!form.date) next.date = 'Please choose a date.';
    if (!form.time) next.time = 'Please choose a time.';
    if (!form.timezone) next.timezone = 'Please choose your timezone.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const downloadIcs = () => {
    if (!result?.links?.ics) return;
    const url = URL.createObjectURL(new Blob([result.links.ics], { type: 'text/calendar' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hussain-meeting.ics';
    link.click();
    URL.revokeObjectURL(url);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'loading' || !validate()) return;
    const snapshot = { ...form };
    setSubmitted(snapshot);
    setStatus('loading');
    setResult(null);
    setLoadingLabel('Sending Meeting Request...');
    clearLoadingTimers();
    loadingTimers.current = [
      setTimeout(() => setLoadingLabel('Sending your request to Hussain...'), 4000),
      setTimeout(() => setLoadingLabel('Almost done. Please keep this page open...'), 12000),
    ];
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      let response;
      try {
        response = await fetch('/api/book-meeting', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...snapshot, duration: Number(snapshot.duration), prepare: true }),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeout);
      }
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setResult(data);
        setErrors(data.errors || {});
        setStatus('error');
        return;
      }
      if (!data.notification && !data.calendar) {
        // Bounded wait: two 12s attempts max, so Sending can never hang.
        const { ok } = await submitFormSubmit(data.notificationPayload || {}, { timeoutMs: 12000, attempts: 2 });
        if (!ok) {
          setResult({ ...data, error: 'Your request could not be sent in time. Please tap Retry, or send it on WhatsApp or email below.' });
          setStatus('error');
          return;
        }
      }
      setResult(data);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setResult({
        error: error?.name === 'AbortError'
          ? 'Sending timed out. Please tap Retry, or send your request on WhatsApp or email below.'
          : 'Network error. Please tap Retry, or send your request on WhatsApp or email below.',
      });
    } finally {
      clearLoadingTimers();
    }
  };

  const fallbackText = encodeURIComponent(
    `Hi Hussain, I would like to book a meeting.\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nDate and time: ${form.date} ${form.time} ${form.timezone}\nMessage: ${form.message}`,
  );

  return (
    <div className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Book a Meeting | Hussain Web Solutions"
        description="Book a meeting with M Hussain Masood for WordPress, Shopify, web development, SaaS development or n8n automation work."
        canonical="https://hussain-web-solutions-gamma.vercel.app/book-meeting"
      />
      <Reveal>
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
            <CalendarCheck size={15} /><span>Book a Meeting</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Book a Meeting with Hussain</h1>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Choose a date and time in your timezone. Your request goes to Hussain by email, and he will confirm the final meeting link.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <Reveal delay={100} className="lg:col-span-5 space-y-6">
          <div className="cosmic-card p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-white">How it works</h2>
            {[
              'Choose your preferred date, time and timezone.',
              'Send your name, email and project service.',
              'Hussain confirms by email or WhatsApp with the meeting link.',
            ].map((step, index) => (
              <div key={step} className="flex gap-3 text-sm text-slate-300">
                <span className="w-7 h-7 shrink-0 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center font-bold">{index + 1}</span>
                <span>{step}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-white/[0.06] space-y-3 text-sm">
              <p className="flex items-center gap-2 text-slate-300"><Clock size={16} className="text-emerald-400" /> Hussain timezone: Asia/Karachi</p>
              <a className="flex items-center gap-2 text-slate-300 hover:text-emerald-300" href={`${siteInfo.contact.whatsappLink}?text=${fallbackText}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} className="text-emerald-400" /> WhatsApp: {siteInfo.contact.whatsapp}
              </a>
              <a className="flex items-center gap-2 text-slate-300 hover:text-violet-300" href={`mailto:${siteInfo.contact.email}`}>
                <Mail size={16} className="text-violet-400" /> {siteInfo.contact.email}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200} className="lg:col-span-7">
          <div className="cosmic-card p-6 sm:p-10">
            {status === 'success' ? (
              <div className="text-center py-10 space-y-5" role="status" aria-live="polite">
                <CheckCircle2 size={52} className="text-emerald-400 mx-auto" />
                <div>
                  <h2 className="text-3xl font-extrabold text-white">Meeting Booked</h2>
                  <p className="text-emerald-300 text-sm font-semibold mt-2">Your meeting request has been sent successfully.</p>
                </div>
                <div className="max-w-lg mx-auto text-left rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5 space-y-2 text-sm text-slate-200">
                  <p><span className="text-slate-400">Name:</span> <strong className="text-white">{submitted?.name || form.name}</strong></p>
                  <p><span className="text-slate-400">Service:</span> <strong className="text-white">{submitted?.service || form.service}</strong></p>
                  <p><span className="text-slate-400">Date:</span> <strong className="text-white">{submitted?.date || form.date}</strong></p>
                  <p><span className="text-slate-400">Time:</span> <strong className="text-white">{submitted?.time || form.time} ({submitted?.timezone || form.timezone})</strong></p>
                  <p><span className="text-slate-400">Duration:</span> <strong className="text-white">{submitted?.duration || form.duration} minutes</strong></p>
                  <p><span className="text-slate-400">Email:</span> <strong className="text-white break-all">{submitted?.email || form.email}</strong></p>
                </div>
                <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
                  Hussain has been notified by email and will confirm the final meeting link to <strong className="text-white">{submitted?.email || form.email}</strong> by email or WhatsApp.
                  Please add this meeting to your calendar below so you and Hussain both get a reminder before the meeting.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  {result?.links?.googleCalendar && <a className="btn-secondary" href={result.links.googleCalendar} target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>}
                  {result?.links?.outlookCalendar && <a className="btn-secondary" href={result.links.outlookCalendar} target="_blank" rel="noopener noreferrer">Add to Outlook</a>}
                  {result?.links?.ics && <button type="button" className="btn-secondary cursor-pointer" onClick={downloadIcs}>Download Calendar Reminder</button>}
                  {result?.calendar?.meetLink && <a className="btn-primary" href={result.calendar.meetLink} target="_blank" rel="noopener noreferrer">Open Google Meet</a>}
                </div>
                <button type="button" className="btn-secondary mt-2 cursor-pointer" onClick={() => { setStatus('idle'); setResult(null); setSubmitted(null); }}>Book another meeting</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5" noValidate>
                <h2 className="text-lg font-bold text-white">Meeting Details</h2>
                {status === 'error' && (
                  <div className="p-4 text-sm rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200" role="alert">
                    <p>{result?.error || 'Please check the highlighted fields and try again.'}</p>
                    <div className="flex flex-wrap gap-3 mt-3">
                      <button type="button" className="underline font-semibold cursor-pointer" onClick={submit}>Retry</button>
                      <a className="underline font-semibold" href={result?.links?.whatsapp || `${siteInfo.contact.whatsappLink}?text=${fallbackText}`} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
                      <a className="underline font-semibold" href={result?.links?.mailto || `mailto:${siteInfo.contact.email}?subject=Meeting%20request&body=${fallbackText}`}>Send by Email</a>
                    </div>
                  </div>
                )}
                <input type="text" name="website" value={form.website} onChange={change} tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-name" className={labelClass}>Your Name *</label>
                    <input id="booking-name" name="name" value={form.name} onChange={change} className={inputClass} placeholder="Your full name" autoComplete="name" />
                    {errors.name && <p className="text-xs text-rose-300 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="booking-email" className={labelClass}>Email Address *</label>
                    <input id="booking-email" name="email" type="email" value={form.email} onChange={change} className={inputClass} placeholder="you@company.com" autoComplete="email" />
                    {errors.email && <p className="text-xs text-rose-300 mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-whatsapp" className={labelClass}>WhatsApp Number</label>
                    <input id="booking-whatsapp" name="whatsapp" type="tel" value={form.whatsapp} onChange={change} className={inputClass} placeholder="+44 ..." autoComplete="tel" />
                  </div>
                  <div>
                    <label htmlFor="booking-service" className={labelClass}>Service *</label>
                    <select id="booking-service" name="service" value={form.service} onChange={change} className={`${inputClass} bg-[#0c0f24]`}>
                      {services.map((service) => <option key={service}>{service}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="booking-date" className={labelClass}>Date *</label>
                    <input id="booking-date" name="date" type="date" min={minDate} value={form.date} onChange={change} className={inputClass} />
                    {errors.date && <p className="text-xs text-rose-300 mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label htmlFor="booking-time" className={labelClass}>Time *</label>
                    <select id="booking-time" name="time" value={form.time} onChange={change} className={`${inputClass} bg-[#0c0f24]`}>
                      {times.map((time) => <option key={time}>{time}</option>)}
                    </select>
                    {errors.time && <p className="text-xs text-rose-300 mt-1">{errors.time}</p>}
                  </div>
                  <div>
                    <label htmlFor="booking-duration" className={labelClass}>Duration</label>
                    <select id="booking-duration" name="duration" value={form.duration} onChange={change} className={`${inputClass} bg-[#0c0f24]`}>
                      <option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">60 minutes</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="booking-timezone" className={labelClass}>Your Timezone *</label>
                  <select id="booking-timezone" name="timezone" value={form.timezone} onChange={change} className={`${inputClass} bg-[#0c0f24]`}>
                    {timezones.map((zone) => <option key={zone}>{zone}</option>)}
                  </select>
                  {errors.timezone && <p className="text-xs text-rose-300 mt-1">{errors.timezone}</p>}
                </div>
                <div>
                  <label htmlFor="booking-message" className={labelClass}>Message</label>
                  <textarea id="booking-message" name="message" rows={4} value={form.message} onChange={change} className={inputClass} placeholder="Tell Hussain about your project or what you want to discuss." />
                </div>
                <button type="submit" disabled={status === 'loading'} aria-busy={status === 'loading'} className="w-full btn-primary py-3 text-sm font-semibold justify-center cursor-pointer disabled:opacity-60">
                  {status === 'loading' ? loadingLabel : <><span>Book Meeting</span><Send size={16} /></>}
                </button>
                <p className="text-xs text-slate-400 text-center">Prefer a project brief instead? <Link to="/contact" className="text-violet-300 underline">Use the contact form</Link>.</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Booking;
