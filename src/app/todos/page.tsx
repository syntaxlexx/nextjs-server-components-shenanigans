// "use cache";

import Paginator from "@/components/paginator";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "@/components/ui/search";
import { Separator } from "@/components/ui/separator";
import { getTodos } from "@/data/todos";
import { Check, CircleIcon, Loader2 } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import TodoForm from "./todo-form";

interface Props {
  searchParams: Promise<{ page?: string; limit?: string; search?: string }>;
}

export default async function Page({ searchParams }: Props) {
  const { page, limit, search } = await searchParams;

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">Contact</h3>
      <div className="grid md:grid-cols-2 gap-4 lg:gap-8">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Todos</h3>
            <Separator />
          </div>
          <div key="1">
            <Suspense
              fallback={
                <p>
                  <Loader2 className="animate-spin mr-1 inline" />
                  Loading todos
                </p>
              }>
              <TodoList
                page={isNaN(Number(page)) ? 1 : Number(page)}
                limit={isNaN(Number(limit)) ? 10 : Number(limit)}
                search={search}
              />
            </Suspense>
          </div>
        </div>

        {/* form */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add a Todo</CardTitle>
            </CardHeader>
            <CardContent>
              <TodoForm />
            </CardContent>
          </Card>
        </div>
      </div>
      <div>
        <Button asChild>
          <Link href="/about">About</Link>
        </Button>
      </div>
    </div>
  );
}

const TodoList = async ({
  page = 1,
  limit = 10,
  search,
}: {
  page?: number;
  limit?: number;
  search?: string;
}) => {
  const todosData = await getTodos({ page, limit, search });

  return (
    <div className="space-y-4">
      {/* search */}
      <Search action="/todos" />

      {/* list */}
      <ul className="space-y-2">
        {todosData.todos.map((todo) => (
          <li
            key={todo.id}
            className="flex gap-2 items-start border-b border-muted pb-2">
            <div className="mt-1.5">
              {todo.completed ? (
                <Check className="size-5 text-emerald-500" />
              ) : (
                <CircleIcon className="size-5 text-muted-foreground" />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="font-semibold">{todo.title}</h4>
              <p className="text-sm text-muted-foreground">
                {todo.description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* paginator */}
      <Paginator page={page} limit={limit} total={todosData.total} />
    </div>
  );
};
