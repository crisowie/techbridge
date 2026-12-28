import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  organisation?: string;
  enquiryType: "general" | "partnership" | "sponsorship" | "volunteer";
  message: string;
}

const VALID_ENQUIRY_TYPES = new Set([
  "general",
  "partnership",
  "sponsorship",
  "volunteer",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const organisation =
      typeof body.organisation === "string" ? body.organisation.trim() : "";
    const enquiryType =
      typeof body.enquiryType === "string" &&
      VALID_ENQUIRY_TYPES.has(body.enquiryType)
        ? body.enquiryType
        : "general";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 15) {
      return NextResponse.json(
        { error: "Please provide a message of at least 15 characters." },
        { status: 400 }
      );
    }

    const n8nWebhookUrl = process.env.N8N_CONTACT_WEBHOOK_URL;
    if (!n8nWebhookUrl) {
      return NextResponse.json(
        {
          error:
            "Our messaging channel is currently being connected. Please check back shortly.",
        },
        { status: 503 }
      );
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.N8N_WEBHOOK_SECRET) {
      headers["x-techbridge-secret"] = process.env.N8N_WEBHOOK_SECRET;
    }

    const n8nResponse = await fetch(n8nWebhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name,
        email,
        organisation: organisation || null,
        enquiryType,
        message,
        submittedAt: new Date().toISOString(),
        source: "techbridge-website",
      }),
    });

    if (!n8nResponse.ok) {
      return NextResponse.json(
        {
          error:
            "We could not deliver your message right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
