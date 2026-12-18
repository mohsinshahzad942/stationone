import { z } from "zod";

const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const str = (max: number) => z.string().transform(clean).pipe(z.string().max(max));

export const enquirySchema = z.object({
  name: str(80).pipe(z.string().min(2, "Please enter your name.")),
  phone: str(30).pipe(z.string().regex(/^\+?[0-9\s()-]{7,20}$/, "Please enter a valid phone number.")),
  email: str(120).pipe(z.union([z.literal(""), z.string().email("Please enter a valid email address.")])).optional().default(""),
  make: str(60).pipe(z.string().min(1, "Please choose your vehicle make.")),
  model: str(80).optional().default(""),
  year: str(4).pipe(z.union([z.literal(""), z.string().regex(/^(19[5-9]\d|20[0-4]\d)$/, "Please enter a valid year.")])).optional().default(""),
  service: str(80).pipe(z.string().min(1, "Please choose a service.")),
  contactMethod: z.enum(["WhatsApp", "Call", "Email"]).default("WhatsApp"),
  pickup: z.enum(["yes", "no"]).default("no"),
  preferredDate: str(20).optional().default(""),
  message: str(1500).optional().default(""),
  source: str(200).optional().default(""),
  // anti-spam
  company: z.string().max(0, "Spam detected.").optional().default(""),
  startedAt: z.coerce.number().optional(),
  turnstileToken: z.string().max(4096).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export function enquiryText(e: Enquiry) {
  return [
    `New appointment enquiry from the website`,
    ``,
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    `Email: ${e.email || "-"}`,
    `Preferred contact: ${e.contactMethod}`,
    ``,
    `Vehicle: ${[e.make, e.model, e.year].filter(Boolean).join(" ") || "-"}`,
    `Service: ${e.service}`,
    `Pickup & drop-off: ${e.pickup === "yes" ? "Requested" : "No"}`,
    `Preferred date: ${e.preferredDate || "-"}`,
    ``,
    `Message:`,
    e.message || "-",
    ``,
    `Page: ${e.source || "-"}`,
  ].join("\n");
}
