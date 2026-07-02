const NOTIFY_EMAIL = "info@bestmemories.tours";

async function getResendApiKey(): Promise<string | null> {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? "repl " + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
      ? "depl " + process.env.WEB_REPL_RENEWAL
      : null;

  if (!hostname || !xReplitToken) return null;

  try {
    const res = await fetch(
      `https://${hostname}/api/v2/connection?include_secrets=true&connector_names=resend`,
      {
        headers: {
          Accept: "application/json",
          X_REPLIT_TOKEN: xReplitToken,
        },
      },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { items?: Array<{ settings?: { api_key?: string; apiKey?: string } }> };
    const settings = data.items?.[0]?.settings;
    return settings?.api_key || settings?.apiKey || null;
  } catch {
    return null;
  }
}

export interface ContactEmailData {
  fullName: string;
  contact: string;
  phone?: string | null;
  tourInterest?: string | null;
  travelDate?: string | null;
  groupSize?: string | null;
  message?: string | null;
}

export async function sendContactNotification(
  data: ContactEmailData,
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = await getResendApiKey();
  if (!apiKey) {
    return { sent: false, error: "Resend connection not configured" };
  }

  const rows: [string, string][] = [
    ["Name", data.fullName],
    ["Email / WhatsApp", data.contact],
    ["Phone", data.phone || "—"],
    ["Tour Interest", data.tourInterest || "—"],
    ["Travel Date", data.travelDate || "—"],
    ["Group Size", data.groupSize || "—"],
    ["Message", data.message || "—"],
  ];

  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const html = `<h2>New Tour Inquiry — bestmemories.tours</h2>
<table border="0" cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="font-weight:bold;vertical-align:top">${esc(k)}</td><td>${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Best Memories Website <onboarding@resend.dev>",
        to: [NOTIFY_EMAIL],
        reply_to: data.contact.includes("@") ? data.contact : undefined,
        subject: `New tour inquiry from ${data.fullName}`,
        html,
      }),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error("Resend send failed:", res.status, body);
      return { sent: false, error: `Resend API error ${res.status}` };
    }
    return { sent: true };
  } catch (err) {
    console.error("Resend send error:", err);
    return { sent: false, error: String(err) };
  }
}
