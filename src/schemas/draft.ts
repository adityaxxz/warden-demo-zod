import { z } from "zod";
import { ProfileSchema, AddressSchema } from "./profile";

/** Profile edits saved as drafts: every field optional, nested ones too. */
export const ProfileDraftSchema = z.object({
  displayName: ProfileSchema.shape.displayName.optional(),
  age: ProfileSchema.shape.age.optional(),
  address: AddressSchema.partial().optional(),
});

export function parseDraft(input: unknown) {
  return ProfileDraftSchema.parse(input);
}
