import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]*$/),
  email: z.string().trim().email().max(254).regex(/^[^\r\n]*$/),
  message: z.string().trim().min(10).max(2000),
  company: z.string().max(200).default(""),
});
