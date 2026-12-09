import { z } from "zod";

export const emailSchema = z.object({
  email: z.email("Please enter a valid email"),
});

export const codeSchema = z.object({
  resetCode: z.string().regex(/^\d{6}$/, "The code must be 6 digits"),
});

export const newPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
        "At least 8 characters with uppercase, lowercase and numbers"
      ),
    rePassword: z.string(),
  })
  .refine((d) => d.newPassword === d.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type EmailType = z.infer<typeof emailSchema>;
export type CodeType = z.infer<typeof codeSchema>;
export type NewPasswordType = z.infer<typeof newPasswordSchema>;