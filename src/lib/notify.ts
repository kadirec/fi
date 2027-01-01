/** Emails a new request to the artist. Never throws: the request is already saved by then. */
export async function notifyBooking(subject: string, text: string, replyTo: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_EMAIL_TO;
  if (!key || !to) {
    console.warn("Booking email skipped: RESEND_API_KEY or BOOKING_EMAIL_TO is missing");
    return;
  }
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.BOOKING_EMAIL_FROM || "fi.artistry <onboarding@resend.dev>",
        to: [to],
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error("Booking email failed", r.status, await r.text());
  } catch (e) {
    console.error("Booking email failed", e);
  }
}
