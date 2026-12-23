import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  resolveClientIdentifier,
  checkRateLimit,
  checkDuplicateSubmission,
  recordSuccessfulSubmission,
} from "@/lib/rate-limiter";

// ============================================================================
// ZOD VALIDATION SCHEMA
// ============================================================================

const contactMessageSchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  email: z
    .string({ error: "Email is required" })
    .trim()
    .email("Please provide a valid email address")
    .max(150, "Email cannot exceed 150 characters"),
  subject: z
    .string({ error: "Subject is required" })
    .trim()
    .min(2, "Subject must be at least 2 characters")
    .max(150, "Subject cannot exceed 150 characters"),
  message: z
    .string({ error: "Message is required" })
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message cannot exceed 2000 characters"),
  // Honeypot field (must remain empty for legitimate users)
  website: z.string().optional().or(z.literal("")),
});

// ============================================================================
// ROUTE HANDLER: GET /api/contact (Reject public read / method not allowed)
// ============================================================================

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      error: "Method Not Allowed. Contact message submissions require HTTP POST.",
    },
    {
      status: 405,
      headers: {
        Allow: "POST",
      },
    }
  );
}

// ============================================================================
// ROUTE HANDLER: POST /api/contact
// ============================================================================

export async function POST(req: NextRequest) {
  try {
    // 1. Resolve client identifier with hardened proxy trust boundaries
    const { identifier } = resolveClientIdentifier(req);

    // 2. Distributed Rate Limiting (Abuse protection FIRST before expensive CPU work or DB operations)
    // - In production: strictly requires Upstash Redis; fails closed with HTTP 503 if missing or unreachable.
    // - In local development: safely falls back to local in-memory sliding window limiter.
    const rateLimitResult = await checkRateLimit(req, identifier);

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          success: false,
          error:
            rateLimitResult.error ||
            "Too many messages sent. Please wait a few minutes before trying again.",
        },
        {
          status: rateLimitResult.status,
          headers: rateLimitResult.headers,
        }
      );
    }

    // 3. Parse JSON request body safely
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON payload.",
        },
        { status: 400 }
      );
    }

    // 4. Anti-Spam: Honeypot check
    // If hidden 'website' field contains data, silently discard to confuse automated bots
    if (
      typeof rawBody === "object" &&
      rawBody !== null &&
      "website" in rawBody &&
      typeof (rawBody as { website: unknown }).website === "string" &&
      ((rawBody as { website: string }).website.trim().length > 0)
    ) {
      return NextResponse.json(
        {
          success: true,
          message: "Your message has been received successfully.",
        },
        { status: 200 }
      );
    }

    // 5. Anti-Spam: Duplicate submission check within 60 seconds
    if (
      typeof rawBody === "object" &&
      rawBody !== null &&
      "email" in rawBody &&
      "subject" in rawBody &&
      "message" in rawBody &&
      typeof (rawBody as { email: unknown }).email === "string" &&
      typeof (rawBody as { subject: unknown }).subject === "string" &&
      typeof (rawBody as { message: unknown }).message === "string"
    ) {
      const email = (rawBody as { email: string }).email.trim().toLowerCase();
      const subject = (rawBody as { subject: string }).subject.trim().toLowerCase();
      const message = (rawBody as { message: string }).message.trim().toLowerCase();
      const submissionKey = `${email}|${subject}|${message}`;

      if (checkDuplicateSubmission(submissionKey)) {
        return NextResponse.json(
          {
            success: false,
            error:
              "A duplicate message was already submitted recently. Please wait a moment before sending another.",
          },
          { status: 429 }
        );
      }
    }

    // 6. Validate payload with Zod schema
    const validationResult = contactMessageSchema.safeParse(rawBody);
    if (!validationResult.success) {
      const details = validationResult.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed. Please correct the highlighted errors.",
          details,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = validationResult.data;
    const submissionKey = `${email.toLowerCase()}|${subject.toLowerCase()}|${message.toLowerCase()}`;

    // 7. Persist to MySQL database via Prisma ORM
    const createdMessage = await prisma.contactMessage.create({
      data: {
        name,
        email: email.toLowerCase(),
        subject,
        message,
        status: "UNREAD",
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    // 8. Record successful submission for local memory rate limiting and duplicate prevention
    recordSuccessfulSubmission(identifier, submissionKey);

    // 9. Return success response (201 Created)
    return NextResponse.json(
      {
        success: true,
        message: "Your message has been received successfully.",
        id: createdMessage.id,
      },
      { status: 201 }
    );
  } catch (error) {
    // Safe error logging: log generic error without leaking sensitive credentials or PII
    console.error(
      "[Contact API] Unexpected error during contact message processing:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "An unexpected error occurred while processing your message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
