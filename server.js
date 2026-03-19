import express from "express"
import cors from "cors"
import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

app.post("/api/send-email", async (req, res) => {
  const { name, phone, email, message } = req.body

  try {
    // Main mail to SPD Solutions
    await transporter.sendMail({
      from: `"SPD Solutions Website" <spdsolutions@gmail.com>`,
      to: "spdsolutions@gmail.com",
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; padding: 32px; border-radius: 12px; border: 1px solid #dc2626;">
          <h2 style="color: #ef4444; margin-bottom: 24px; font-size: 24px;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f1f1f; color: #9ca3af; width: 120px; font-weight: bold;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f1f1f; color: #ffffff;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f1f1f; color: #9ca3af; font-weight: bold;">Phone</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f1f1f; color: #ffffff;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f1f1f; color: #9ca3af; font-weight: bold;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f1f1f; color: #ef4444;">
                <a href="mailto:${email}" style="color: #ef4444;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 12px 0; color: #9ca3af; font-weight: bold; vertical-align: top; padding-top: 16px;">Message</td>
              <td style="padding: 12px 0; color: #ffffff; padding-top: 16px; line-height: 1.6;">${message || "No message provided"}</td>
            </tr>
          </table>
          <div style="margin-top: 32px; padding: 16px; background: #1a0000; border-left: 4px solid #dc2626; border-radius: 4px;">
            <p style="margin: 0; color: #9ca3af; font-size: 13px;">This email was sent from the SPD Solutions contact form.</p>
          </div>
        </div>
      `,
      replyTo: email,
    })

    // Auto-reply to user
    await transporter.sendMail({
      from: `"SPD Solutions"`,
      to: `spdsolutions003@gmail.com`,
      subject: `New user request, ${name}!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; padding: 32px; border-radius: 12px; border: 1px solid #dc2626;">
          <h2 style="color: #ef4444; margin-bottom: 16px;">New contact request!</h2>
          <p style="color: #d1d5db; line-height: 1.6;">Username -  ${name},</p>
          <p style="color: #d1d5db; line-height: 1.6;">We've received request from user of mail id - <strong style="color: #ef4444;">${email}</strong>.</p>
          <p style="color: #d1d5db; line-height: 1.6;">Contact Details - <strong style="color: #ef4444;">+91 99412 69128</strong>.</p>
          <p style="color: #9ca3af; margin-top: 32px; font-size: 13px;">— Team SPD Solutions</p>
        </div>
      `,
    })

    res.status(200).json({ message: "Email sent successfully" })
  } catch (error) {
    console.error("Email error:", error)
    res.status(500).json({ message: "Failed to send email" })
  }
})

app.listen(5000, () => console.log("Mail server running on port 5000"))