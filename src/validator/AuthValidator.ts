import { z } from "zod";

export const LoginSchema = z.object({
  login: z.string().email(),
  password: z.string().min(1)
});
