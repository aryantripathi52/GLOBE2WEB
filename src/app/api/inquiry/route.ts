import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry-schema";

// Lightweight in-memory sliding window rate limit (per server instance).
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS = 6;
const buckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    buckets.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  buckets.set(key, timestamps);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "local";
  const clientKey = forwardedFor.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { ok: false, message: "Too many inquiries submitted. Please try again in a minute." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // Persist to CRM / email provider here (e.g., Resend or Supabase) using env vars.
  return NextResponse.json(
    {
      ok: true,
      referenceId: `G2W-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
    },
    { status: 201 },
  );
}
