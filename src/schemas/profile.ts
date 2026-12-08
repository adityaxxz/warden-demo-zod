import { z } from "zod";

export const AddressSchema = z.object({
  city: z.string(),
  zip: z.string().regex(/^\d{5}$/),
});

export const ProfileSchema = z.object({
  displayName: z.string().min(1),
  age: z.int().min(13),
  address: AddressSchema,
});

export type Profile = z.infer<typeof ProfileSchema>;
