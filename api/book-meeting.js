const OWNER_EMAIL = process.env.BOOKING_NOTIFICATION_EMAIL || 'hussainxwebsolutions@gmail.com';
const OWNER_WHATSAPP = '923255269507';
const SERVICES = [
  'WordPress Development',
  'WooCommerce Store',
  'Shopify Store',
  'AI Automation',
  'WhatsApp Automation',
  'Website Redesign',
  'Other Project',
];

const clean = (value, max = 1000) => String(value || '').trim().slice(0, max);
const escapeHtml = (value) => clean(value, 5000).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const icsEscape = (value) => clean(value, 5000).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
const stamp = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

function zonedTimeToUtc(date, time, timeZone) {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  let utc = Date.UTC(year, month - 1, day, hour, minute);
  for (let i = 0; i < 3; i += 1) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date(utc));
    const get = (type) => Number(parts.find((part) => part.type === type)?.value);
    const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
    const wanted = Date.UTC(year, month - 1, day, hour, minute);
    const next = utc + (wanted - asUtc);
    if (next === utc) break;
    utc = next;
  }
  return new Date(utc);
}

function buildLinks(booking, start, end) {
  const title = `Meeting with Hussain Web Solutions - ${booking.service}`;
  const details = [
    `Meeting request from ${booking.name} (${booking.email})`,
    `Service: ${booking.service}`,
    `Requested time: ${booking.date} ${booking.time} ${booking.timezone}`,
    booking.message ? `Message: ${booking.message}` : '',
    'Hussain will confirm the final meeting link by email or WhatsApp.',
    'Reminder: please be ready 5 minutes before the meeting.',
  ].filter(Boolean).join('\n');
  const google = new URL('https://calendar.google.com/calendar/render');
  google.searchParams.set('action', 'TEMPLATE');
  google.searchParams.set('text', title);
  google.searchParams.set('dates', `${stamp(start)}/${stamp(end)}`);
  google.searchParams.set('details', details);
  google.searchParams.set('add', OWNER_EMAIL);
  const outlook = new URL('https://outlook.live.com/calendar/0/deeplink/compose');
  outlook.searchParams.set('path', '/calendar/action/compose');
  outlook.searchParams.set('rru', 'addevent');
  outlook.searchParams.set('subject', title);
  outlook.searchParams.set('startdt', start.toISOString());
  outlook.searchParams.set('enddt', end.toISOString());
  outlook.searchParams.set('body', details);
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hussain Web Solutions//Meeting Booking//EN',
    'CALSCALE:GREGORIAN', 'METHOD:REQUEST', 'BEGIN:VEVENT',
    `UID:${Date.now()}-${booking.email}@hussain-web-solutions-gamma.vercel.app`,
    `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${icsEscape(title)}`, `DESCRIPTION:${icsEscape(details)}`,
    `ORGANIZER;CN=Hussain Web Solutions:mailto:${OWNER_EMAIL}`,
    `ATTENDEE;CN=${icsEscape(booking.name)};RSVP=TRUE:mailto:${booking.email}`,
    'STATUS:TENTATIVE', 'BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder: meeting with Hussain Web Solutions in 30 minutes', 'END:VALARM', 'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder: meeting with Hussain Web Solutions tomorrow', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const fallbackText = `Hi Hussain, I would like to book a meeting.\nName: ${booking.name}\nEmail: ${booking.email}\nService: ${booking.service}\nDate and time: ${booking.date} ${booking.time} ${booking.timezone}\nDuration: ${booking.duration} minutes\nMessage: ${booking.message || '-'}`;
  return {
    googleCalendar: google.toString(),
    outlookCalendar: outlook.toString(),
    ics,
    mailto: `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`Meeting request - ${booking.service}`)}&body=${encodeURIComponent(fallbackText)}`,
    whatsapp: `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(fallbackText)}`,
  };
}

async function googleAccessToken() {
  if (process.env.GOOGLE_CALENDAR_ACCESS_TOKEN) return process.env.GOOGLE_CALENDAR_ACCESS_TOKEN;
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN } = process.env;
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REFRESH_TOKEN) return null;
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      client_secret: GOOGLE_CLIENT_SECRET,
      refresh_token: GOOGLE_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  });
  if (!response.ok) throw new Error('Google token refresh failed');
  return (await response.json()).access_token;
}

