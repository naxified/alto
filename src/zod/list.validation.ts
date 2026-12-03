import { z } from "@/lib/zod";

export const listSchema = z.object({
  email: z.email("Please enter a valid email, like name@example.com").trim().toLowerCase(),
});

export type ListInput = z.infer<typeof listSchema>;
