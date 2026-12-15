import { z } from "zod";

export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export const donorSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100, "Name is too long"),
  bloodGroup: z.enum(bloodGroups),
  mobileNumber: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  alternateNumber: z.string().trim().optional().refine((value) => !value || /^[6-9]\d{9}$/.test(value), "Enter a valid alternate number"),
  email: z.string().trim().max(120, "Email is too long").email("Enter a valid email address"),
  address: z.string().trim().min(8, "Enter a complete address").max(300, "Address is too long"),
  city: z.string().trim().min(2, "Enter a city").max(60, "City is too long"),
  state: z.string().trim().min(2, "Select a state").max(60),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  dateOfBirth: z.string().min(1, "Enter your date of birth").refine((value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return false;
    const eighteenYearsAgo = new Date();
    eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);
    return date <= eighteenYearsAgo && date.getFullYear() >= 1900;
  }, "Enter a valid date of birth (donors must be 18 or older)"),
  consent: z.literal(true, { message: "Consent is required" }),
  declarationAccepted: z.literal(true, { message: "Voluntary donor declaration must be accepted" }),
  notificationPreferences: z.object({
    inApp: z.boolean().default(false),
    emergencyAlerts: z.boolean().default(false),
    campaignAlerts: z.boolean().default(false),
    announcements: z.boolean().default(false),
    email: z.boolean().default(false),
    sms: z.boolean().default(false),
  }).optional().default({ inApp: false, emergencyAlerts: false, campaignAlerts: false, announcements: false, email: false, sms: false }),
});

export const organizationApplicationSchema = z.object({
  organizationType: z.enum(["HOSPITAL", "NGO"]),
  name: z.string().trim().min(2).max(140),
  registrationNumber: z.string().trim().min(3).max(80),
  contactPerson: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(120),
  mobileNumber: z.string().trim().regex(/^[6-9]\d{9}$/),
  state: z.literal("Uttarakhand"),
  district: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(60),
  address: z.string().trim().min(8).max(300),
  website: z.union([z.literal(""), z.string().trim().url().max(200)]).optional(),
  password: z.string().min(10).max(200),
});

export const hospitalBloodRequestSchema = z.object({
  bloodGroup: z.enum(bloodGroups),
  unitsRequired: z.coerce.number().int().min(1).max(50),
  reason: z.string().trim().min(5).max(300),
  urgency: z.enum(["NORMAL", "URGENT", "EMERGENCY"]),
  requiredDate: z.string().date(),
  location: z.string().trim().min(2).max(100),
  address: z.string().trim().min(8).max(300),
  publicContactNumber: z.string().trim().regex(/^[6-9]\d{9}$/),
  patientNamePrivate: z.string().trim().max(100).optional(),
});

export const publicBloodNeedSchema = z.object({
  requesterName: z.string().trim().min(2).max(100),
  requesterMobile: z.string().trim().regex(/^[6-9]\d{9}$/),
  hospitalName: z.string().trim().min(2).max(140),
  location: z.string().trim().min(2).max(100),
  district: z.string().trim().min(2).max(60),
  addressPrivate: z.string().trim().min(8).max(300),
  patientNamePrivate: z.string().trim().max(100).optional(),
  bloodGroup: z.enum(bloodGroups),
  unitsRequired: z.coerce.number().int().min(1).max(50),
  reasonPrivate: z.string().trim().min(5).max(300),
  urgency: z.enum(["NORMAL", "URGENT", "EMERGENCY"]),
  requiredDate: z.string().date().refine((value) => value >= new Date().toISOString().slice(0, 10), "Required date cannot be in the past"),
  contactShareConsent: z.literal(true, { message: "Consent to share the coordinator contact is required" }),
  privacyConsent: z.literal(true, { message: "Consent to use request information is required" }),
});

export const ngoVolunteerSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  mobileNumber: z.string().trim().regex(/^[6-9]\d{9}$/),
  email: z.union([z.literal(""), z.string().trim().email().max(120)]).optional(),
  bloodGroup: z.union([z.literal(""), z.enum(bloodGroups)]).optional(),
  consent: z.literal(true, { message: "Volunteer consent is required" }),
});

export const ngoCampaignSchema = z.object({
  campaignType: z.enum(["BLOOD_DONATION_CAMP", "REGISTRATION_DRIVE", "AWARENESS", "COLLEGE", "NGO", "CORPORATE"]),
  title: z.string().trim().min(3).max(140),
  description: z.string().trim().min(10).max(1000),
  location: z.string().trim().min(2).max(100),
  address: z.string().trim().min(8).max(300),
  startDate: z.string().date(),
  endDate: z.string().date(),
  targetDonorCount: z.coerce.number().int().min(0).max(10000),
  contactPerson: z.string().trim().min(2).max(100),
  contactNumber: z.string().trim().regex(/^[6-9]\d{9}$/),
}).refine((value) => value.endDate >= value.startDate, { path: ["endDate"], message: "End date must be on or after start date" });

export const campaignInterestSchema = z.object({
  campaignId: z.string().regex(/^[a-f\d]{24}$/i),
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(120),
  mobileNumber: z.string().trim().regex(/^[6-9]\d{9}$/),
  consent: z.literal(true, { message: "Consent is required to share your contact details with the organizer" }),
});

export const notificationSchema = z.object({
  title: z.string().trim().min(3).max(140),
  category: z.enum(["BLOOD_DONATION_CAMP", "AWARENESS", "PLATFORM_ANNOUNCEMENT", "IMPORTANT_UPDATE", "PARTNER_UPDATE"]),
  description: z.string().trim().min(10).max(1500),
  targetType: z.enum(["PUBLIC", "DISTRICT", "BLOOD_GROUP"]),
  channels: z.array(z.enum(["IN_APP", "EMAIL", "SMS"])).min(1).max(3).default(["IN_APP"]),
  district: z.string().trim().max(60).optional().default(""),
  bloodGroup: z.enum(bloodGroups).optional(),
  expiresAt: z.union([z.literal(""), z.string().date()]).optional(),
}).refine((value) => value.targetType !== "DISTRICT" || Boolean(value.district), { path: ["district"], message: "District is required for district targeting" })
  .refine((value) => value.targetType !== "BLOOD_GROUP" || Boolean(value.bloodGroup), { path: ["bloodGroup"], message: "Blood group is required for blood-group targeting" });

export type DonorInput = z.infer<typeof donorSchema>;
