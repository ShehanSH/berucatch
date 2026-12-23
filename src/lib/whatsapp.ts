import { siteConfig } from "@/data/site";

export function whatsappUrl(message?: string) {
  const number = siteConfig.whatsapp.replace(/[^\d]/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

export function packageInterestMessage(packageName: string, date?: string, guests?: number) {
  const dateBit = date ? ` on ${date}` : "";
  const guestBit = guests ? ` for ${guests} guests` : "";
  return `Hello, I am interested in the ${packageName} in Beruwala${dateBit}${guestBit}.`;
}

export function bookingSubmittedMessage(reference: string) {
  return `Hello, I submitted a booking request for the Beruwala Fisherman Experience. My booking reference is ${reference}.`;
}

export function generalEnquiryMessage() {
  return "Hello, I would like to know more about the Beruwala Fisherman Experience.";
}
