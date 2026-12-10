import { toNextJsHandler } from "better-auth/next-js";
import type { NextRequest } from "next/server";
import { getAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const handlers = toNextJsHandler(await getAuth());
  return handlers.GET(request);
}

export async function POST(request: NextRequest) {
  const handlers = toNextJsHandler(await getAuth());
  return handlers.POST(request);
}
