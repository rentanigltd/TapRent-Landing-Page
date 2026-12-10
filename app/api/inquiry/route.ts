import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      contact?: unknown;
      description?: unknown;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const contact = typeof body.contact === "string" ? body.contact.trim() : "";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";

    if (!name || !contact || !description) {
      return NextResponse.json(
        {
          error:
            "Name, email or phone number, and inquiry description are required.",
        },
        { status: 400 }
      );
    }

    if (description.length < 5) {
      return NextResponse.json(
        { error: "Please provide a brief description of your inquiry." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.SUPPORT_INQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "taprent-landing-page",
          name,
          contact,
          description,
          submitted_at: new Date().toISOString(),
        }),
      }).catch(() => {});
    }

    const reference = `INQ-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        success: true,
        reference,
        message: `Thank you, ${name}! Your inquiry (${reference}) has been received. Our team will contact you shortly.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}

