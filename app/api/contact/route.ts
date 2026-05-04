import { NextRequest, NextResponse } from "next/server";
import { CONTACT } from "@/lib/data";

export type ContactPayload = {
  name:     string;
  email:    string;
  phone?:   string;
  subject:  string;
  message:  string;
  checkIn?: string;
  checkOut?: string;
  guests?:  string;
};

type ValidationError = { field: string; message: string };

function validate(body: Partial<ContactPayload>): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!body.name?.trim())
    errors.push({ field: "name", message: "Full name is required." });

  if (!body.email?.trim())
    errors.push({ field: "email", message: "Email address is required." });
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
    errors.push({ field: "email", message: "Please enter a valid email address." });

  if (!body.subject?.trim())
    errors.push({ field: "subject", message: "Please select a subject." });

  if (!body.message?.trim())
    errors.push({ field: "message", message: "Message is required." });
  else if (body.message.trim().length < 10)
    errors.push({ field: "message", message: "Message must be at least 10 characters." });

  if (body.checkIn && body.checkOut) {
    const checkIn  = new Date(body.checkIn);
    const checkOut = new Date(body.checkOut);
    const today    = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkIn < today)
      errors.push({ field: "checkIn", message: "Check-in date cannot be in the past." });
    if (checkOut <= checkIn)
      errors.push({ field: "checkOut", message: "Check-out must be after check-in." });
  }

  return errors;
}

export async function POST(req: NextRequest) {
  let body: Partial<ContactPayload>;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const errors = validate(body);
  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // ─── EMAIL SENDING ──────────────────────────────────────────────────────
  // TODO: Integrate a transactional email provider.
  // Options:
  //   - Resend:    npm install resend  → https://resend.com/docs
  //   - SendGrid:  npm install @sendgrid/mail
  //   - Nodemailer with SMTP
  //
  // Example with Resend (uncomment and install package):
  //
  // import { Resend } from "resend";
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from:    "website@brackenhurst.com",
  //   to:      CONTACT.email,
  //   replyTo: body.email!,
  //   subject: `[Brackenhurst] ${body.subject} — ${body.name}`,
  //   html:    buildEmailHtml(body as ContactPayload),
  // });
  //
  // Required env var: RESEND_API_KEY (set in .env.local)

  // ─── DEVELOPMENT LOGGING ─────────────────────────────────────────────────
  if (process.env.NODE_ENV === "development") {
    console.log("[Contact Form Submission]", {
      to:      CONTACT.email,
      from:    body.email,
      subject: body.subject,
      name:    body.name,
      phone:   body.phone,
      message: body.message,
      dates:   body.checkIn ? `${body.checkIn} → ${body.checkOut}` : "N/A",
      guests:  body.guests ?? "N/A",
    });
  }

  return NextResponse.json(
    { success: true, message: "Your message has been received. We will be in touch within 24 hours." },
    { status: 200 }
  );
}

// Build a plain-text or HTML email body
function buildEmailHtml(data: ContactPayload): string {
  const dateBlock =
    data.checkIn && data.checkOut
      ? `<tr><td><strong>Check-in:</strong></td><td>${data.checkIn}</td></tr>
         <tr><td><strong>Check-out:</strong></td><td>${data.checkOut}</td></tr>
         <tr><td><strong>Guests:</strong></td><td>${data.guests ?? "—"}</td></tr>`
      : "";

  return `
    <h2>New enquiry from Brackenhurst website</h2>
    <table cellpadding="6" cellspacing="0">
      <tr><td><strong>Name:</strong></td><td>${data.name}</td></tr>
      <tr><td><strong>Email:</strong></td><td>${data.email}</td></tr>
      <tr><td><strong>Phone:</strong></td><td>${data.phone ?? "—"}</td></tr>
      <tr><td><strong>Subject:</strong></td><td>${data.subject}</td></tr>
      ${dateBlock}
    </table>
    <hr />
    <p><strong>Message:</strong></p>
    <p>${data.message.replace(/\n/g, "<br />")}</p>
  `;
}

export { buildEmailHtml };
