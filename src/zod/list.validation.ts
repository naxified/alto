import { z } from "@/lib/zod";

export const listSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email, like name@example.com")),
});

export type ListInput = z.infer<typeof listSchema>;
