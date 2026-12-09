import { z } from "zod";

export const checkoutSchema = z.object({
  city: z.string().min(2, "Please enter your city"),
  details: z.string().min(5, "Please enter your full address"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number"),
  paymentMethod: z.enum(["cash", "online"]),
});

export type CheckoutSchemaType = z.infer<typeof checkoutSchema>;