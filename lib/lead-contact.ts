import { z } from "zod"

/** French phone number, mobile or landline, with or without +33. */
const FR_PHONE = /^(?:(?:\+|00)33|0)[1-9]\d{8}$/

/** First name and phone: the contact asked at the end of the quick simulators (PER, borrower insurance). */
export const contactSchema = z.object({
  firstName: z.string().trim().min(2, "Prénom requis").max(60),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s.-]/g, ""))
    .pipe(z.string().regex(FR_PHONE, "Numéro de téléphone invalide")),
})

/** A whole number typed in a field ("200", " 64 ", "42 500"), checked against a range. */
export function wholeNumber(min: number, max: number, messages: { invalid: string; range: string }) {
  return z
    .union([z.string(), z.number()])
    .transform((value) => String(value).replace(/\s/g, ""))
    .pipe(z.string().regex(/^\d{1,7}$/, messages.invalid))
    .transform(Number)
    .pipe(z.number().min(min, messages.range).max(max, messages.range))
}
