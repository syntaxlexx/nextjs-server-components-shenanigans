import "server-only";

import { FormSchema } from "@/validators/contact-messages";
import { requireUser } from "./user/require-user";

const messages = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    message: "Hello",
  },
  {
    id: 2,
    name: "Jane Doe",
    email: "jane.doe@example.com",
    message: "World",
  },
];

export async function getMessages() {
  await requireUser();
  return messages;
}

export async function saveMessage(values: FormSchema) {
  await requireUser();

  messages.push({
    id: messages.length + 1,
    name: values.name,
    email: values.email,
    message: values.message,
  });

  return messages;
}
