import type { IncomingMessage, ServerResponse } from 'node:http';

type ContactRequest = IncomingMessage & { body?: unknown };

const INQUIRY_LABELS = {
  project: 'Project Inquiry',
  partnership: 'Strategic Partnership',
  general: 'General Inquiry',
  initiative: 'Educational Initiative',
} as const;

type InquiryType = keyof typeof INQUIRY_LABELS;

interface ContactInquiry {
  inquiryType: InquiryType;
  name: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sendJson(
  response: ServerResponse,
  statusCode: number,
  payload: Record<string, string | boolean>,
): void {
  response.statusCode = statusCode;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(payload));
}

function readString(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const normalized = value.trim();
  return normalized.length <= maxLength ? normalized : null;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function emailLayout(eyebrow: string, title: string, content: string): string {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#14233b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 12px;background:#f1f5f9;">
      <tr><td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;">
          <tr><td style="padding:28px 32px;background:#071b3a;color:#ffffff;">
            <p style="margin:0 0 10px;color:#27d8ff;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">${eyebrow}</p>
            <h1 style="margin:0;font-size:24px;line-height:1.3;">${title}</h1>
            <p style="margin:10px 0 0;color:#cbd5e1;font-size:13px;">Innovation. Intelligence. Impact.</p>
          </td></tr>
          <tr><td style="padding:28px 32px;">${content}</td></tr>
          <tr><td style="padding:18px 32px;background:#f8fafc;color:#64748b;font-size:12px;line-height:1.6;">
            AscardX Era · Moaz Group of Companies<br />
            <a href="https://www.ascardxera.com" style="color:#087bff;text-decoration:none;">www.ascardxera.com</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

function detailRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:12px;font-weight:bold;vertical-align:top;">${label}</td>
    <td style="padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#14233b;font-size:14px;vertical-align:top;">${value || 'Not provided'}</td>
  </tr>`;
}

function isInquiryType(value: unknown): value is InquiryType {
  return typeof value === 'string' && Object.hasOwn(INQUIRY_LABELS, value);
}

function parseInquiry(body: unknown): ContactInquiry | null {
  if (!isRecord(body)) return null;

  const inquiryType = body.inquiryType;
  const name = readString(body.name, 120);
  const organization = readString(body.organization, 160);
  const email = readString(body.email, 254);
  const phone = readString(body.phone, 64);
  const service = readString(body.service, 120);
  const message = readString(body.message, 5000);

  if (
    !isInquiryType(inquiryType) ||
    !name ||
    name.length < 2 ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    organization === null ||
    phone === null ||
    service === null ||
    !message ||
    message.length < 10
  ) {
    return null;
  }

  return { inquiryType, name, organization, email, phone, service, message };
}

export default async function handler(req: ContactRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const inquiry = parseInquiry(req.body);
  if (!inquiry) {
    sendJson(res, 400, {
      error: 'Please check your details and make sure your inquiry is complete.',
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) {
    console.error('Contact email is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL.');
    sendJson(res, 503, {
      error: 'The contact form is temporarily unavailable. Please try again later.',
    });
    return;
  }

  const safeName = escapeHtml(inquiry.name);
  const safeOrganization = escapeHtml(inquiry.organization);
  const safeEmail = escapeHtml(inquiry.email);
  const safePhone = escapeHtml(inquiry.phone);
  const safeService = escapeHtml(inquiry.service);
  const safeMessage = escapeHtml(inquiry.message).replace(/\r?\n/g, '<br />');
  const inquiryLabel = INQUIRY_LABELS[inquiry.inquiryType];
  const adminHtml = emailLayout(
    'New website inquiry',
    inquiryLabel,
    `<p style="margin:0 0 18px;color:#475569;font-size:14px;line-height:1.7;">A new inquiry was submitted through the AscardX Era website.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
      ${detailRow('Name', safeName)}
      ${detailRow('Organization', safeOrganization)}
      ${detailRow('Email', `<a href="mailto:${safeEmail}" style="color:#087bff;">${safeEmail}</a>`)}
      ${detailRow('Phone / WhatsApp', safePhone)}
      ${detailRow('Service', safeService)}
    </table>
    <h2 style="margin:24px 0 8px;font-size:15px;">Message</h2>
    <div style="padding:16px;border:1px solid #e2e8f0;border-radius:10px;color:#334155;font-size:14px;line-height:1.7;">${safeMessage}</div>`,
  );
  const customerHtml = emailLayout(
    'We received your message',
    `Thank you, ${safeName}`,
    `<p style="margin:0;color:#475569;font-size:15px;line-height:1.8;">Thank you for contacting AscardX Era. We’ve received your ${escapeHtml(inquiryLabel.toLowerCase())} and our team will review it. We’ll get back to you as soon as possible.</p>
    <p style="margin:20px 0 0;color:#475569;font-size:14px;line-height:1.8;">For your reference, your inquiry was about <strong style="color:#14233b;">${safeService || 'our services'}</strong>.</p>
    <p style="margin:20px 0 0;color:#14233b;font-size:14px;font-weight:bold;">The AscardX Era Team</p>`,
  );

  try {
    const response = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        {
          from: sender,
          to: [recipient],
          reply_to: inquiry.email,
          subject: `New ${inquiryLabel} received`,
          html: adminHtml,
          text: `${inquiryLabel}\nName: ${inquiry.name}\nOrganization: ${inquiry.organization || 'Not provided'}\nEmail: ${inquiry.email}\nPhone: ${inquiry.phone || 'Not provided'}\nService: ${inquiry.service || 'Not specified'}\n\nMessage:\n${inquiry.message}`,
        },
        {
          from: sender,
          to: [inquiry.email],
          reply_to: recipient,
          subject: 'Thank you for contacting AscardX Era',
          html: customerHtml,
          text: `Thank you, ${inquiry.name}. We received your ${inquiryLabel.toLowerCase()} and our team will get back to you as soon as possible.`,
        },
      ]),
    });

    if (!response.ok) {
      console.error(`Resend rejected the contact emails with status ${response.status}.`);
      sendJson(res, 502, {
        error: 'Your inquiry could not be emailed right now. Please try again later.',
      });
      return;
    }

    sendJson(res, 200, { success: true });
  } catch (error) {
    console.error('Contact email delivery request failed:', error);
    sendJson(res, 502, {
      error: 'Your inquiry could not be emailed right now. Please try again later.',
    });
  }
}
