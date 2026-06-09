import nodemailer from "nodemailer";
import { connectMongo } from "@/lib/mongodb";
import { cleanSingleLine, sanitizeEmail, sanitizeEmailList } from "@/lib/security";
import { ContactSettingsModel } from "@/models/ContactSettings";

type ContactMailInput = {
  name: string;
  email: string;
  phone?: string;
  institution?: string;
  message: string;
};

type StoredMailSettings = {
  mailTo?: string;
  mailHost?: string;
  mailPort?: string | number;
  mailUser?: string;
  mailPass?: string;
  mailFrom?: string;
};

type MailConfig = {
  host: string;
  port: number;
  user?: string;
  pass?: string;
  from: string;
  contactTo?: string;
};

function clean(value: unknown) {
  return cleanSingleLine(value, 255);
}

async function getStoredMailSettings(): Promise<StoredMailSettings | null> {
  try {
    await connectMongo();
    return await ContactSettingsModel.findOne({ key: "main" }).lean<StoredMailSettings>();
  } catch {
    return null;
  }
}

async function resolveMailConfig(): Promise<MailConfig | null> {
  const settings = await getStoredMailSettings();
  const host = clean(settings?.mailHost) || clean(process.env.MAIL_HOST);
  if (!host || host.includes("example.com")) return null;

  const parsedPort = Number(settings?.mailPort || process.env.MAIL_PORT || 587);
  const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 587;
  const user = sanitizeEmail(settings?.mailUser) || clean(settings?.mailUser) || sanitizeEmail(process.env.MAIL_USER) || clean(process.env.MAIL_USER);
  const pass = clean(settings?.mailPass) || clean(process.env.MAIL_PASS);

  return {
    host,
    port,
    user,
    pass,
    from: clean(settings?.mailFrom) || clean(process.env.MAIL_FROM) || user || "noreply@sg4yclimate.org",
    contactTo: sanitizeEmailList(settings?.mailTo) || sanitizeEmailList(process.env.CONTACT_TO)
  };
}

async function createMailTransport() {
  const config = await resolveMailConfig();
  if (!config) return null;

  return {
    config,
    transporter: nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.port === 465,
      auth: config.user
        ? {
            user: config.user,
            pass: config.pass
          }
        : undefined
    })
  };
}

export async function sendContactMail(input: ContactMailInput) {
  const mail = await createMailTransport();
  if (!mail || !mail.config.contactTo) return { skipped: true };

  await mail.transporter.sendMail({
    from: mail.config.from,
    to: mail.config.contactTo,
    replyTo: sanitizeEmail(input.email),
    subject: cleanSingleLine(`SG4Y-CLIMATE iletişim formu: ${input.name}`, 180),
    text: [
      `Ad Soyad: ${input.name}`,
      `E-posta: ${input.email}`,
      `Telefon: ${input.phone || "-"}`,
      `Kurum: ${input.institution || "-"}`,
      "",
      input.message
    ].join("\n")
  });

  return { skipped: false };
}

export type NewsletterMailAttachment = {
  filename: string;
  content: Buffer;
  contentType?: string;
};

export async function sendNewsletterMail(input: {
  recipients: string[];
  subject: string;
  message: string;
  attachment?: NewsletterMailAttachment;
}) {
  const mail = await createMailTransport();
  if (!mail) return { skipped: true, sent: 0 };

  const recipients = Array.from(new Set(input.recipients.map((email) => sanitizeEmail(email)).filter(Boolean)));
  if (!recipients.length) return { skipped: false, sent: 0 };

  await mail.transporter.sendMail({
    from: mail.config.from,
    bcc: recipients,
    subject: input.subject,
    text: input.message,
    attachments: input.attachment ? [input.attachment] : undefined
  });

  return { skipped: false, sent: recipients.length };
}
