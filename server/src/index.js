const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === allowedOrigin) {
        return callback(null, origin);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["POST", "OPTIONS"],
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT;
const smtpSecure = process.env.SMTP_SECURE === "true";
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const emailService = process.env.EMAIL_SERVICE;
const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_PASS;
const emailFrom = process.env.EMAIL_FROM || smtpUser || emailUser;
const emailTo = process.env.EMAIL_TO || smtpUser || emailUser;

let transporter;

const createTransporterConfig = () => {
  if (smtpHost && smtpPort && smtpUser && smtpPass) {
    return {
      host: smtpHost,
      port: Number(smtpPort),
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    };
  }

  if (emailService && emailUser && emailPass) {
    return {
      service: emailService,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    };
  }

  if (emailUser && emailPass) {
    return {
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    };
  }

  return null;
};

const transporterConfig = createTransporterConfig();

if (transporterConfig && emailTo) {
  transporter = nodemailer.createTransport(transporterConfig);

  transporter.verify((error) => {
    if (error) {
      console.error("[server] Failed to verify SMTP configuration:", error);
    } else {
      console.log("[server] Email transporter is ready to send messages.");
    }
  });
} else {
  console.warn("[server] Email transporter is not configured. Contact form submissions will not send email.");
}

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please provide name, email, and message." });
  }

  if (!transporter || !emailTo || !emailFrom) {
    return res.status(503).json({ error: "Email service is not configured. Please try again later." });
  }

  const safeMessage = String(message);

  const mailOptions = {
    from: `"Portfolio Contact" <${emailFrom}>`,
    to: emailTo,
    subject: `New contact form submission from ${name}`,
    replyTo: email,
    text: `
Name: ${name}
Email: ${email}
Message:
${safeMessage}
    `.trim(),
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${safeMessage.replace(/\n/g, "<br>")}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error("[server] Failed to send email:", error);
    res.status(500).json({ error: "Unable to send message right now. Please try again later." });
  }
});

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`[server] Listening on port ${port}`);
});

