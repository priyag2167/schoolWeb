import { connectDB } from "../../../libs/db";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { email, code } = req.body;

  const db = await connectDB();
  let rows;
  try {
    [rows] = await db.query(
      "SELECT * FROM otps WHERE email=? AND code=? ORDER BY created_at DESC LIMIT 1",
      [email, code]
    );
  } finally {
    await db.end();
  }
   // If no rows are found, return an error
  if (rows.length === 0) return res.status(400).json({ message: "Invalid OTP" });
  const otp = rows[0];
  // If the OTP has expired, return an error
  if (new Date() > new Date(otp.expires_at)) {
    return res.status(400).json({ message: "OTP expired" });
  }
  // If the OTP has already been used, return an error
  if (otp.used) {
    return res.status(400).json({ message: "OTP already used" });
  }

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "2h" });

  res.setHeader("Set-Cookie", `token=${token}; Path=/; HttpOnly; Max-Age=3600; SameSite=Strict;`);
  res.json({ message: "Login successful" });
}
