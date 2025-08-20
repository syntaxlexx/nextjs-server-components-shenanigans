// "use cache";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { Suspense } from "react";
import TheImage from "./the-image";
import ContactForm from "./contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMessages } from "@/data/contact-messages";
import { Separator } from "@/components/ui/separator";

export default async function Page() {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">Contact</h3>
      <div className="grid md:grid-cols-2 gap-4 lg:gap-8">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Messages</h3>
            <Separator />
          </div>
          <div key="1">
            <Suspense fallback={"Loading messages..."}>
              <Messages />
            </Suspense>
          </div>
          <div key="2">
            <Suspense fallback={"Loading messages..."}>
              <Messages />
            </Suspense>
          </div>
          <div key="3">
            <Suspense fallback={"Loading messages..."}>
              <Messages />
            </Suspense>
          </div>
          <div key="4">
            <Suspense fallback={"Loading messages..."}>
              <Messages />
            </Suspense>
          </div>
          <div>
            <TheImage
              src="https://picsum.photos/id/238/200/300"
              className="w-[600px] h-[200px] object-cover rounded-xl"
              priority
            />
          </div>
        </div>

        {/* form */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Leave us a message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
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

const Messages = async () => {
  const messages = await getMessages();

  return (
    <ul className="space-y-2">
      {messages.map((message) => (
        <li
          key={message.id}
          className="flex flex-col gap-1 border-b border-muted pb-2">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold">{message.name}</h4>
            <p className="text-sm text-muted-foreground">{message.email}</p>
          </div>
          <p className="text-sm italic">{message.message}</p>
        </li>
      ))}
    </ul>
  );
};
