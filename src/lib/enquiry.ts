/** Shared enquiry schema — used by the form (client) and the API route (server). */

export const serviceOptions = [
  "Web & Software Development",
  "AI Solutions & Automation",
  "Digital Marketing & Advertising",
  "Branding, Media & PR",
  "Not sure yet — need advice",
] as const;

/** Budget bands — adjust to your pricing. Shown in Naira with a USD option for international clients. */
export const budgetOptions = [
  "Under ₦500,000",
  "₦500,000 – ₦1,500,000",
  "₦1,500,000 – ₦5,000,000",
  "Above ₦5,000,000",
  "International project (USD)",
  "Not sure yet",
] as const;

export const contactMethods = ["Email", "Phone call", "WhatsApp"] as const;

export type Enquiry = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  contactMethod: string;
};

export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

export function validateEnquiry(d: Partial<Enquiry>): FieldErrors {
  const e: FieldErrors = {};
  const s = (v?: string) => (v ?? "").trim();

  if (s(d.fullName).length < 2) e.fullName = "Please enter your full name.";
  if (!EMAIL.test(s(d.email))) e.email = "Please enter a valid email address.";
  if (s(d.phone) && !PHONE.test(s(d.phone))) e.phone = "Please enter a valid phone number.";
  if (s(d.contactMethod) !== "Email" && !s(d.phone) && s(d.contactMethod))
    e.phone = "Add a phone number so we can reach you by your preferred method.";
  if (!serviceOptions.includes(s(d.service) as (typeof serviceOptions)[number])) e.service = "Please choose a service.";
  if (!budgetOptions.includes(s(d.budget) as (typeof budgetOptions)[number])) e.budget = "Please choose a budget range.";
  if (s(d.description).length < 20) e.description = "Tell us a little more — at least a sentence or two.";
  if (s(d.description).length > 4000) e.description = "Please keep this under 4,000 characters.";
  if (!contactMethods.includes(s(d.contactMethod) as (typeof contactMethods)[number]))
    e.contactMethod = "Please choose how you'd like us to contact you.";
  if (s(d.businessName).length > 120) e.businessName = "Please shorten the business name.";
  return e;
}
