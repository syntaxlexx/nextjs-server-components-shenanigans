"use server";

import { saveMessage } from "@/data/contact-messages";
import { requireUser } from "@/data/user/require-user";
import { formSchema, FormSchema } from "@/validators/contact-messages";
import { revalidatePath } from "next/cache";

export async function saveContactAction(values: FormSchema): Promise<{
  status: "success" | "error";
  message: string;
}> {
  try {
    await requireUser();

    const result = formSchema.safeParse(values);

    if (!result.success) {
      return {
        status: "error",
        message: "Validation was not successful",
      };
    }

    await Promise.resolve(new Promise((resolve) => setTimeout(resolve, 3000)));

    await saveMessage(values);

    revalidatePath("/");

    return {
      status: "success",
      message: "Contact saved",
    };
  } catch (error) {
    console.error(error);

    return {
      status: "error",
      message: "Something went wrong",
    };
  }
}
