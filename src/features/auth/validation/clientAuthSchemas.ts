import { z } from 'zod';

export const clientLoginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
});
export const clientRegisterSchema = clientLoginSchema
  .extend({
    name: z.string().trim().min(2, 'Enter your full name'),
    phone: z
      .string()
      .trim()
      .refine(
        (value) => /^(?:\+44|0)7\d{9}$/.test(value.replace(/\s/g, '')),
        'Enter a UK mobile number starting with 07 or +447'
      ),
    password_confirmation: z.string(),
    termsAccepted: z.boolean().refine(Boolean, 'Agree to the Terms and Privacy Policy to continue'),
  })
  .refine((value) => value.password === value.password_confirmation, {
    path: ['password_confirmation'],
    message: 'Passwords must match',
  });
export type ClientRegisterFormValues = z.infer<typeof clientRegisterSchema>;
