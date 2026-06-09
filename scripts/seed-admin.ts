import bcrypt from "bcryptjs";
import { loadEnvConfig } from "@next/env";
import { connectMongo } from "../lib/mongodb";
import { User } from "../models/User";

loadEnvConfig(process.cwd());

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required.");

  await connectMongo();
  await User.findOneAndUpdate(
    { email },
    {
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "admin"
    },
    { upsert: true }
  );
  console.log(`Admin user is ready: ${email}`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
