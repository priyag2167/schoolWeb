import { connectDB } from "../../../libs/db";
import { sendOTPEmail } from "../../../libs/mailer";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  const db = await connectDB();
  try {
    await db.query("INSERT INTO users (email) VALUES (?) ON DUPLICATE KEY UPDATE email=email", [email]);
    await db.query(
      `INSERT INTO otps (email, code, expires_at, used) 
       VALUES (?, ?, ?, false) 
       ON DUPLICATE KEY UPDATE code=VALUES(code), expires_at=VALUES(expires_at), used=false`,
      [email, code, expiresAt]
    );
  } finally {
    await db.end();
  }

  await sendOTPEmail(email, code);

  res.json({ message: "OTP sent successfully" });
}
