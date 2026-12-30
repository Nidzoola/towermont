import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, phone, email, message } = req.body || {};

  if (!name || !phone || !message) {
    return res.status(400).json({ error: "Nedostaju obavezna polja." });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "nikola.pervan21@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  try {
    const { error } = await resend.emails.send({
      from: `TowerMont Web <${fromEmail}>`,
      to: [toEmail],
      replyTo: email || undefined,
      subject: `Novi upit s web stranice - ${name}`,
      text: [
        `Ime / Firma: ${name}`,
        `Telefon: ${phone}`,
        `Email: ${email || "Nije navedeno"}`,
        "",
        "Opis projekta / lokacija gradilišta:",
        message,
      ].join("\n"),
    });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: "Greška prilikom slanja upita." });
  }
}
