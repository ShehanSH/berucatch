import { NextResponse } from "next/server";
import { generateBookingReference, type BookingPayload } from "@/lib/booking";

/**
 * Isolated booking endpoint.
 * Swap this implementation later for email (Resend), Supabase, or a CRM.
 * Does not confirm availability or take payment.
 */
export async function POST(request: Request) {
  let body: Partial<BookingPayload>;
  try {
    body = (await request.json()) as Partial<BookingPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.fullName || !body.email || !body.whatsapp || !body.preferredDate || !body.packageName) {
    return NextResponse.json({ error: "Missing required booking fields." }, { status: 400 });
  }

  const reference = generateBookingReference();

  console.info("[booking-request]", {
    reference,
    status: "PENDING",
    packageName: body.packageName,
    preferredDate: body.preferredDate,
    guests: body.guests,
    email: body.email,
    hearAboutUs: body.hearAboutUs,
  });

  return NextResponse.json({ reference, status: "PENDING" });
}
