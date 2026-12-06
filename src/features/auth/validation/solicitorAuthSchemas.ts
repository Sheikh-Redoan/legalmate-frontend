import { z } from 'zod';
import { clientLoginSchema } from './clientAuthSchemas';

const passwords = {
  password: z.string().min(1, 'Enter a password'),
  password_confirmation: z.string(),
};
const match = (values: { password: string; password_confirmation: string }) =>
  values.password === values.password_confirmation;
const mismatch = { path: ['password_confirmation'], message: 'Passwords must match' };

export const solicitorRegisterSchema = clientLoginSchema.extend({
  name: z.string().trim().min(1, 'Enter your full name'),
  phone: z.string().trim().regex(/^\+?[\d ()-]+$/, 'Enter a phone number')
    .refine((value) => /^\d{7,15}$/.test(value.replace(/\D/g, '')), 'Enter a valid phone number'),
  firm_name: z.string().trim().min(1, 'Enter your firm name'),
  sra_number: z.string().trim().min(1, 'Enter your SRA number'),
  ...passwords,
  termsAccepted: z.boolean().refine(Boolean, 'Please accept the terms to continue'),
}).refine(match, mismatch);

export const solicitorResetPasswordSchema = z.object(passwords).refine(match, mismatch);
export const solicitorOtpSchema = z.object({ email: z.email(), otp: z.string().regex(/^\d{6}$/) });
