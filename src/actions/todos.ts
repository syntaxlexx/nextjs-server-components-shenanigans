"use server";

import { saveTodo } from "@/data/todos";
import { requireUser } from "@/data/user/require-user";
import { formSchema, FormSchema } from "@/validators/todos";
import { revalidatePath } from "next/cache";

export async function saveTodoAction(values: FormSchema): Promise<{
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

    await saveTodo(values);

    revalidatePath("/");

    return {
      status: "success",
      message: "Todo saved",
    };
  } catch (error) {
    console.error(error);

    return {
      status: "error",
      message: "Something went wrong",
    };
  }
}
