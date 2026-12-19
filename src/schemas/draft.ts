import { ProfileSchema } from "./profile";
import { deepPartial } from "zod";

/** Profile edits saved as drafts: every field optional, nested ones too. */
export const ProfileDraftSchema = deepPartial(ProfileSchema);

export function parseDraft(input: unknown) {
  return ProfileDraftSchema.parse(input);
}
