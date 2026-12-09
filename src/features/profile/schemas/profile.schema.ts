import { z } from "zod";

const egyptPhone = /^01[0125][0-9]{8}$/;

export const addressSchema = z.object({
  name: z.string().min(2, "Please enter a name, e.g. Home"),
  city: z.string().min(2, "Please enter your city"),
  details: z.string().min(5, "Please enter your full address"),
  phone: z.string().regex(egyptPhone, "Please enter a valid Egyptian phone number"),
});

export const profileSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.union([z.email("Please enter a valid email"), z.literal("")]),
  phone: z.union([z.string().regex(egyptPhone, "Please enter a valid Egyptian phone number"), z.literal("")]),
});

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Please enter your current password"),
    password: z
      .string()
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, "At least 8 characters with uppercase, lowercase and numbers"),
    rePassword: z.string(),
  })
  .refine((d) => d.password === d.rePassword, { message: "Passwords do not match", path: ["rePassword"] });

export type AddressType = z.infer<typeof addressSchema>;
export type ProfileType = z.infer<typeof profileSchema>;
export type PasswordType = z.infer<typeof passwordSchema>;