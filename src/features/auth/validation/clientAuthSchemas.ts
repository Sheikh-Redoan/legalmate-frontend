import { z } from 'zod';

export const clientLoginSchema = z.object({
  phone: z
    .string()
    .min(10, 'Please enter a valid UK mobile number')
    .regex(/^(\+44|0)7\d{9}$/, 'Must be a valid UK mobile number starting with 07 or +447'),
});

export const clientRegisterSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Please enter a valid UK mobile number')
    .regex(/^(\+44|0)7\d{9}$/, 'Must be a valid UK mobile number starting with 07 or +447'),
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Terms and Privacy Policy',
  }),
});

export const clientVerifySmsSchema = z.object({
  otp: z.string().length(6, 'Please enter the 6-digit verification code'),
});

export type ClientLoginFormValues = z.infer<typeof clientLoginSchema>;
export type ClientRegisterFormValues = z.infer<typeof clientRegisterSchema>;
export type ClientVerifySmsFormValues = z.infer<typeof clientVerifySmsSchema>;
