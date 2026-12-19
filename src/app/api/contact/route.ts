import { metric } from "@vercel/functions";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";
import { portfolioData } from "@/data/portfolio";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequests.get(ip);

  if (!entry || now > entry.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  const startedAt = performance.now();
  let outcome = "error";

  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      outcome = "rate_limited";
      metric("contact.submitted", 1, { outcome });
      return Response.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      outcome = "validation_error";
      metric("contact.submitted", 1, { outcome });
      return Response.json(
        {
          ok: false,
          error: "Invalid form payload",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, message, website } = parsed.data;

    // Silently drop automated bot submissions that fill the hidden honeypot
    if (website && website.trim().length > 0) {
      outcome = "honeypot";
      metric("contact.submitted", 1, { outcome });
      return Response.json({ ok: true, mode: "live" }, { status: 200 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const isPlaceholderKey = !apiKey || apiKey === "re_xxxxxxxxx";

    if (isPlaceholderKey) {
      if (process.env.NODE_ENV !== "production") {
        outcome = "demo";
        metric("contact.submitted", 1, { outcome });
        return Response.json({ ok: true, mode: "demo" }, { status: 200 });
      }

      outcome = "misconfigured";
      metric("contact.submitted", 1, { outcome });
      return Response.json(
        { ok: false, error: "Email service is not configured." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const toEmail =
      process.env.CONTACT_TO_EMAIL || portfolioData.profile.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Portfolio Contact <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] Nuevo mensaje de ${name}`,
      text: `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`,
    });

    if (error) {
      outcome = "provider_error";
      metric("contact.submitted", 1, { outcome });
      return Response.json(
        { ok: false, error: error.message || "Email provider failed." },
        { status: 502 }
      );
    }

    outcome = "success";
    metric("contact.submitted", 1, { outcome });
    return Response.json({ ok: true, mode: "live" }, { status: 200 });
  } catch {
    outcome = "error";
    metric("contact.submitted", 1, { outcome });
    return Response.json(
      { ok: false, error: "Unable to process contact request." },
      { status: 400 }
    );
  } finally {
    metric("contact.duration_ms", Math.round(performance.now() - startedAt), {
      outcome,
    });
  }
}
