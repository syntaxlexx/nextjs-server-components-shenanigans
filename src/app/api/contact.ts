import { NextResponse } from "next/server";

export async function GET() {
  console.log("Called again");
  return NextResponse.json({ message: "Hello" });
}
