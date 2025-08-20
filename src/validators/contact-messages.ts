import { z } from "zod";

export const formSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.email(),
  message: z.string().min(2).max(50),
});

export type FormSchema = z.infer<typeof formSchema>;
