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

    const reference = `INQ-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const webhookUrl = process.env.SUPPORT_INQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "taprent-landing-page",
          reference,
          name,
          contact,
          description,
          submitted_at: submittedAt,
        }),
      }).catch(() => {});
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail =
      process.env.SUPPORT_INQUIRY_TO_EMAIL?.trim() ||
      process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
      "support@usetaprent.com";
    const fromEmail =
      process.env.SUPPORT_INQUIRY_FROM_EMAIL?.trim() ||
      "TapRent Website <no-reply@usetaprent.com>";

    if (resendApiKey && toEmail) {
      const replyTo = contact.includes("@") ? contact : undefined;
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          ...(replyTo ? { reply_to: replyTo } : {}),
          subject: `[TapRent Inquiry ${reference}] New message from ${name}`,
          text: [
            `Reference: ${reference}`,
            `Submitted: ${submittedAt}`,
            `Name: ${name}`,
            `Contact: ${contact}`,
            "",
            "Message:",
            description,
          ].join("\n"),
        }),
      }).catch(() => {});
    }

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

