const NOTIFY_EMAIL = "info@bestmemories.tours";
const BOOKING_NOTIFY_EMAIL = "yahya_zaatreh@hotmail.com";
const CC_NOTIFY_EMAIL = "idrees.csst@gmail.com";

async function getResendApiKey(): Promise<string | null> {
  // Prefer an explicit secret; fall back to the Resend connector settings.
  if (process.env.RESEND_API_KEY) return process.env.RESEND_API_KEY;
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

export interface BookingEmailData {
  fullName: string;
  email: string;
  whatsapp?: string | null;
  numTravelers?: string | null;
  travelDates?: string | null;
  tours: string[];
  adventures: string[];
  notes?: string | null;
  estimatedTotal?: number | null;
  estimateIsMinimum?: boolean;
  estimateRequiresQuote?: boolean;
}

const escHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function bookingRows(data: BookingEmailData): string {
  const rows: [string, string][] = [
    ["Name", data.fullName],
    ["Email", data.email],
    ["WhatsApp / Phone", data.whatsapp || "—"],
    ["Travelers", data.numTravelers || "—"],
    ["Travel Dates", data.travelDates || "—"],
    ["Tours", data.tours.length ? data.tours.join("; ") : "—"],
    ["Adventures", data.adventures.length ? data.adventures.join("; ") : "—"],
    [
      "Estimated Total",
      data.estimateRequiresQuote
        ? "Custom quote required"
        : data.estimatedTotal != null
          ? `${data.estimateIsMinimum ? "From " : ""}$${data.estimatedTotal} USD`
          : "To be confirmed",
    ],
    ["Notes / Questions", data.notes || "—"],
  ];
  return `<table border="0" cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">
${rows
    .map(
      ([k, v]) =>
        `<tr><td style="font-weight:bold;vertical-align:top">${escHtml(k)}</td><td>${escHtml(v)}</td></tr>`,
    )
    .join("\n")}
</table>`;
}

async function sendResendEmail(
  apiKey: string,
  payload: Record<string, unknown>,
): Promise<{ sent: boolean; error?: string }> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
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

/** Sends the booking request to the business and a confirmation copy to the customer. */
export async function sendBookingEmails(
  data: BookingEmailData,
): Promise<{ businessSent: boolean; customerSent: boolean; error?: string }> {
  const apiKey = await getResendApiKey();
  if (!apiKey) {
    return { businessSent: false, customerSent: false, error: "Resend connection not configured" };
  }

  const table = bookingRows(data);

  const business = await sendResendEmail(apiKey, {
    from: "Best Memories Tours <bookings@bestmemories.tours>",
    to: [BOOKING_NOTIFY_EMAIL],
    cc: [CC_NOTIFY_EMAIL],
    reply_to: data.email,
    subject: `New booking request from ${data.fullName}`,
    html: `<div style="font-family:sans-serif"><h2>New Booking Request — bestmemories.tours</h2>${table}
<p><a href="https://bestmemories.tours/contact" style="display:inline-block;background:#2d5016;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700">Contact Customer</a></p></div>`,
  });

  const customer = await sendResendEmail(apiKey, {
    from: "Best Memories Tours <bookings@bestmemories.tours>",
    to: [data.email],
    reply_to: BOOKING_NOTIFY_EMAIL,
    subject: "We received your booking request — Best Memories Tours",
    html: `<div style="font-family:sans-serif">
<h2>Thank you, ${escHtml(data.fullName)}!</h2>
<p>We received your booking request and will get back to you shortly to discuss the options, answer your questions and agree on the best setup for your trip.</p>
<p>Here is a copy of what you sent us:</p>
${table}
<p><a href="https://bestmemories.tours/contact" style="display:inline-block;background:#2d5016;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700">Contact Us</a></p>
<p>Want a faster reply? Message us on <a href="https://wa.me/962796544443">WhatsApp (+962 79 654 4443)</a>.</p>
<p>— Best Memories Tours, Amman, Jordan</p>
</div>`,
  });

  return {
    businessSent: business.sent,
    customerSent: customer.sent,
    error: business.error || customer.error,
  };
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
        from: "Best Memories Tours <hello@bestmemories.tours>",
        to: [NOTIFY_EMAIL],
        cc: [CC_NOTIFY_EMAIL],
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
