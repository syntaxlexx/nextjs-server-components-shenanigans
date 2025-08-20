"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FC, useEffect, useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";

interface Props {
  page?: number;
  total: number;
  limit?: number;
}

const Paginator: FC<Props> = ({ page = 1, total, limit = 10 }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [midPages, setMidPages] = useState<number[]>([]);

  page = isNaN(page) ? 1 : page;
  limit = isNaN(limit) ? 10 : limit;
  const totalPages = Math.ceil(total / limit);

  const hasNext = page < totalPages;
  const hasPrev = page > 1;

  const handlePageChange = (gotoPage: number) => {
    gotoPage = gotoPage < 1 ? 1 : gotoPage;
    let url = `?page=${gotoPage}`;

    // append other search params
    searchParams.forEach((value, key) => {
      if (key !== "page") {
        url += `&${key}=${value}`;
      }
    });
    router.push(url);
  };

  useEffect(() => {
    const mids = [];

    for (let i = 1; i <= totalPages; i++) {
      mids.push(i);
    }

    setMidPages(mids.slice(0, 2));
  }, [totalPages]);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            disabled={!hasPrev}
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(page - 1);
            }}
          />
        </PaginationItem>

        {midPages.map((mid) => (
          <PaginationItem key={mid}>
            <PaginationLink
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(mid);
              }}>
              {mid}
            </PaginationLink>
          </PaginationItem>
        ))}

        {totalPages > 2 && (
          <>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>

            <PaginationItem>
              <PaginationLink
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(totalPages);
                }}>
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem>
          <PaginationNext
            disabled={!hasNext}
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(page + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default Paginator;
