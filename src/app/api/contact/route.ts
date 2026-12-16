import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE_CONFIG } from "@/config/site";
import { contactInquirySchema } from "@/lib/contact-schema";
import { projectInquirySchema } from "@/lib/project-inquiry-schema";
import {
  buildBusinessInquiryEmail,
  buildCustomerConfirmationEmail,
  buildProjectInquiryConfirmationEmail,
  buildProjectInquiryEmail,
} from "@/lib/email-templates";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();

  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const current = rateLimitStore.get(ip);
  if (!current || current.resetAt <= now) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
}

async function verifyTurnstileIfConfigured(
  token: string,
  ip: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return true;
  }

  if (!token) {
    return false;
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secret);
    formData.append("response", token);
    if (ip !== "unknown") {
      formData.append("remoteip", ip);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      }
    );

    if (!res.ok) return false;
    const outcome = (await res.json()) as { success?: boolean };
    return Boolean(outcome.success);
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Too many inquiry attempts from this connection. Please wait a few minutes before trying again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const isFourStepInquiry =
    typeof body === "object" &&
    body !== null &&
    ("fullName" in body || "services" in body);

  if (isFourStepInquiry) {
    const parsed = projectInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted form fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.companyWebsiteHp.trim().length > 0) {
      return NextResponse.json(
        { error: "Unable to process this submission." },
        { status: 400 }
      );
    }

    const turnstileOk = await verifyTurnstileIfConfigured(
      data.turnstileToken,
      clientIp
    );
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Spam verification failed. Please retry and submit again." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();

    if (!resendApiKey || !fromEmail || !toEmail) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured on this server yet. Please configure RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL to enable submissions.",
        },
        { status: 503 }
      );
    }

    try {
      const resend = new Resend(resendApiKey);
      const businessEmail = buildProjectInquiryEmail(data);

      const delivery = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: data.workEmail,
        subject: businessEmail.subject,
        html: businessEmail.html,
        text: businessEmail.text,
      });

      if (delivery.error || !delivery.data?.id) {
        return NextResponse.json(
          {
            error:
              "We could not deliver your inquiry right now. Please try again later.",
          },
          { status: 502 }
        );
      }

      try {
        const confirmationEmail = buildProjectInquiryConfirmationEmail(
          data,
          SITE_CONFIG.agencyName
        );
        await resend.emails.send({
          from: fromEmail,
          to: [data.workEmail],
          replyTo: toEmail,
          subject: confirmationEmail.subject,
          html: confirmationEmail.html,
          text: confirmationEmail.text,
        });
      } catch {
        // Non-fatal if sender domain/sandbox restricts external recipient confirmation.
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            "I've received your project details. I'll review your inquiry and get back to you by email to discuss the next steps and confirm your discovery call.",
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          error:
            "An unexpected delivery error occurred. Your inquiry was not sent—please try again later.",
        },
        { status: 500 }
      );
    }
  }

  // Legacy single-step contactInquirySchema support
  const parsed = contactInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted form fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.companyWebsiteHp.trim().length > 0) {
    return NextResponse.json(
      { error: "Unable to process this submission." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();

  if (!resendApiKey || !fromEmail || !toEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured on this server yet. Please configure RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL to enable submissions.",
      },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);
    const businessEmail = buildBusinessInquiryEmail(data);

    const delivery = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: businessEmail.subject,
      html: businessEmail.html,
      text: businessEmail.text,
    });

    if (delivery.error || !delivery.data?.id) {
      return NextResponse.json(
        {
          error:
            "We could not deliver your inquiry right now. Please try again later.",
        },
        { status: 502 }
      );
    }

    try {
      const confirmationEmail = buildCustomerConfirmationEmail(
        data,
        SITE_CONFIG.agencyName
      );
      await resend.emails.send({
        from: fromEmail,
        to: [data.email],
        replyTo: toEmail,
        subject: confirmationEmail.subject,
        html: confirmationEmail.html,
        text: confirmationEmail.text,
      });
    } catch {
      // Non-fatal if sender domain/sandbox restricts external recipient confirmation.
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your inquiry has been received. We will review the details and get back to you.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "An unexpected delivery error occurred. Your inquiry was not sent—please try again later.",
      },
      { status: 500 }
    );
  }
}