async function createGoogleEvent(booking, start, end) {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  const token = await googleAccessToken();
  if (!calendarId || !token) return null;
  const event = {
    summary: `Meeting with ${booking.name} - ${booking.service}`,
    description: `Booked from Hussain Web Solutions portfolio.\nEmail: ${booking.email}\nWhatsApp: ${booking.whatsapp || '-'}\nMessage: ${booking.message || '-'}`,
    start: { dateTime: start.toISOString(), timeZone: booking.timezone },
    end: { dateTime: end.toISOString(), timeZone: booking.timezone },
    attendees: [{ email: booking.email, displayName: booking.name }],
    reminders: { useDefault: true },
  };
  if (process.env.BOOKING_CREATE_GOOGLE_MEET === 'true') {
    event.conferenceData = { createRequest: { requestId: `hws-${Date.now()}`, conferenceSolutionKey: { type: 'hangoutsMeet' } } };
  }
  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?sendUpdates=all${event.conferenceData ? '&conferenceDataVersion=1' : ''}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(event),
  });
  if (!response.ok) throw new Error('Google Calendar event creation failed');
  const data = await response.json();
  return { id: data.id, htmlLink: data.htmlLink, meetLink: data.hangoutLink || null };
}

async function sendResend(booking, start, links) {
  if (!process.env.RESEND_API_KEY || !process.env.BOOKING_FROM_EMAIL) return false;
  const subject = `Meeting request: ${booking.service} - ${booking.date} ${booking.time} ${booking.timezone}`;
  const text = `New meeting request\n\nName: ${booking.name}\nEmail: ${booking.email}\nWhatsApp: ${booking.whatsapp || '-'}\nService: ${booking.service}\nDate: ${booking.date}\nTime: ${booking.time} ${booking.timezone}\nDuration: ${booking.duration} minutes\nUTC: ${start.toISOString()}\nMessage: ${booking.message || '-'}\n\nGoogle Calendar: ${links.googleCalendar}`;
  const send = async (to, bodyText, withIcs) => {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.BOOKING_FROM_EMAIL,
        to: [to],
        reply_to: booking.email,
        subject,
        text: bodyText,
        html: `<pre style="font-family:Arial,sans-serif;white-space:pre-wrap">${escapeHtml(bodyText)}</pre>`,
        ...(withIcs ? { attachments: [{ filename: 'hussain-meeting.ics', content: Buffer.from(links.ics).toString('base64') }] } : {}),
      }),
    });
    if (!response.ok) throw new Error('Resend email failed');
  };
  await send(OWNER_EMAIL, text, true);
  await send(booking.email, `Thanks ${booking.name}. Your meeting request has been received.\n\n${text}\n\nHussain will confirm the final meeting link by email or WhatsApp.`, true);
  return true;
}

function formSubmitPayload(booking, start) {
  return {
      _subject: `Meeting request: ${booking.service} - ${booking.date} ${booking.time} ${booking.timezone}`,
      _replyto: booking.email,
      _cc: booking.email,
      _autoresponse: `Meeting booked: your request for ${booking.date} at ${booking.time} (${booking.timezone}) has been received. Hussain will confirm the final meeting link by email or WhatsApp. Reminder: please add the meeting to your calendar and be ready 5 minutes before.`,
      _template: 'table',
      _captcha: 'false',
      Name: booking.name,
      Email: booking.email,
      WhatsApp: booking.whatsapp || '-',
      Service: booking.service,
      Date: booking.date,
      Time: `${booking.time} ${booking.timezone}`,
      Duration: `${booking.duration} minutes`,
      UTC: start.toISOString(),
      Message: booking.message || '-',
      Reminder: 'Hussain: please confirm the meeting link and remind the visitor before the meeting. Visitor: please add the calendar reminder and be ready 5 minutes before.',
  };
}

