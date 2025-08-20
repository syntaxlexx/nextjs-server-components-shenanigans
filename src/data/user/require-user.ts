import "server-only";

import { cache } from "react";

export const requireUser = cache(async () => {
  const user = {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
  };

  if (!user) {
    throw new Error("User is not authenticated!");
  }

  return user;
});
