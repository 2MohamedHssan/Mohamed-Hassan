import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { contactFormSchema } from '@/lib/validations/contact';

interface InlineLogoAttachment {
  filename: string;
  content: Buffer;
  cid: string;
  contentType: string;
  contentDisposition: 'inline';
}

let cachedLogoAttachment: InlineLogoAttachment | null = null;

async function getLogoAttachment(): Promise<InlineLogoAttachment | null> {
  if (cachedLogoAttachment) return cachedLogoAttachment;

  try {
    const logoPath = path.join(process.cwd(), 'public', 'logo.webp');
    const webpBuffer = await fs.readFile(logoPath);

    try {
      const sharpMod = await import('sharp');
      const sharpFn = sharpMod.default;
      const pngBuffer = await sharpFn(webpBuffer)
        .resize({ width: 160, withoutEnlargement: true })
        .png({ compressionLevel: 9 })
        .toBuffer();

      cachedLogoAttachment = {
        filename: 'mh-logo.png',
        content: pngBuffer,
        cid: 'mh-logo',
        contentType: 'image/png',
        contentDisposition: 'inline',
      };
      return cachedLogoAttachment;
    } catch {
      cachedLogoAttachment = {
        filename: 'mh-logo.webp',
        content: webpBuffer,
        cid: 'mh-logo',
        contentType: 'image/webp',
        contentDisposition: 'inline',
      };
      return cachedLogoAttachment;
    }
  } catch {
    return null;
  }
}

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

    const safeSubjectQuery = encodeURIComponent(`Re: ${subject}`);
    const logoAttachment = await getLogoAttachment();
    const inlineAttachments = logoAttachment ? [logoAttachment] : [];
    const logoImgTag = logoAttachment
      ? `<img src="cid:mh-logo" alt="Mohamed Hassan Logo" width="52" style="display:block; width:52px; height:auto; border:0;" />`
      : `<span style="display:inline-block; padding:6px 12px; border-radius:8px; background-color:#0f172a; color:#fbbf24; font-size:12px; font-weight:800; letter-spacing:1.5px;">MH</span>`;

    // 1. Direct executive notification email to portfolio owner (Bright White & Gold)
    await transporter.sendMail({
      from: `"${fullName}" <${emailUser}>`,
      replyTo: email,
      to: emailUser,
      subject: `[Portfolio Inquiry] ${subject} — ${fullName}`,
      attachments: inlineAttachments,
      html: `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f5f7; padding:36px 16px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#ffffff; border-radius:16px; border:1px solid #e5e7eb; overflow:hidden; box-shadow:0 8px 30px rgba(15,23,42,0.06);">
                <tr>
                  <td style="height:5px; background:linear-gradient(90deg,#d97706,#f59e0b,#fbbf24); font-size:0; line-height:0;">&nbsp;</td>
                </tr>
                <tr>
                  <td style="padding:28px 32px 22px; border-bottom:1px solid #f1f5f9;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td align="left" valign="middle">
                          ${logoImgTag}
                        </td>
                        <td align="right" valign="middle">
                          <span style="display:inline-block; padding:5px 12px; border-radius:999px; background-color:#fef3c7; border:1px solid #fcd34d; color:#b45309; font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase;">
                            New Contact Message
                          </span>
                        </td>
                      </tr>
                    </table>
                    <h1 style="margin:18px 0 0; font-size:22px; line-height:1.35; font-weight:800; color:#0f172a;">
                      ${safeSubject}
                    </h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding:24px 32px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; margin-bottom:22px;">
                      <tr>
                        <td style="padding:14px 18px; border-bottom:1px solid #e2e8f0;">
                          <span style="display:block; font-size:10px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:#64748b; margin-bottom:3px;">From</span>
                          <span style="font-size:15px; font-weight:700; color:#0f172a;">${safeName}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:14px 18px;">
                          <span style="display:block; font-size:10px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:#64748b; margin-bottom:3px;">Reply Email</span>
                          <a href="mailto:${safeEmail}" style="font-size:14px; font-weight:600; color:#d97706; text-decoration:none;">${safeEmail}</a>
                        </td>
                      </tr>
                    </table>

                    <p style="margin:0 0 8px; font-size:11px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:#64748b;">
                      Message Details
                    </p>
                    <div style="background-color:#fffbeb; border-left:4px solid #f59e0b; border-radius:8px; padding:18px 20px; font-size:15px; line-height:1.75; color:#1e293b;">
                      ${safeMessage}
                    </div>

                    <div style="margin-top:26px; text-align:center;">
                      <a href="mailto:${safeEmail}?subject=${safeSubjectQuery}" style="display:inline-block; padding:12px 26px; border-radius:10px; background-color:#0f172a; color:#ffffff; font-size:13px; font-weight:700; text-decoration:none; letter-spacing:0.3px;">
                        Reply to ${safeName} &rarr;
                      </a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 32px; background-color:#f8fafc; border-top:1px solid #e2e8f0; text-align:center; font-size:12px; color:#64748b;">
                    Delivered via <strong style="color:#0f172a;">Mohamed Hassan</strong> Portfolio Contact System
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `,
    });

    // 2. Crisp Light & Gold executive confirmation auto-reply to sender
    await transporter.sendMail({
      from: `"Mohamed Hassan" <${emailUser}>`,
      to: email,
      subject: 'Thanks for reaching out — Mohamed Hassan',
      attachments: inlineAttachments,
      html: `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f5f7; padding:36px 16px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#ffffff; border-radius:18px; border:1px solid #e5e7eb; overflow:hidden; box-shadow:0 10px 35px rgba(15,23,42,0.06);">
                <tr>
                  <td style="height:5px; background:linear-gradient(90deg,#d97706,#f59e0b,#fbbf24); font-size:0; line-height:0;">&nbsp;</td>
                </tr>
                <tr>
                  <td style="padding:32px 32px 24px; border-bottom:1px solid #f1f5f9;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td align="left" valign="middle">
                          ${logoImgTag}
                        </td>
                        <td align="right" valign="middle">
                          <span style="display:inline-block; padding:5px 12px; border-radius:999px; background-color:#ecfdf5; border:1px solid #a7f3d0; color:#047857; font-size:11px; font-weight:700; letter-spacing:0.5px;">
                            Message Received
                          </span>
                        </td>
                      </tr>
                    </table>
                    <h1 style="margin:22px 0 8px; font-size:26px; line-height:1.25; font-weight:800; color:#0f172a;">
                      Thank you, ${safeName}!
                    </h1>
                    <p style="margin:0; font-size:15px; line-height:1.7; color:#475569;">
                      I appreciate you reaching out. Your inquiry has been safely received, and I will get back to you within <strong style="color:#0f172a;">24 hours</strong>.
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:26px 32px;">
                    <p style="margin:0 0 10px; font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; color:#b45309;">
                      Your Message Summary
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #f59e0b; border-radius:10px;">
                      <tr>
                        <td style="padding:16px 20px; font-size:14px; line-height:1.7; color:#334155;">
                          <p style="margin:0 0 6px;"><strong style="color:#0f172a;">Subject:</strong> ${safeSubject}</p>
                          <p style="margin:0 0 6px;"><strong style="color:#0f172a;">Email:</strong> ${safeEmail}</p>
                          <p style="margin:10px 0 4px;"><strong style="color:#0f172a;">Message:</strong></p>
                          <p style="margin:0; color:#475569;">${safeMessage}</p>
                        </td>
                      </tr>
                    </table>

                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:28px; padding-top:22px; border-top:1px solid #e2e8f0;">
                      <tr>
                        <td>
                          <p style="margin:0; font-size:15px; font-weight:800; color:#0f172a;">Mohamed Hassan</p>
                          <p style="margin:3px 0 14px; font-size:13px; color:#64748b;">
                            Front-End Developer &bull; React &bull; Next.js &bull; TypeScript &bull; Three.js
                          </p>
                          <div>
                            <a href="https://www.linkedin.com/in/mohamed-hassan-frontend/" style="display:inline-block; margin-right:8px; margin-bottom:6px; padding:7px 14px; border-radius:8px; background-color:#fffbeb; border:1px solid #fde68a; color:#b45309; font-size:12px; font-weight:700; text-decoration:none;">
                              LinkedIn
                            </a>
                            <a href="https://github.com/2MohamedHssan" style="display:inline-block; margin-right:8px; margin-bottom:6px; padding:7px 14px; border-radius:8px; background-color:#f8fafc; border:1px solid #cbd5e1; color:#0f172a; font-size:12px; font-weight:700; text-decoration:none;">
                              GitHub
                            </a>
                            <a href="https://wa.me/201013026172" style="display:inline-block; margin-bottom:6px; padding:7px 14px; border-radius:8px; background-color:#f8fafc; border:1px solid #cbd5e1; color:#0f172a; font-size:12px; font-weight:700; text-decoration:none;">
                              WhatsApp
                            </a>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding:16px 32px; background-color:#f8fafc; border-top:1px solid #e2e8f0; text-align:center; font-size:11px; color:#94a3b8;">
                    Automated confirmation from Mohamed Hassan&rsquo;s Portfolio &bull; Cairo, Egypt (UTC+2)
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `,
    });

    return NextResponse.json({ message: 'Emails sent successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ message: 'Failed to send email. Please try again later.' }, { status: 500 });
  }
}
