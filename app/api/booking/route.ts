import { NextRequest, NextResponse } from "next/server";
import { CONTACT } from "@/lib/data";

export type BookingPayload = {
  checkIn:  string;
  checkOut: string;
  guests:   number;
  name?:    string;
  email?:   string;
  phone?:   string;
  roomType?: string;
};

function validate(body: Partial<BookingPayload>) {
  const errors: { field: string; message: string }[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!body.checkIn)
    errors.push({ field: "checkIn", message: "Check-in date is required." });
  else if (new Date(body.checkIn) < today)
    errors.push({ field: "checkIn", message: "Check-in date cannot be in the past." });

  if (!body.checkOut)
    errors.push({ field: "checkOut", message: "Check-out date is required." });
  else if (body.checkIn && new Date(body.checkOut) <= new Date(body.checkIn))
    errors.push({ field: "checkOut", message: "Check-out must be after check-in." });

  if (!body.guests || body.guests < 1)
    errors.push({ field: "guests", message: "At least 1 guest is required." });

  return errors;
}

export async function POST(req: NextRequest) {
  let body: Partial<BookingPayload>;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const errors = validate(body);
  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // ─── BOOKING ENGINE INTEGRATION ─────────────────────────────────────────
  // Option A: Forward to a Property Management System (PMS) or booking engine
  //   e.g. Beds24, RoomBoss, Cloudbeds, or a custom system.
  //   Set BOOKING_ENGINE_URL and BOOKING_ENGINE_KEY in .env.local
  //
  // const res = await fetch(process.env.BOOKING_ENGINE_URL!, {
  //   method: "POST",
  //   headers: { Authorization: `Bearer ${process.env.BOOKING_ENGINE_KEY}`, "Content-Type": "application/json" },
  //   body: JSON.stringify(body),
  // });
  //
  // Option B: Convert availability check to a contact form lead — handled below.

  // ─── DEVELOPMENT LOGGING ─────────────────────────────────────────────────
  if (process.env.NODE_ENV === "development") {
    console.log("[Booking Enquiry]", body);
  }

  // Until a booking engine is integrated, redirect to the contact form
  return NextResponse.json(
    {
      success: true,
      redirectTo: `/contact?checkIn=${body.checkIn}&checkOut=${body.checkOut}&guests=${body.guests}&subject=Room+Booking+Enquiry`,
      message:
        "Availability request received. Redirecting to contact form to complete your booking enquiry.",
    },
    { status: 200 }
  );
}
