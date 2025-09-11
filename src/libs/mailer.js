import nodemailer from "nodemailer";

export async function sendOTPEmail(to, code) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Your One-Time Password (OTP)",
    html: `
      <div style="font-family: 'Inter', system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 20px; border-radius: 24px; border: 1px solid #e2e8f0;">
        <div style="text-align: center; padding-bottom: 20px;">
          <h1 style="font-size: 32px; font-weight: 800; letter-spacing: -0.02em; margin: 0; background: linear-gradient(90deg, #111827, #4f46e5 40%, #06b6d4 80%); -webkit-background-clip: text; background-clip: text; color: transparent;">
            Your OTP Code
          </h1>
        </div>
        <div style="background: #ffffff; padding: 32px; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);">
          <p style="font-size: 16px; color: #334155; margin: 0 0 24px;">
            Hello,
          </p>
          <p style="font-size: 16px; color: #334155; margin: 0 0 24px;">
            Please use the following One-Time Password (OTP) to complete your login. This code is valid for the next 10 minutes.
          </p>
          <div style="text-align: center; margin-bottom: 24px;">
            <span style="display: inline-block; font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #1e293b; background: #f1f5f9; padding: 16px 24px; border-radius: 12px; border: 1px dashed #cbd5e1;">
              ${code}
            </span>
          </div>
          <p style="font-size: 16px; color: #334155; margin: 0 0 24px;">
            If you did not request this code, please ignore this email or contact support if you believe this is an error.
          </p>
          <p style="font-size: 14px; color: #64748b; margin: 0;">
            Thanks,<br/>The SchoolWeb Team
          </p>
        </div>
        <div style="text-align: center; padding-top: 20px;">
          <p style="font-size: 12px; color: #94a3b8; margin: 0;">
            &copy; ${new Date().getFullYear()} SchoolWeb. All rights reserved.
          </p>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
}
