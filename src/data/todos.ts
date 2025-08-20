import "server-only";

import { FormSchema } from "@/validators/todos";
import { requireUser } from "./user/require-user";
import { faker } from "@faker-js/faker";

const todos = [
  {
    id: 1,
    title: "Todo 1",
    description: "Description 1",
    completed: false,
    user_id: 1,
  },
  {
    id: 2,
    title: "Todo 2",
    description: "Description 2",
    completed: false,
    user_id: 2,
  },
];

for (let i = 0; i < 100; i++) {
  todos.push({
    id: todos.length + 1,
    title: faker.lorem.sentence({ min: 1, max: 3 }),
    description: faker.lorem.paragraph({ min: 6, max: 10 }),
    completed: faker.datatype.boolean(),
    user_id: faker.number.int({ min: 1, max: 3 }),
  });
}

export async function getTodos(
  {
    page = 1,
    limit = 10,
    search = undefined,
  }: {
    page?: number;
    limit?: number;
    search?: string;
  } = {
    page: 1,
    limit: 10,
    search: undefined,
  }
) {
  const user = await requireUser();
  page = isNaN(page) || page < 1 ? 1 : page;
  limit = isNaN(limit) || limit < 1 ? 10 : limit;

  // simulate network request
  await Promise.resolve(new Promise((resolve) => setTimeout(resolve, 2000)));

  let filteredTodos = todos.filter((todo) => todo.user_id === user.id);

  if (search && search.length >= 1) {
    filteredTodos = filteredTodos.filter((todo) =>
      todo.title.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    );
  }

  const slicedTodos = filteredTodos.slice((page - 1) * limit, page * limit);

  return {
    todos: slicedTodos,
    total: filteredTodos.length,
  };
}

export async function saveTodo(values: FormSchema) {
  const user = await requireUser();

  await Promise.resolve(new Promise((resolve) => setTimeout(resolve, 2000)));

  todos.push({
    id: todos.length + 1,
    title: values.title,
    description: values.description,
    completed: values.completed ?? false,
    user_id: user.id,
  });

  return todos;
}
