import { NextResponse, after } from 'next/server';
import nodemailer from 'nodemailer';

// One SMTP transport per server instance, reused across requests (skips re-auth on warm instances).
let transporter: nodemailer.Transporter | null = null;
function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      pool: true,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

type ContactBody = {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  source?: string;
  recovery?: string;
  startWhen?: string;
  callTime?: string;
};

/** Escape user input before it goes into the notification email HTML. */
function esc(value: string | undefined): string {
  return (value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Trim and cap free-text fields so oversized payloads are not forwarded. */
function clean(value: unknown, max = 2000): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim().slice(0, max);
  return trimmed || undefined;
}

async function appendInquiryToSheet(payload: {
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  recovery: string;
  startWhen: string;
  callTime: string;
  message: string;
  source: string;
}): Promise<void> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    throw new Error('GOOGLE_SHEETS_WEBHOOK_URL is not set');
  }

  // text/plain avoids Google Apps Script POST→GET redirect issues with application/json
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow',
    signal: AbortSignal.timeout(15_000),
  });

  const text = await res.text().catch(() => '');

  if (!res.ok) {
    throw new Error(`Sheet webhook failed (${res.status}): ${text || res.statusText}`);
  }

  if (text) {
    try {
      const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
      if (parsed.ok === false) {
        throw new Error(parsed.error || 'Sheet script returned ok:false');
      }
    } catch (err) {
      if (err instanceof SyntaxError) {
        // Non-JSON success body from Google — treat as ok
      } else {
        throw err;
      }
    }
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactBody;
    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 30);
    const subject = clean(body.subject, 200);
    const message = clean(body.message, 4000);
    const source = clean(body.source, 120);
    const recovery = clean(body.recovery, 200);
    const startWhen = clean(body.startWhen, 120);
    const callTime = clean(body.callTime, 120);

    if (!name || !message || (!email && !phone)) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'info.r3boot@gmail.com',
      ...(email ? { replyTo: email } : {}),
      subject: `Contact Form Submission: ${subject || 'New Message'}`,
      text: `
                Name: ${name}
                Email: ${email || 'Not provided'}
                Phone: ${phone || 'Not provided'}
                Subject: ${subject || 'General Inquiry'}
                Recovering from: ${recovery || 'Not provided'}
                Want to start: ${startWhen || 'Not provided'}
                Best time to call: ${callTime || 'Not provided'}
                Message: ${message}
            `,
      html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                    <div style="background-color: #513394; padding: 20px; text-align: center;">
                        <h1 style="color: white; margin: 0; font-size: 24px;">New Inquiry Received</h1>
                    </div>
                    <div style="padding: 30px;">
                        <p style="margin-bottom: 20px; font-size: 16px;">You have received a new message from the R3boot website contact form.</p>
                        
                        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
                            <p style="margin: 5px 0;"><strong>Name:</strong> ${esc(name)}</p>
                            <p style="margin: 5px 0;"><strong>Email:</strong> ${esc(email) || 'Not provided'}</p>
                            <p style="margin: 5px 0;"><strong>Phone:</strong> ${esc(phone) || 'Not provided'}</p>
                            <p style="margin: 5px 0;"><strong>Subject:</strong> ${esc(subject) || 'General Inquiry'}</p>
                            ${recovery ? `<p style="margin: 5px 0;"><strong>Recovering from:</strong> ${esc(recovery)}</p>` : ''}
                            ${startWhen ? `<p style="margin: 5px 0;"><strong>Want to start:</strong> ${esc(startWhen)}</p>` : ''}
                            ${callTime ? `<p style="margin: 5px 0;"><strong>Best time to call:</strong> ${esc(callTime)}</p>` : ''}
                        </div>

                        <p style="font-weight: bold; margin-bottom: 10px;">Message:</p>
                        <p style="line-height: 1.6; white-space: pre-wrap; background-color: #f9f9f9; padding: 20px; border-radius: 8px;">${esc(message)}</p>
                    </div>
                    <div style="background-color: #f4f4f4; padding: 15px; text-align: center; color: #777; font-size: 12px;">
                        This email was sent from the R3boot Website Contact Form.
                    </div>
                </div>
            `,
    };

    const sheetPayload = {
      timestamp: new Date().toISOString(),
      name,
      email: email || '',
      phone: phone || '',
      subject: subject || 'General Inquiry',
      recovery: recovery || '',
      startWhen: startWhen || '',
      callTime: callTime || '',
      message,
      source: source || 'contact',
    };

    // Email and Sheet are separate copies of the lead and run in parallel.
    const sendMail = getTransporter().sendMail(mailOptions);
    const addToSheet = appendInquiryToSheet(sheetPayload);

    // The slower copy finishes after the response. Failures are logged loudly.
    after(async () => {
      const [mail, sheet] = await Promise.allSettled([sendMail, addToSheet]);
      if (mail.status === 'rejected') {
        console.error('[LEAD EMAIL FAILED]', mail.reason instanceof Error ? mail.reason.message : mail.reason, sheetPayload);
      }
      if (sheet.status === 'rejected') {
        console.error('[LEAD SHEET FAILED]', sheet.reason instanceof Error ? sheet.reason.message : sheet.reason, sheetPayload);
      }
      if (mail.status === 'rejected' && sheet.status === 'rejected') {
        console.error('[LEAD LOST] Both email and Sheet failed for this lead:', JSON.stringify(sheetPayload));
      }
    });

    // Say "received" as soon as one copy is saved. If both fail, the form must tell the visitor to call.
    try {
      await Promise.any([sendMail, addToSheet]);
    } catch {
      return NextResponse.json(
        { message: 'Could not send right now. Please call or WhatsApp us on +91 97023 68612.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: 'Received' }, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error sending email:', errorMessage);
    console.error('Full error:', error);
    return NextResponse.json({ message: `Failed to send email: ${errorMessage}` }, { status: 500 });
  }
}
