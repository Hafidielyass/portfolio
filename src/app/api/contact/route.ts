import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT = "elyass.hafidii@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: { name?: unknown; mail?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const mail = typeof body.mail === "string" ? body.mail.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!name || !mail || !message) {
    return NextResponse.json(
      { error: "Name, mail, and message are required." },
      { status: 400 },
    );
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass || pass.startsWith("replace-with-your")) {
    return NextResponse.json(
      { error: "Email is not configured yet." },
      { status: 500 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      replyTo: mail,
      to: RECIPIENT,
      subject: `New message from ${name}`,
      text: `Name: ${name}\nMail: ${mail}\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #0B1020; border-radius: 12px; color: #D8E7FF;">
          <h2 style="margin: 0 0 16px; color: #D8E7FF;">New portfolio message</h2>
          <p style="margin: 0 0 24px; color: #8FA4C8;">You received a new message from the portfolio contact form.</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #64748B; width: 90px; vertical-align: top;">Name</td>
              <td style="padding: 8px 0; color: #D8E7FF;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; width: 90px; vertical-align: top;">Mail</td>
              <td style="padding: 8px 0; color: #D8E7FF;">${escapeHtml(mail)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; width: 90px; vertical-align: top;">Message</td>
              <td style="padding: 8px 0; color: #D8E7FF; white-space: pre-wrap;">${escapeHtml(message)}</td>
            </tr>
          </table>
        </div>
      `,
    });
  } catch (error) {
    console.error("Contact mail error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
