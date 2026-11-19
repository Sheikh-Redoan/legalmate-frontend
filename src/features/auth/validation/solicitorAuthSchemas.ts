import { z } from 'zod';

export const solicitorRegisterSchema = z
  .object({
    firstName: z.string().min(2, 'Please enter your first name'),
    lastName: z.string().min(2, 'Please enter your last name'),
    email: z.string().email('Please enter your professional work email address'),
    firmName: z.string().min(2, 'Please enter the registered law firm name'),
    sraNumber: z
      .string()
      .min(5, 'SRA roll numbers are at least 5 digits')
      .max(8, 'SRA roll numbers are at most 8 digits')
      .regex(/^\d+$/, 'SRA number must contain numbers only'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Must contain at least one lowercase letter')
      .regex(/\d/, 'Must contain at least one number')
      .regex(/[^A-Za-z0-9]/, 'Must contain at least one special character'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: 'You must accept the listing terms and regulatory conditions',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const solicitorLoginSchema = z.object({
  email: z.string().email('Please enter your registered email address'),
  password: z.string().min(1, 'Please enter your password'),
  rememberMe: z.boolean().optional(),
});

export const solicitorOtpSchema = z.object({
  otp: z.string().length(6, 'Please enter the 6-digit email verification code'),
});

export const solicitorForgotPasswordSchema = z.object({
  email: z.string().email('Please enter your registered work email address'),
});

export const solicitorResetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Must contain at least one lowercase letter')
      .regex(/\d/, 'Must contain at least one number')
      .regex(/[^A-Za-z0-9]/, 'Must contain at least one special character'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type SolicitorRegisterFormValues = z.infer<typeof solicitorRegisterSchema>;
export type SolicitorLoginFormValues = z.infer<typeof solicitorLoginSchema>;
export type SolicitorOtpFormValues = z.infer<typeof solicitorOtpSchema>;
export type SolicitorForgotPasswordFormValues = z.infer<typeof solicitorForgotPasswordSchema>;
export type SolicitorResetPasswordFormValues = z.infer<typeof solicitorResetPasswordSchema>;
