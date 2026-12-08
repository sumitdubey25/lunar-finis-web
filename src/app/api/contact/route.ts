import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  // Hidden field. Real people never fill it in, spam bots often do.
  if (data.website) return NextResponse.json({ ok: true });

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const phone = String(data.phone ?? "").trim();
  const topic = String(data.topic ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 1000) {
    return NextResponse.json(
      { ok: false, error: "Please write a message of 10 to 1000 characters." },
      { status: 400 }
    );
  }

  // TODO: send this to your team (email service, database or help desk).
  // For now it only prints in the terminal where `npm run dev` runs.
  console.log("New contact message:", { name, email, phone, topic, message });

  return NextResponse.json({ ok: true });
}