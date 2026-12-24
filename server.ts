import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const ALLOWED_SERVICES = new Set([
  'Strategic & Management Consulting',
  'YUSCOOP – Cooperative Finance',
  'Flexible Real estate banking',
  'Incubation Center & Knowledge Platform',
  'Business Advisory',
  'Digital Ajo – The YUSCIRCLE',
]);

const ALLOWED_ROLES = new Set([
  'Business Advisory Analyst',
  'Cooperative Finance Officer (YUSCOOP)',
  'Digital Ajo Coordinator (The YUSCIRCLE)',
  'Portfolio Manager',
  'Researcher',
  'Real Estate Financing Associate',
  'Incubation Programme Associate',
  'Systems & Software Specialist',
  'General / Spontaneous Application',
]);

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isEmailProviderConfigured(): boolean {
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const hasSmtp = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
  return hasResend || hasSmtp;
}

interface ConsultationPayload {
  name: string;
  email: string;
  service: string;
  message: string;
}

async function deliverEmail(params: {
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  const toEmail = process.env.CONSULTATION_TO_EMAIL?.trim() || 'info@yusfookltd.com';
  const fromEmail =
    process.env.EMAIL_FROM?.trim() ||
    process.env.SMTP_USER?.trim() ||
    'Yusfook Website <onboarding@resend.dev>';

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: params.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new Error(`Resend request failed (${response.status}): ${errText.slice(0, 200)}`);
    }
    return;
  }

  const smtpPort = Number(process.env.SMTP_PORT) || 465;
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST?.trim(),
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: process.env.SMTP_USER?.trim(),
      pass: process.env.SMTP_PASS?.trim(),
    },
  });

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: params.replyTo,
    subject: params.subject,
    text: params.text,
    html: params.html,
  });
}

