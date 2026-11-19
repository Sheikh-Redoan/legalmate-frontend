import { z } from 'zod';

export const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid UK phone number'),
  practiceArea: z.string().min(1, 'Please select the relevant legal area'),
  preferredContactMethod: z.enum(['phone', 'email', 'video'] as const),
  summary: z.string().min(20, 'Please provide at least 20 characters explaining your enquiry'),
  urgency: z.enum(['routine', 'urgent', 'immediate'] as const),
  postcode: z.string().optional(),
  consentGiven: z.boolean().refine((val) => val === true, {
    message: 'You must agree to transmit this enquiry to the solicitor',
  }),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
