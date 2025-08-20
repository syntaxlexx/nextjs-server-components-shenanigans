"use client";

import { cn } from "@/lib/utils";
import { LoaderIcon, SearchIcon, XIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Button } from "./button";
import { Input } from "./input";

export const Search = ({
  action,
  placeholder = "Search...",
}: {
  action: string;
  placeholder?: string;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const ref = useRef<HTMLFormElement>(null);
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    startTransition(() => {
      e?.preventDefault();
      router.push(`${action}?search=${search}`);
    });
  };

  const handleClear = () => {
    startTransition(() => {
      setSearch("");
      router.push(action);
    });
  };

  return (
    <form onSubmit={handleSubmit} ref={ref} className="flex items-center gap-2">
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      <div className="relative flex-1">
        <Input
          name="search"
          placeholder={placeholder}
          className="w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
        <div className="absolute right-2 top-0 bottom-0 grid items-center">
          <button type="button" onClick={handleClear} disabled={isPending}>
            <XIcon
              className={cn(
                "size-4 opacity-50 hover:opacity-100 transition cursor-pointer",
                {
                  hidden: !search || search?.length < 1,
                }
              )}
            />
          </button>
        </div>
      </div>
      <Button type="submit" size="icon" disabled={isPending}>
        {isPending ? (
          <LoaderIcon className="size-4 animate-spin" />
        ) : (
          <SearchIcon className="size-4" />
        )}
      </Button>
    </form>
  );
};
