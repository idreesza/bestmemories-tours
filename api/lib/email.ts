const NOTIFY_EMAIL = "info@bestmemories.tours";
const BOOKING_NOTIFY_EMAIL = "yahya_zaatreh@hotmail.com";
const CC_NOTIFY_EMAILS = ["idrees.csst@gmail.com", "j.zaatreh@gmail.com"];
import { CANCELLATION_POLICY, CONTACT_HOURS, DRIVER_STATEMENT, PAYMENT_POLICY } from "../../src/data/policies";

async function getResendApiKey(): Promise<string | null> {
  return process.env.RESEND_API_KEY || null;
}

export interface BookingEmailData {
  bookingNumber: string;
  fullName: string;
  email: string;
  whatsapp?: string | null;
  numTravelers?: string | null;
  travelDates?: string | null;
  tours: string[];
  adventures: string[];
  notes?: string | null;
  estimatedTotal?: number | null;
  depositAmountUsd: number | null;
  remainingAmountUsd: number | null;
  paymentStatus: "deposit_pending" | "not_requested";
  estimateIsMinimum?: boolean;
  estimateRequiresQuote?: boolean;
  guideSelected: boolean;
  guideRequired: boolean;
  guideCostJd: number;
  guidePerPersonJd: number;
  purpleTentSelected: boolean;
  purpleTentCostUsd: number;
  perPersonUsd?: number | null;
  adventurePending: boolean;
  ipAddress: string;
}

const escHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function bookingRows(data: BookingEmailData, includeIpAddress = false): string {
  const rows: [string, string][] = [
    ["Booking Number", data.bookingNumber],
    ["Name", data.fullName],
    ["Email", data.email],
    ["WhatsApp / Phone", data.whatsapp || "—"],
    ["Travelers", data.numTravelers || "—"],
    ["Travel Dates", data.travelDates || "—"],
    ["Tours", data.tours.length ? data.tours.join("; ") : "—"],
    ["Adventures", data.adventures.length ? `${data.adventures.join("; ")} — Pending manual confirmation` : "—"],
    [
      "Guide",
      data.guideSelected
        ? `${data.guideRequired ? "Mandatory for groups of 8+" : "Optional, selected"} — ${data.guideCostJd} JD`
        : "Not selected",
    ],
    [
      "Purple Tent Upgrade",
      data.purpleTentSelected
        ? `Selected — $${data.purpleTentCostUsd} USD`
        : "Not selected",
    ],
    [
      "Estimated Per Person",
      data.perPersonUsd != null
        ? `$${data.perPersonUsd} USD${data.guideSelected ? ` + ${data.guidePerPersonJd} JD allocated guide cost` : ""}`
        : "To be confirmed",
    ],
    [
      "Full USD Total",
      data.estimateRequiresQuote
        ? "Custom quote required"
        : data.estimatedTotal != null
          ? `${data.estimateIsMinimum ? "From " : ""}$${data.estimatedTotal} USD`
          : "To be confirmed",
    ],
    [
      `${PAYMENT_POLICY.upfrontDepositPercent}% Upfront Deposit Due`,
      data.depositAmountUsd == null
        ? "Not requested — staff must first supply an exact quote"
        : `$${data.depositAmountUsd} USD (${PAYMENT_POLICY.upfrontDepositPercent}% rounded up to a whole dollar)`,
    ],
    [
      `${PAYMENT_POLICY.remainingBalancePercent}% Remaining Balance`,
      data.remainingAmountUsd == null ? "To be confirmed" : `$${data.remainingAmountUsd} USD`,
    ],
    [
      "Payment Status",
      data.paymentStatus === "deposit_pending"
        ? "Deposit pending — no payment has been verified"
        : "Not requested",
    ],
    ["Notes / Questions", data.notes || "—"],
  ];
  if (includeIpAddress) {
    rows.splice(3, 0, ["Client IP Address", data.ipAddress]);
  }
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

export interface HeroInquiryNotificationData {
  fullName: string;
  email: string;
  phone: string;
  arrivalDate: string;
  departureDate: string;
  destinations: string;
}

/** Sends homepage trip inquiries to the existing booking notification list. */
export async function sendHeroInquiryNotification(
  data: HeroInquiryNotificationData,
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = await getResendApiKey();
  if (!apiKey) return { sent: false, error: "Resend connection not configured" };

  const rows: [string, string][] = [
    ["Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Arrival", data.arrivalDate],
    ["Departure", data.departureDate],
    ["Places to visit in Jordan", data.destinations],
  ];
  const table = `<table border="0" cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">
${rows
  .map(([label, value]) => `<tr><td style="font-weight:bold;vertical-align:top">${escHtml(label)}</td><td>${escHtml(value).replace(/\n/g, "<br>")}</td></tr>`)
  .join("\n")}
</table>`;

  return sendResendEmail(apiKey, {
    from: "Best Memories Tours <bookings@bestmemories.tours>",
    to: [BOOKING_NOTIFY_EMAIL],
    cc: CC_NOTIFY_EMAILS,
    reply_to: data.email,
    subject: `New Jordan trip inquiry from ${data.fullName}`,
    html: `<div style="font-family:sans-serif"><h2>New Jordan Trip Inquiry — bestmemories.tours</h2>${table}<p>Reply directly to this email to contact the traveler.</p></div>`,
  });
}

/** Sends the booking request to the business and a confirmation copy to the customer. */
export async function sendBookingEmails(
  data: BookingEmailData,
): Promise<{ businessSent: boolean; customerSent: boolean; error?: string }> {
  const apiKey = await getResendApiKey();
  if (!apiKey) {
    return { businessSent: false, customerSent: false, error: "Resend connection not configured" };
  }

  const businessTable = bookingRows(data, true);
  const customerTable = bookingRows(data);

  const business = await sendResendEmail(apiKey, {
    from: "Best Memories Tours <bookings@bestmemories.tours>",
    to: [BOOKING_NOTIFY_EMAIL],
    cc: CC_NOTIFY_EMAILS,
    reply_to: data.email,
    subject: `${data.bookingNumber} — New booking request from ${data.fullName}`,
    html: `<div style="font-family:sans-serif"><h2>New Booking Request — bestmemories.tours</h2>${businessTable}
<p><strong>This booking remains pending and unconfirmed until the 60% upfront USD deposit is successfully received and verified.</strong> The remaining balance is 40%. No payment is marked paid by this request.</p>
${data.guideSelected ? `<p>The separate ${data.guideCostJd} JD guide charge is not included in the USD total or 60% deposit. Staff will confirm its collection timing and method directly with the customer.</p>` : ""}
<p><strong>${DRIVER_STATEMENT}</strong></p>
<p><strong>Contact hours:</strong><br>${CONTACT_HOURS.join("<br>")}</p>
<p><strong>Cancellation policy:</strong><br>${CANCELLATION_POLICY.minimumBooking} (minimum booking condition, not payment or deposit logic)<br>${CANCELLATION_POLICY.moreThanSeventyTwoHours}<br>${CANCELLATION_POLICY.atOrWithinSeventyTwoHours}<br>Cancellation remains a request pending staff and payment processing; no refund is automatic.</p>
<p><a href="https://bestmemories.tours/contact" style="display:inline-block;background:#2d5016;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700">Contact Customer</a></p></div>`,
  });

  const customer = await sendResendEmail(apiKey, {
    from: "Best Memories Tours <bookings@bestmemories.tours>",
    to: [data.email],
    reply_to: BOOKING_NOTIFY_EMAIL,
    subject: `${data.bookingNumber} — We received your booking request`,
    html: `<div style="font-family:sans-serif">
<h2>Thank you, ${escHtml(data.fullName)}!</h2>
<p>We received your booking request and will get back to you shortly to discuss the options, answer your questions and agree on the best setup for your trip.</p>
<p><strong>Your request is pending and is not confirmed until the 60% upfront USD deposit is successfully received and verified.</strong> The remaining balance is 40%. This form does not collect payment or mark a deposit paid.</p>
${data.guideSelected ? `<p>The separate ${data.guideCostJd} JD guide charge is not included in the USD total or 60% deposit. Our staff will confirm when and how that JD charge is collected.</p>` : ""}
${data.adventurePending ? "<p><strong>Adventure activities are pending manual availability and safety confirmation.</strong> Activities booked upon arrival to ensure optimal weather and seasonal conditions. They are not confirmed until our team contacts you.</p>" : ""}
<p>Here is a copy of what you sent us:</p>
${customerTable}
<p>To change or cancel your booking, reply to this email or message us on WhatsApp and quote your booking number <strong>${escHtml(data.bookingNumber)}</strong>.</p>
<p>${DRIVER_STATEMENT}</p>
<p>Your tour includes a private car with a professional driver. The driver is not a licensed tour guide. A separate guide is included only when shown in the guide line above.</p>
<p><strong>Cancellation policy:</strong><br>${CANCELLATION_POLICY.minimumBooking} (minimum booking condition, not payment or deposit logic)<br>${CANCELLATION_POLICY.moreThanSeventyTwoHours}<br>${CANCELLATION_POLICY.atOrWithinSeventyTwoHours}<br>Cancellation remains a request pending staff and payment processing; no refund is automatic.</p>
<p><strong>Contact hours:</strong><br>${CONTACT_HOURS.join("<br>")}</p>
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
  ipAddress: string;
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
    ["Client IP Address", data.ipAddress],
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
        cc: CC_NOTIFY_EMAILS,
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

export interface PaymentEmailData {
  orderId: string;
  bookingReference: string;
  fullName: string;
  email: string;
  whatsapp: string;
  amountPaid: string;
  total: string;
  remaining: string;
  currency: string;
}

/** Sends a payment receipt to the customer and a payment notice to the company. */
export async function sendPaymentEmails(
  data: PaymentEmailData,
): Promise<{ businessSent: boolean; customerSent: boolean; error?: string }> {
  const apiKey = await getResendApiKey();
  if (!apiKey) {
    return { businessSent: false, customerSent: false, error: "Resend connection not configured" };
  }
  const money = (value: string) => `${data.currency} ${value}`;
  const paidOn = new Date().toUTCString();
  const customerRows: [string, string][] = [
    ["Booking Reference", data.bookingReference || "-"],
    ["Payment Order ID", data.orderId],
    ["Name", data.fullName],
    ["Amount Paid", money(data.amountPaid)],
    ["Total Quote", money(data.total)],
    ["Remaining Balance", money(data.remaining)],
    ["Payment Date", paidOn],
    ["Status", "Paid - verified with the payment gateway"],
  ];
  const businessRows: [string, string][] = [
    ...customerRows.slice(0, 3),
    ["Email", data.email || "-"],
    ["WhatsApp / Phone", data.whatsapp || "-"],
    ...customerRows.slice(3),
  ];
  const table = (rows: [string, string][]) =>
    `<table border="0" cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">${rows
      .map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top">${escHtml(k)}</td><td>${escHtml(v)}</td></tr>`)
      .join("")}</table>`;

  const business = await sendResendEmail(apiKey, {
    from: "Best Memories Tours <bookings@bestmemories.tours>",
    to: [BOOKING_NOTIFY_EMAIL],
    cc: CC_NOTIFY_EMAILS,
    reply_to: data.email || undefined,
    subject: `Payment received - ${money(data.amountPaid)} from ${data.fullName}${data.bookingReference ? ` (${data.bookingReference})` : ""}`,
    html: `<div style="font-family:sans-serif"><h2>New Online Payment - bestmemories.tours</h2>${table(businessRows)}<p>The payment was verified with the payment gateway. You can also see it in the Network International merchant portal.</p></div>`,
  });

  const customer = data.email
    ? await sendResendEmail(apiKey, {
        from: "Best Memories Tours <bookings@bestmemories.tours>",
        to: [data.email],
        reply_to: BOOKING_NOTIFY_EMAIL,
        subject: `Payment received - thank you, ${data.fullName}`,
        html: `<div style="font-family:sans-serif"><h2>Thank you, ${escHtml(data.fullName)}!</h2><p>We received your payment of <strong>${escHtml(money(data.amountPaid))}</strong>. Here is your receipt:</p>${table(customerRows)}<p>Please keep this email for your records. Our team will contact you about the remaining balance and your trip details.</p><p>Questions? Reply to this email or message us on <a href="https://wa.me/962796544443">WhatsApp (+962 79 654 4443)</a>.</p><p>- Best Memories Tours, Amman, Jordan</p></div>`,
      })
    : { sent: false, error: "Customer email is unavailable" };

  return {
    businessSent: business.sent,
    customerSent: customer.sent,
    error: business.error || customer.error,
  };
}
