import z from "zod";

export const registerSchema = z.object({
  email: z.email("invalid email"),
  name: z.string().min(2, "name to short").max(40, "name to long"),
  username: z.string().min(2, "name to short").max(40, "name to long"),
  password: z
    .string()
    .min(8, "pasword to short")
    .max(236, "great password, but its to long"),
  admin: z.boolean(),
});
