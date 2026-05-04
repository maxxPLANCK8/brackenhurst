import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  let body: { email?: string };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  // ─── NEWSLETTER PROVIDER INTEGRATION ────────────────────────────────────
  // Option A: Mailchimp
  //   npm install @mailchimp/mailchimp_marketing
  //   Set MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID in .env.local
  //
  // import mailchimp from "@mailchimp/mailchimp_marketing";
  // mailchimp.setConfig({ apiKey: process.env.MAILCHIMP_API_KEY, server: "us1" });
  // await mailchimp.lists.addListMember(process.env.MAILCHIMP_LIST_ID!, {
  //   email_address: email,
  //   status: "subscribed",
  // });
  //
  // Option B: ConvertKit / MailerLite / Brevo — similar REST API pattern.
  //
  // Required env vars: MAILCHIMP_API_KEY, MAILCHIMP_LIST_ID

  if (process.env.NODE_ENV === "development") {
    console.log("[Newsletter Subscription]", { email });
  }

  return NextResponse.json(
    { success: true, message: "You have been subscribed to Brackenhurst updates." },
    { status: 200 }
  );
}
