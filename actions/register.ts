"use server";

import * as z from "zod";
import { registerSchema } from "@/schemas";

export const register = async (values: z.infer<typeof registerSchema>) => {
  const validatedFields = registerSchema.safeParse(registerSchema);

  if (!validatedFields) {
    return { error: "Invalid fields" };
  }

  return { success: "Email sent" };
};
