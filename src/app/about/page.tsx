"use cache";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import TheImage from "../contact/the-image";

export default async function Page() {
  return (
    <div>
      About
      <div>
        <TheImage
          src="https://picsum.photos/id/237/200/300"
          width={500}
          className="object-contain w-[600px] h-[200px] rounded-lg"
        />
      </div>
      <div>
        <Button asChild>
          <Link href="/contact">Contact</Link>
        </Button>
      </div>
    </div>
  );
}
