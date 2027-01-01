import tls from "node:tls";

type Mail = { user: string; password: string; subject: string; text: string; replyTo: string };

const b64 = (v: string) => Buffer.from(v, "utf8").toString("base64");
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();
/** Non-English letters in a header travel as short base64 words (RFC 2047). */
const encoded = (v: string) =>
  (oneLine(v).match(/.{1,12}/gu) ?? []).map((part) => `=?UTF-8?B?${b64(part)}?=`).join("\r\n ");

/** Sends one plain text mail from a Gmail account to itself, over Gmail's own mail server. */
export function sendToSelf(mail: Mail, server: tls.ConnectionOptions = { host: "smtp.gmail.com", port: 465 }) {
  const message = [
    `From: "fi.artistry" <${mail.user}>`,
    `To: <${mail.user}>`,
    `Reply-To: <${oneLine(mail.replyTo)}>`,
    `Subject: ${encoded(mail.subject)}`,
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    `Message-ID: <${crypto.randomUUID()}@fiartistry.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    (b64(mail.text).match(/.{1,76}/g) ?? []).join("\r\n"),
    ".",
  ].join("\r\n");
  // Each step: the answer the server must give, then what to send next.
  const steps: [string, string][] = [
    ["220", "EHLO fiartistry.com"],
    ["250", `AUTH PLAIN ${b64(`\0${mail.user}\0${mail.password}`)}`],
    ["235", `MAIL FROM:<${mail.user}>`],
    ["250", `RCPT TO:<${mail.user}>`],
    ["250", "DATA"],
    ["354", message],
    ["250", "QUIT"],
  ];
  return new Promise<void>((resolve, reject) => {
    const socket = tls.connect({ servername: String(server.host), ...server });
    const fail = (e: Error) => {
      socket.destroy();
      reject(e);
    };
    let buffer = "";
    let step = 0;
    socket.setEncoding("utf8");
    socket.setTimeout(10000, () => fail(new Error("Mail server did not answer in time")));
    socket.on("error", fail);
    socket.on("close", () => reject(new Error("Mail server closed the connection")));
    socket.on("data", (chunk: string) => {
      buffer += chunk;
      // An answer ends with a line whose code is followed by a space; "250-" means more lines follow.
      const last = buffer.match(/^(\d{3}) .*\r\n$/m);
      if (!last || step >= steps.length) return;
      const answer = buffer.trim();
      buffer = "";
      const [expected, next] = steps[step++];
      if (last[1] !== expected) return fail(new Error(`Mail server answered: ${answer}`));
      socket.write(`${next}\r\n`);
      if (step === steps.length) {
        resolve();
        socket.end();
      }
    });
  });
}

/** Emails a new request to the artist. Never throws: the request is already saved by then. */
export async function notifyBooking(subject: string, text: string, replyTo: string) {
  const user = process.env.BOOKING_EMAIL_TO?.trim();
  // Google shows app passwords in groups of four; the spaces are not part of it.
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !password) {
    console.warn("Booking email skipped: BOOKING_EMAIL_TO or GMAIL_APP_PASSWORD is missing");
    return;
  }
  try {
    await sendToSelf({ user, password, subject, text, replyTo });
    console.log("Booking email sent");
  } catch (e) {
    console.error("Booking email failed:", e instanceof Error ? e.message : e);
  }
}
