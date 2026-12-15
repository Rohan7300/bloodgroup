import { z } from "zod";

export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export const donorSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  bloodGroup: z.enum(bloodGroups),
  mobileNumber: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  alternateNumber: z.string().trim().optional().refine((value) => !value || /^[6-9]\d{9}$/.test(value), "Enter a valid alternate number"),
  email: z.string().trim().email("Enter a valid email address"),
  address: z.string().trim().min(8, "Enter a complete address"),
  city: z.string().trim().min(2, "Enter a city"),
  state: z.string().trim().min(2, "Select a state"),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  dateOfBirth: z.string().min(1, "Enter your date of birth"),
  consent: z.literal(true, { message: "Consent is required" }),
  declarationAccepted: z.literal(true, { message: "Voluntary donor declaration must be accepted" }),
});

export type DonorInput = z.infer<typeof donorSchema>;
