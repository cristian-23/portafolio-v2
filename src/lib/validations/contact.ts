import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "nameRequired")
    .max(100, "nameRequired"),
  email: z
    .string()
    .trim()
    .email("emailInvalid")
    .max(160, "emailInvalid"),
  message: z
    .string()
    .trim()
    .min(10, "messageMin")
    .max(2000, "messageMin"),
  // Honeypot field — must stay empty for legitimate users
  website: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
