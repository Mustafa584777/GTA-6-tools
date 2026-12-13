import { NextRequest, NextResponse } from 'next/server';

const CONTACT_RECIPIENT = process.env.CONTACT_EMAIL || 'evscooternews@gmail.com';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeLine(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeBody(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return NextResponse.json(
        { ok: false, error: 'Unsupported content type.' },
        { status: 415 }
      );
    }

    const rawText = await req.text();
    if (rawText.length > 10_000) {
      return NextResponse.json(
        { ok: false, error: 'Submission payload is too large.' },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawText) as Record<string, unknown>;

    // Silent honeypot drop for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = sanitizeLine(body.name, 80);
    const senderEmail = sanitizeLine(body.email, 120);
    const topic = sanitizeLine(body.topic, 80) || 'General Inquiry';
    const message = sanitizeBody(body.message, 2500);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(senderEmail)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a message of at least 10 characters.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const resendFrom = process.env.RESEND_FROM_EMAIL || 'GTA 6 Tools <onboarding@resend.dev>';

    if (resendApiKey) {
      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [CONTACT_RECIPIENT],
          reply_to: senderEmail,
          subject: `[GTA 6 Tools] ${topic} — ${name}`,
          text: `Name: ${name}\nReply-To: ${senderEmail}\nTopic: ${topic}\n\n${message}`,
        }),
      });

      if (!mailRes.ok) {
        return NextResponse.json(
          { ok: false, error: 'Unable to forward message right now. Please try again shortly.' },
          { status: 502 }
        );
      }
    }

    // Never return or leak CONTACT_RECIPIENT in client responses
    return NextResponse.json({
      ok: true,
      status: 'received',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request format.' },
      { status: 400 }
    );
  }
}
