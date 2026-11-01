import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const emailSettingsSchema = z.object({
  apiKey: z.string().min(1),
  to: z.string().email(),
  from: z.string().email(),
});

function jsonResponse(body: { message: string }, status: number) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function readJsonBody(request: NextRequest): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) {
    throw new SyntaxError("Missing request body");
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  const maxBytes = 16_384;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      throw new RangeError("Request body exceeds limit");
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

function getClientAddress(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const address = forwardedFor?.split(",").at(-1)?.trim();
  return address || "unknown";
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",").at(0)?.trim();
  const protocol = forwardedProtocol ?? request.nextUrl.protocol.replace(/:$/, "");
  let expectedOrigin = "";
  if (host) {
    try {
      expectedOrigin = new URL(`${protocol}://${host}`).origin;
    } catch {
      expectedOrigin = "";
    }
  }
  if (!origin || origin !== expectedOrigin) {
    return jsonResponse({ message: "This request could not be verified. Reload the page and try again." }, 403);
  }

  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return jsonResponse({ message: "Please submit the contact form using the website." }, 415);
  }

  const rateLimit = checkRateLimit(getClientAddress(request));
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { message: "Too many messages were submitted. Please try again later." },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(rateLimit.retryAfter),
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    if (error instanceof RangeError) {
      return jsonResponse({ message: "Your message is too large. Please shorten it and try again." }, 413);
    }
    return jsonResponse({ message: "The submitted form could not be read. Please try again." }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse(
      { message: "Please check your name, email address, and message, then try again." },
      400,
    );
  }

  if (parsed.data.company.trim()) {
    return jsonResponse({ message: "Your message was sent. Thank you for getting in touch." }, 200);
  }

  const emailSettings = emailSettingsSchema.safeParse({
    apiKey: process.env.RESEND_API_KEY,
    to: process.env.IMARA_CONTACT_TO,
    from: process.env.IMARA_CONTACT_FROM,
  });

  if (!emailSettings.success) {
    console.error("Contact form email is not configured; verify the email environment variables.");
    return jsonResponse(
      { message: "The contact form is temporarily unavailable. Please use the email or phone number below." },
      503,
    );
  }

  try {
    const settings = emailSettings.data;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${settings.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: settings.from,
        to: [settings.to],
        reply_to: parsed.data.email,
        subject: "Imara Creatives website enquiry",
        text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}\n`,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Email provider rejected the contact message.", { status: response.status });
      return jsonResponse(
        { message: "Your message could not be sent. Please try again or use the email or phone number below." },
        502,
      );
    }

    return jsonResponse({ message: "Thank you. Your message was sent and we will reply soon." }, 200);
  } catch (error) {
    const code =
      error instanceof Error && "code" in error && typeof error.code === "string"
        ? error.code
        : error instanceof Error
          ? error.name
          : "UNKNOWN";
    console.error("Contact form email delivery failed.", { code });
    return jsonResponse(
      { message: "Your message could not be sent. Please try again or use the email or phone number below." },
      502,
    );
  }
}