async function sendFormSubmit(booking, start) {
  const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: 'https://hussain-web-solutions-gamma.vercel.app', Referer: 'https://hussain-web-solutions-gamma.vercel.app/book-meeting' },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      _subject: `Meeting request: ${booking.service} - ${booking.date} ${booking.time} ${booking.timezone}`,
      _replyto: booking.email,
      _template: 'table',
      _captcha: 'false',
      Name: booking.name,
      Email: booking.email,
      WhatsApp: booking.whatsapp || '-',
      Service: booking.service,
      Date: booking.date,
      Time: `${booking.time} ${booking.timezone}`,
      Duration: `${booking.duration} minutes`,
      UTC: start.toISOString(),
      Message: booking.message || '-',
    }),
  });
  if (!response.ok) throw new Error('FormSubmit notification failed');
  const data = await response.json().catch(() => ({}));
  if (!(data.success === true || data.success === 'true')) throw new Error('FormSubmit notification failed');
  return true;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const body = req.body || {};
  if (clean(body.website)) return res.status(200).json({ ok: true, status: 'received' });
  const booking = {
    name: clean(body.name, 100),
    email: clean(body.email, 160).toLowerCase(),
    whatsapp: clean(body.whatsapp, 40),
    service: clean(body.service, 80),
    date: clean(body.date, 10),
    time: clean(body.time, 5),
    timezone: clean(body.timezone, 80),
    duration: [30, 45, 60].includes(Number(body.duration)) ? Number(body.duration) : 30,
    message: clean(body.message, 2000),
  };
  const errors = {};
  if (booking.name.length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) errors.email = 'Please enter a valid email.';
  if (!SERVICES.includes(booking.service)) errors.service = 'Please choose a service.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(booking.date)) errors.date = 'Please choose a date.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(booking.time)) errors.time = 'Please choose a time.';
  try { Intl.DateTimeFormat(undefined, { timeZone: booking.timezone }); } catch { errors.timezone = 'Please choose a valid timezone.'; }
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });

  const start = zonedTimeToUtc(booking.date, booking.time, booking.timezone);
  if (Number.isNaN(start.getTime()) || start.getTime() < Date.now() + 30 * 60 * 1000) {
    return res.status(400).json({ ok: false, errors: { date: 'Please choose a time at least 30 minutes from now.' } });
  }
  const end = new Date(start.getTime() + booking.duration * 60000);
  const links = buildLinks(booking, start, end);

  if (process.env.BOOKING_DRY_RUN === 'true') {
    return res.status(200).json({ ok: true, status: 'dry_run', notification: 'dry_run', calendar: null, links, startUtc: start.toISOString(), endUtc: end.toISOString() });
  }

  if (body.prepare === true) {
    // FormSubmit/Cloudflare blocks many server signatures (403 error 1010),
    // so the browser sends the notification with its own signature, exactly
    // like the working contact form. Server only validates and prepares.
    let calendar = null;
    let notification = null;
    try { calendar = await createGoogleEvent(booking, start, end); } catch { /* browser route below */ }
    if (!calendar) {
      try { if (await sendResend(booking, start, links)) notification = 'resend'; } catch { /* browser route below */ }
    }
    return res.status(200).json({
      ok: true,
      status: calendar ? 'confirmed' : (notification ? 'request_sent' : 'prepared'),
      notification,
      calendar,
      links,
      notificationEndpoint: `https://formsubmit.co/ajax/${OWNER_EMAIL}`,
      notificationPayload: formSubmitPayload(booking, start),
      startUtc: start.toISOString(),
      endUtc: end.toISOString(),
    });
  }

  let calendar = null;
  let notification = null;
  const failures = [];
  try { calendar = await createGoogleEvent(booking, start, end); } catch (error) { failures.push(error.message); }
  try {
    if (await sendResend(booking, start, links)) notification = 'resend';
    else if (await sendFormSubmit(booking, start)) notification = 'formsubmit';
  } catch (error) { failures.push(error.message); }

  if (!calendar && !notification) {
    return res.status(502).json({
      ok: false,
      status: 'fallback_required',
      error: 'Online notification could not be sent. Please use WhatsApp or email below so your request reaches Hussain.',
      links, startUtc: start.toISOString(), endUtc: end.toISOString(),
    });
  }
  return res.status(200).json({
    ok: true,
    status: calendar ? 'confirmed' : 'request_sent',
    notification,
    calendar,
    links,
    startUtc: start.toISOString(),
    endUtc: end.toISOString(),
    warnings: failures.length ? ['One integration needs attention, but your request was received through another route.'] : [],
  });
};
