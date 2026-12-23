export type BookingStatus =
  | "PENDING"
  | "AVAILABILITY_CONFIRMED"
  | "ADVANCE_PAYMENT_REQUESTED"
  | "PAYMENT_RECEIVED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export type BookingPayload = {
  packageId: string;
  packageName: string;
  preferredDate: string;
  guests: number;
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  hotel: string;
  pickupLocation: string;
  dietary: string;
  dietaryNotes: string;
  specialRequests: string;
  hearAboutUs: string;
  message: string;
};

export function generateBookingReference(date = new Date()) {
  const year = date.getFullYear();
  const seq = (date.getTime() % 10000).toString().padStart(4, "0");
  return `BRW-${year}-${seq}`;
}

export async function submitBooking(payload: BookingPayload) {
  const response = await fetch("/api/booking", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(error?.error ?? "Could not send your booking request.");
  }

  return (await response.json()) as { reference: string; status: BookingStatus };
}
