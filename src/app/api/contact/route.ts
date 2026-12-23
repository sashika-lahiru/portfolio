import nodemailer from "nodemailer";
import { tags } from "@/data/portfolio";

// The contact form posts here. The mail goes out through Gmail with an app password that lives only in .env.local
// (GMAIL_USER, GMAIL_APP_PASSWORD, optional CONTACT_TO). It is never sent to the browser.
const KINDS = ["Project", "Comment", "Say hi"];
const hits = new Map<string, number[]>();

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";
const oneLine = (value: unknown, max: number) => text(value, max).replace(/\s+/g, " ");
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("bad-request", 400);
  }
  if (typeof body.website === "string" && body.website) return Response.json({ ok: true }); // a bot filled the hidden field: pretend it worked

  const name = oneLine(body.name, 80);
  const email = oneLine(body.email, 120);
  const message = text(body.message, 4000);
  const kind = KINDS.includes(body.kind as string) ? (body.kind as string) : "Comment";
  const topics = Array.isArray(body.topics) ? body.topics.filter((t): t is string => typeof t === "string" && (tags as readonly string[]).includes(t)).slice(0, 12) : [];
  if (!name || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(email) || message.length < 5) return fail("invalid", 400);

  // a few messages per hour from one address is plenty
  const who = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(who) ?? []).filter((time) => now - time < 3600_000);
  if (recent.length >= 5) return fail("too-many", 429);
  hits.set(who, [...recent, now]);

  const user = process.env.GMAIL_USER, pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) return fail("not-configured", 503);

  try {
    const transport = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
    await transport.sendMail({
      from: { name: "Portfolio", address: user },
      to: process.env.CONTACT_TO || user,
      replyTo: { name, address: email },
      subject: `[Portfolio] ${kind} from ${name}`,
      text: [`${kind} from ${name} <${email}>`, topics.length ? `Topics: ${topics.join(", ")}` : "", "", message].filter((line, i) => i !== 1 || line).join("\n"),
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("contact mail failed:", error instanceof Error ? error.message : error);
    return fail("send-failed", 502);
  }
}