async function sendConsultationEmail(payload: ConsultationPayload): Promise<void> {
  const safeSubject = sanitizeHeaderValue(
    `New Consultation Request: ${payload.service} — ${payload.name}`
  );
  const submittedAt = new Date().toISOString();

  const textBody = [
    'New consultation request received from the Yusfook website.',
    '',
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Service: ${payload.service}`,
    `Submitted At: ${submittedAt}`,
    '',
    'Message:',
    payload.message || '(No additional message provided)',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #020320; max-width: 600px; margin: 0 auto; border: 1px solid #e2e2ea; border-radius: 12px; overflow: hidden;">
      <div style="background: #02032A; padding: 20px 24px; border-bottom: 3px solid #FE9000;">
        <h2 style="margin: 0; color: #FE9000; font-size: 20px;">New Consultation Request</h2>
        <p style="margin: 6px 0 0; color: #ffffff; font-size: 13px;">Yusfook Consulting &amp; Associates Ltd Website</p>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 130px; color: #5B5B66;">Full Name</td>
            <td style="padding: 8px 0; color: #020320;">${escapeHtml(payload.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color: #1D63DC;">${escapeHtml(payload.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">Service</td>
            <td style="padding: 8px 0; color: #020320;">${escapeHtml(payload.service)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">Submitted</td>
            <td style="padding: 8px 0; color: #3F3F48;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #F7F7FA; border-radius: 8px;">
          <p style="margin: 0 0 8px; font-weight: bold; font-size: 13px; color: #5B5B66; text-transform: uppercase;">Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #020320;">${escapeHtml(payload.message || '(No additional message provided)')}</p>
        </div>
      </div>
    </div>
  `;

  await deliverEmail({
    replyTo: payload.email,
    subject: safeSubject,
    text: textBody,
    html: htmlBody,
  });
}

interface CareerApplicationPayload {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  portfolioUrl: string;
  coverNote: string;
}

async function sendCareerApplicationEmail(payload: CareerApplicationPayload): Promise<void> {
  const safeSubject = sanitizeHeaderValue(
    `Job Application: ${payload.role} — ${payload.fullName}`
  );
  const submittedAt = new Date().toISOString();

  const textBody = [
    'New career application received from the Yusfook website.',
    '',
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || 'Not provided'}`,
    `Role: ${payload.role}`,
    `CV / LinkedIn / Portfolio: ${payload.portfolioUrl || 'Not provided'}`,
    `Submitted At: ${submittedAt}`,
    '',
    'Cover Note:',
    payload.coverNote,
  ].join('\n');

  const safeLinkHtml = payload.portfolioUrl
    ? `<a href="${escapeHtml(payload.portfolioUrl)}" style="color: #1D63DC;">${escapeHtml(payload.portfolioUrl)}</a>`
    : 'Not provided';

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #020320; max-width: 600px; margin: 0 auto; border: 1px solid #e2e2ea; border-radius: 12px; overflow: hidden;">
      <div style="background: #02032A; padding: 20px 24px; border-bottom: 3px solid #FE9000;">
        <h2 style="margin: 0; color: #FE9000; font-size: 20px;">New Career Application</h2>
        <p style="margin: 6px 0 0; color: #ffffff; font-size: 13px;">Yusfook Consulting &amp; Associates Ltd Careers</p>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 145px; color: #5B5B66;">Full Name</td>
            <td style="padding: 8px 0; color: #020320;">${escapeHtml(payload.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color: #1D63DC;">${escapeHtml(payload.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">Phone</td>
            <td style="padding: 8px 0; color: #020320;">${escapeHtml(payload.phone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">Role</td>
            <td style="padding: 8px 0; color: #020320;">${escapeHtml(payload.role)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">CV / LinkedIn</td>
            <td style="padding: 8px 0;">${safeLinkHtml}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #5B5B66;">Submitted</td>
            <td style="padding: 8px 0; color: #3F3F48;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #F7F7FA; border-radius: 8px;">
          <p style="margin: 0 0 8px; font-weight: bold; font-size: 13px; color: #5B5B66; text-transform: uppercase;">Cover Note</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #020320;">${escapeHtml(payload.coverNote)}</p>
        </div>
      </div>
    </div>
  `;

  await deliverEmail({
    replyTo: payload.email,
    subject: safeSubject,
    text: textBody,
    html: htmlBody,
  });
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/consultation', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes before submitting again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Silent honeypot for automated spam bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const rawName = typeof body.name === 'string' ? sanitizeHeaderValue(body.name) : '';
    const rawEmail = typeof body.email === 'string' ? sanitizeHeaderValue(body.email) : '';
    const rawService = typeof body.service === 'string' ? sanitizeHeaderValue(body.service) : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (!rawName || rawName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter a valid name (up to 120 characters).' });
      return;
    }

    const emailRegex = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
    if (!rawEmail || rawEmail.length > 200 || !emailRegex.test(rawEmail)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    if (!ALLOWED_SERVICES.has(rawService)) {
      res.status(400).json({ ok: false, error: 'Please choose a valid service from the list.' });
      return;
    }

    if (rawMessage.length > 4000) {
      res.status(400).json({ ok: false, error: 'Message is too long (maximum 4,000 characters).' });
      return;
    }

    if (!isEmailProviderConfigured()) {
      res.status(200).json({
        ok: false,
        configured: false,
      });
      return;
    }

    try {
      await sendConsultationEmail({
        name: rawName,
        email: rawEmail,
        service: rawService,
        message: rawMessage,
      });
      res.status(200).json({ ok: true });
    } catch (err) {
      console.error('Consultation email delivery failed:', err instanceof Error ? err.message : err);
      res.status(502).json({
        ok: false,
        error:
          'We could not deliver your request right now. Please try again or email info@yusfookltd.com directly.',
      });
    }
  });

  app.post('/api/career-application', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const fullName = typeof body.fullName === 'string' ? sanitizeHeaderValue(body.fullName) : '';
    const email = typeof body.email === 'string' ? sanitizeHeaderValue(body.email) : '';
    const phone = typeof body.phone === 'string' ? sanitizeHeaderValue(body.phone) : '';
    const role = typeof body.role === 'string' ? sanitizeHeaderValue(body.role) : '';
    const portfolioUrl = typeof body.portfolioUrl === 'string' ? body.portfolioUrl.trim() : '';
    const coverNote = typeof body.coverNote === 'string' ? body.coverNote.trim() : '';

    if (!fullName || fullName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter a valid full name.' });
      return;
    }

    const emailRegex = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
    if (!email || email.length > 200 || !emailRegex.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    if (phone.length > 40) {
      res.status(400).json({ ok: false, error: 'Phone number is too long.' });
      return;
    }

    if (!ALLOWED_ROLES.has(role)) {
      res.status(400).json({ ok: false, error: 'Please select a valid role from the list.' });
      return;
    }

    if (portfolioUrl) {
      if (portfolioUrl.length > 500) {
        res.status(400).json({ ok: false, error: 'Portfolio / CV link is too long.' });
        return;
      }
      try {
        const parsed = new URL(portfolioUrl);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          res.status(400).json({ ok: false, error: 'Portfolio / CV link must use http or https.' });
          return;
        }
      } catch {
        res.status(400).json({ ok: false, error: 'Please provide a valid Portfolio / CV link.' });
        return;
      }
    }

    if (!coverNote || coverNote.length > 4000) {
      res.status(400).json({ ok: false, error: 'Please provide a brief cover note (max 4,000 characters).' });
      return;
    }

    if (!isEmailProviderConfigured()) {
      res.status(200).json({ ok: false, configured: false });
      return;
    }

    try {
      await sendCareerApplicationEmail({
        fullName,
        email,
        phone,
        role,
        portfolioUrl,
        coverNote,
      });
      res.status(200).json({ ok: true });
    } catch (err) {
      console.error('Career email delivery failed:', err instanceof Error ? err.message : err);
      res.status(502).json({
        ok: false,
        error: 'We could not send your application right now. Please email info@yusfookltd.com directly.',
      });
    }
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(templatePath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
