import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  plan?: string;

  
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "Not provided";
    const plan = body.plan?.trim() || "General Inquiry";
    const message = body.message?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and project details are required." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || process.env.NEXT_PUBLIC_AGENCY_EMAIL;

    if (smtpUser && smtpPass && receiverEmail) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"VectraIt Website" <${smtpUser}>`,
        to: receiverEmail,
        replyTo: email,
        subject: `New VectraIt Inquiry: ${plan} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone/WhatsApp: ${phone}`,
          `Selected Plan: ${plan}`,
          "",
          "Project Details:",
          message,
        ].join("\n"),
        html: `
          <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
            <h2>New VectraIt Project Inquiry</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>WhatsApp / Phone:</strong> ${phone}</p>
            <p><strong>Selected Plan:</strong> ${plan}</p>
            <hr />
            <p><strong>Project Details:</strong></p>
            <p>${message.replace(/\n/g, "<br />")}</p>
          </div>
        `,
      });

      return NextResponse.json({
        ok: true,
        message: "Inquiry sent! We'll reply to your email shortly.",
      });
    }

    // Fallback when SMTP credentials are not yet configured in .env.local
    console.info("[VectraIt Contact Submission - SMTP not configured]", {
      name,
      email,
      phone,
      plan,
      message,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Inquiry received! (Configure SMTP_USER & SMTP_PASS in .env.local to deliver directly to your inbox.)",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to process inquiry. Please message us on WhatsApp." },
      { status: 500 }
    );
  }
}
