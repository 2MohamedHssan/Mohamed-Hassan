import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { contactFormSchema } from '@/lib/validations/contact';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'Validation failed',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, '');

    if (!emailUser || !emailPass) {
      return NextResponse.json(
        { message: 'Email service credentials are not configured on the server.' },
        { status: 500 }
      );
    }

    const { firstName, lastName, email, subject, message } = parsed.data;
    const fullName = `${firstName} ${lastName}`;

    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // 1. Direct notification email to portfolio owner
    await transporter.sendMail({
      from: `"${fullName}" <${emailUser}>`,
      replyTo: email,
      to: emailUser,
      subject: `[Portfolio Contact] ${subject} — ${fullName}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; background-color: #050507; color: #f4f4f5;">
          <div style="max-width: 600px; margin: auto; background-color: #09090d; padding: 28px; border-radius: 14px; border: 1px solid rgba(245, 158, 11, 0.35);">
            <p style="margin: 0 0 12px; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #f59e0b;">
              New Portfolio Transmission
            </p>
            <h2 style="margin: 0 0 18px; color: #ffffff; font-size: 20px;">${safeSubject}</h2>
            <div style="padding: 16px; background: #000000; border-radius: 10px; border: 1px solid #27272a; font-size: 14px; line-height: 1.7; color: #e4e4e7;">
              <p style="margin: 0 0 8px;"><strong style="color: #fbbf24;">Name:</strong> ${safeName}</p>
              <p style="margin: 0 0 8px;"><strong style="color: #fbbf24;">Email:</strong> ${safeEmail}</p>
              <p style="margin: 12px 0 4px;"><strong style="color: #fbbf24;">Message:</strong></p>
              <p style="margin: 0; color: #d4d4d8;">${safeMessage}</p>
            </div>
            <p style="margin: 18px 0 0; font-size: 12px; color: #71717a; text-align: center;">
              Mohamed Hassan • Front-End Developer &amp; 3D Interactive Specialist
            </p>
          </div>
        </div>
      `,
    });

    // 2. Luxury Obsidian & Gold confirmation auto-reply to sender
    await transporter.sendMail({
      from: `"Mohamed Hassan" <${emailUser}>`,
      to: email,
      subject: 'Thanks for reaching out — Mohamed Hassan',
      html: `
        <div style="background-color: #050507; padding: 30px 16px; font-family: 'Segoe UI', Arial, sans-serif;">
          <div style="max-width: 600px; margin: auto; background-color: #09090d; border-radius: 14px; overflow: hidden; border: 1px solid rgba(245, 158, 11, 0.4);">
            <div style="background: linear-gradient(135deg, #000000 0%, #1c1917 100%); border-bottom: 2px solid #f59e0b; padding: 24px 30px; text-align: center;">
              <h1 style="margin: 0; font-size: 24px; color: #ffffff;">Thank You, <span style="color: #fbbf24;">${safeName}</span>!</h1>
            </div>
            <div style="padding: 28px 30px; color: #e4e4e7;">
              <p style="font-size: 15px; line-height: 1.7; margin: 0 0 18px;">
                I appreciate you getting in touch. I have received your message regarding <strong>${safeSubject}</strong> and will respond promptly within 24 hours.
              </p>

              <div style="background-color: #000000; padding: 16px 20px; border-left: 3px solid #f59e0b; border-radius: 8px; font-size: 13px; line-height: 1.6;">
                <p style="margin: 4px 0;"><strong style="color: #fbbf24;">Name:</strong> ${safeName}</p>
                <p style="margin: 4px 0;"><strong style="color: #fbbf24;">Email:</strong> ${safeEmail}</p>
                <p style="margin: 4px 0;"><strong style="color: #fbbf24;">Subject:</strong> ${safeSubject}</p>
                <p style="margin: 8px 0 0;"><strong style="color: #fbbf24;">Message:</strong><br/>${safeMessage}</p>
              </div>

              <p style="font-size: 13px; color: #a1a1aa; margin-top: 28px; line-height: 1.6;">
                Best regards,<br/>
                <strong style="color: #ffffff;">Mohamed Hassan</strong><br/>
                Front-End Developer (React / Next.js / TypeScript / Three.js)<br/>
                <a href="https://www.linkedin.com/in/mohamed-hassan-frontend/" style="color: #f59e0b; text-decoration: none;">LinkedIn</a> •
                <a href="https://github.com/2MohamedHssan" style="color: #f59e0b; text-decoration: none;">GitHub</a>
              </p>
            </div>
            <div style="background-color: #000000; text-align: center; font-size: 11px; color: #71717a; padding: 14px; border-top: 1px solid #18181b;">
              Automated confirmation from Mohamed Hassan’s Portfolio
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ message: 'Emails sent successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ message: 'Failed to send email. Please try again later.' }, { status: 500 });
  }
}
