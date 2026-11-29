import { NextResponse } from 'next/server';

const RECIPIENT_EMAIL = 'tabsheerul07@gmail.com';

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const message = String(body?.message || '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in your name, email, and message.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error('Resend API error:', errText);
        return NextResponse.json(
          { error: 'Failed to send email. Please try again or email directly.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: 'resend' });
    }

    // Fallback when RESEND_API_KEY is not configured yet
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${mailBody}`;

    return NextResponse.json({ ok: true, mode: 'mailto', mailtoUrl });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
