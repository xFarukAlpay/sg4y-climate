import { timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import { User } from "@/models/User";

function safeTokenMatch(submitted: string | null, expected: string | undefined) {
  if (!submitted || !expected || expected.length < 32) return false;

  const submittedBuffer = Buffer.from(submitted);
  const expectedBuffer = Buffer.from(expected);
  if (submittedBuffer.length !== expectedBuffer.length) return false;

  return timingSafeEqual(submittedBuffer, expectedBuffer);
}

export async function POST(request: Request) {
  const token = request.headers.get("x-setup-token");
  if (!safeTokenMatch(token, process.env.ADMIN_SETUP_TOKEN)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectMongo();
  const existing = await User.countDocuments();
  if (existing > 0) {
    return NextResponse.json({ error: "Admin user already exists" }, { status: 409 });
  }

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    return NextResponse.json({ error: "ADMIN_EMAIL and ADMIN_PASSWORD are required" }, { status: 400 });
  }

  await User.create({
    email,
    passwordHash: await bcrypt.hash(password, 12),
    role: "admin"
  });

  return NextResponse.json({ ok: true });
}
