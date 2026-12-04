import { z } from "zod";

export const services = [
  "General maintenance",
  "Oil change",
  "Tires",
  "Brakes",
  "Diagnostics",
  "Engine repair",
  "Transmission",
  "Alignment",
  "Suspension & steering",
  "Electrical",
  "Exhaust & muffler",
  "Other",
] as const;

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().default("");

export const intakeSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30)
    .regex(/^[0-9+().\-\s]+$/)
    .refine((value) => (value.match(/\d/g)?.length ?? 0) >= 7),
  vehicleYear: optionalText(4).refine((value) => !value || /^\d{4}$/.test(value)),
  vehicle: optionalText(100),
  licensePlate: optionalText(20),
  mileage: optionalText(20),
  serviceDate: optionalText(10).refine(
    (value) => {
      if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return !value;
      const date = new Date(`${value}T00:00:00.000Z`);
      return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
    },
    "Enter a valid service date.",
  ),
  preferredTime: z.enum(["Morning", "Afternoon", "Flexible"]).default("Flexible"),
  selectedServices: z.array(z.enum(services)).min(1).max(services.length),
  notes: optionalText(2000),
  replacedParts: z.enum(["Yes", "No", ""]).default(""),
  writtenEstimate: z.enum(["Yes", "No", ""]).default(""),
  additionalRepairs: z.enum(["Yes", "No", ""]).default(""),
  smsConsent: z.boolean().default(false),
});

export type IntakeRequest = z.infer<typeof intakeSchema>;
