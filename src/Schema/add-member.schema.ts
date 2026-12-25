import { z } from "zod";
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
/** Fields collected by the add/edit team member form. */
export const AddMemberSchema = z.object({
  name: z.string({ error: "Name is required" }).trim().min(1, "Name is required").max(100),
  email: z.string({ error: "Email is required" }).trim().email("Please enter a valid email address"),
  phone_number: z.string().trim().optional().or(z.literal("")),
  designation: z.string().trim().optional().or(z.literal("")),
  dept: z.string().trim().optional().or(z.literal("")),
  is_active: z.boolean(),
  photo: z
    .file()
    .max(MAX_FILE_SIZE, { error: "Photo must be under 2MB" })
    .mime(ACCEPTED_IMAGE_TYPES, { error: "Only JPG, PNG, or WebP images are allowed" })
    .optional(),
});

// export type AddMemberInput = z.infer<typeof AddMemberSchema>;

// /** Convert validated form values to the multipart payload expected by the API. */
// export function toAddMemberFormData(values: AddMemberInput, photo?: File | null) {
//   const payload = new FormData();
//   payload.append("name", values.name);
//   payload.append("email", values.email);
//   if (values.phone_number) payload.append("phone_number", values.phone_number);
//   if (values.designation) payload.append("designation", values.designation);
//   if (values.dept) payload.append("dept", values.dept);
//   payload.append("is_active", String(values.is_active));
//   if (photo) payload.append("photo", photo);
//   return payload;
// }
