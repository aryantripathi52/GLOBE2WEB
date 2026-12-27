import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry-schema";

// Lightweight in-memory sliding window rate limit (per server instance).
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS = 6;
const buckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS,
  );
  if (timestamps.length >= MAX_REQUESTS) {
    buckets.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  buckets.set(key, timestamps);
  return false;
}

// Neutralize spreadsheet formula injection (=, +, -, @, tab, CR)
function safeCell(value: string): string {
  const trimmed = value.trim();
  return /^[=+\-@\t\r]/.test(trimmed) ? `'${trimmed}` : trimmed;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "local";
  const clientKey = forwardedFor.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many inquiries submitted. Please try again in a minute.",
      },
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

  const referenceId = `G2W-${Date.now().toString(36).toUpperCase()}`;
  const receivedAt = new Date().toISOString();
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();

  let savedToSheet = false;

  if (webhookUrl) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    try {
      const sheetRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        redirect: "follow",
        signal: controller.signal,
        body: JSON.stringify({
          secret: webhookSecret || undefined,
          referenceId,
          receivedAt,
          name: safeCell(parsed.data.name),
          email: safeCell(parsed.data.email),
          service: safeCell(parsed.data.service),
          budget: safeCell(parsed.data.budget),
          scope: safeCell(parsed.data.scope),
          source: "glode2web.xyz",
        }),
      });

      const responseText = await sheetRes.text();
      let sheetJson: { ok?: boolean; error?: string } | null = null;
      try {
        sheetJson = JSON.parse(responseText) as { ok?: boolean; error?: string };
      } catch {
        // Apps Script HTML error page or non-JSON response
      }

      if (!sheetRes.ok || sheetJson?.ok === false) {
        console.error(
          "[inquiry] Google Sheets webhook error:",
          sheetRes.status,
          sheetJson?.error ?? responseText.slice(0, 200),
        );
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not save your brief right now. Please try again or email hello@glode2web.xyz.",
          },
          { status: 502 },
        );
      }

      savedToSheet = true;
    } catch (err) {
      console.error("[inquiry] Google Sheets request failed:", err);
      return NextResponse.json(
        {
          ok: false,
          message:
            "Connection timed out while submitting your brief. Please email hello@glode2web.xyz directly.",
        },
        { status: 502 },
      );
    } finally {
      clearTimeout(timeout);
    }
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      receivedAt,
      savedToSheet,
    },
    { status: 201 },
  );
}
