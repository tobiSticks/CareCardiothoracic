import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.contact !== "string" ||
    typeof body.message !== "string" ||
    !body.name.trim() ||
    !body.contact.trim() ||
    !body.message.trim()
  ) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // TODO: wire this up to an email provider (e.g. Resend) so submissions
  // actually reach the hospital's inbox. For now, submissions are logged
  // server-side only.
  console.log("Contact form submission:", {
    name: body.name,
    contact: body.contact,
    message: body.message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
