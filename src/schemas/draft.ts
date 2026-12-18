import { ProfileSchema } from "./profile";

/** Profile edits saved as drafts: every field optional, nested ones too. */
import { deepPartial } from "zod";
export const ProfileDraftSchema = deepPartial(ProfileSchema);

export function parseDraft(input: unknown) {
  return ProfileDraftSchema.parse(input);
}
