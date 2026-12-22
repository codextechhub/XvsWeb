import emailjs from "@emailjs/browser";

/**
 * Sends the contact form through EmailJS.
 * The IDs come from the .env file (see docs/emailjs-setup.md).
 * Each key in `fields` becomes a {{variable}} in the EmailJS template.
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_CONTACT = import.meta.env.VITE_EMAILJS_TEMPLATE_CONTACT;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const TEMPLATE_AUTOREPLY = import.meta.env.VITE_EMAILJS_TEMPLATE_AUTOREPLY;
const REPLY_URL = import.meta.env.VITE_BOOKING_REPLY_URL;

export function sendContactEmail(fields: Record<string, string>) {
  return emailjs.send(SERVICE_ID, TEMPLATE_CONTACT, fields, { publicKey: PUBLIC_KEY });
}

/** Letters only, so nobody can put a link or a message into the greeting. */
function safeFirstName(name: string): string {
  const first = name.trim().split(/\s+/).find((part) => !/^(mr|mrs|ms|miss|dr)\.?$/i.test(part)) ?? "";
  return /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? first : "there";
}

/**
 * Emails the visitor the booking link after a demo request, through the Apps
 * Script at VITE_BOOKING_REPLY_URL if set, else the EmailJS auto-reply template.
 * Never rejects: the team has the request even if this reply fails.
 */
export async function sendBookingReply(email: string, name: string): Promise<void> {
  const params = { email: email.trim(), first_name: safeFirstName(name) };
  try {
    if (REPLY_URL) {
      // Apps Script sends no CORS headers, so the response cannot be read.
      await fetch(REPLY_URL, { method: "POST", mode: "no-cors", keepalive: true, body: JSON.stringify(params) });
    } else if (TEMPLATE_AUTOREPLY) {
      await emailjs.send(SERVICE_ID, TEMPLATE_AUTOREPLY, params, { publicKey: PUBLIC_KEY });
    }
  } catch (error) {
    console.error("Booking reply failed", error);
  }
}
