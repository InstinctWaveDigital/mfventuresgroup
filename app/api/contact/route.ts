import { NextResponse } from "next/server";

// This route deliberately does not couple the form to a specific
// email/CRM provider. Wire up a real destination (e.g. Resend, SendGrid,
// a CRM webhook) via environment variables once the client confirms a
// working inbox — see CONTENT_REVIEW.md ("Email address(es)").
//
// Example future wiring:
//   const provider = process.env.CONTACT_FORM_PROVIDER;
//   const destination = process.env.CONTACT_FORM_DESTINATION_EMAIL;

type ContactPayload = {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { fullName, email, message } = body;

  if (!fullName || fullName.trim().length < 2) {
    return NextResponse.json({ error: "Full name is required." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }
  if (!message || message.trim().length < 10) {
    return NextResponse.json(
      { error: "Please provide a short project description." },
      { status: 400 }
    );
  }

  // TODO: forward `body` to the configured email/CRM provider once one is
  // confirmed by the client. Intentionally not sent anywhere yet.
  console.log("Contact form submission received:", {
    ...body,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
