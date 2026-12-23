"use client";
import Words from "./Words";
import { FormEvent, useEffect, useState } from "react";
import { profile, tags } from "@/data/portfolio";
import s from "./Talk.module.css";

const KINDS = [
  ["Project", "A project"],
  ["Comment", "A comment"],
  ["Say hi", "Just hi"],
] as const;
type Kind = (typeof KINDS)[number][0];

/** The message form: name, email, what it is about and the message. It posts to /api/contact, which sends it to my inbox. */
export default function Talk() {
  const [kind, setKind] = useState<Kind>("Project");
  const [topics, setTopics] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [problem, setProblem] = useState("");
  const [sentTo, setSentTo] = useState("");

  // the tags picked in the section above come here
  useEffect(() => {
    const take = (e: Event) => {
      const picked = (e as CustomEvent<string[]>).detail;
      setTopics(picked);
      if (picked.length) setKind("Project");
    };
    window.addEventListener("talk-topics", take);
    return () => window.removeEventListener("talk-topics", take);
  }, []);

  const toggle = (tag: string) => setTopics((list) => (list.includes(tag) ? list.filter((t) => t !== tag) : [...list, tag]));

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    setStatus("sending");
    setProblem("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), message: data.get("message"), website: data.get("website"), kind, topics }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) {
        setProblem(
          result.error === "not-configured" ? "Email is not switched on for this site yet. You can write to me directly instead."
          : result.error === "too-many" ? "That is a lot of messages in a short time. Please try again a little later."
          : result.error === "invalid" ? "Please check your name, email and message."
          : "The message did not go through. Please try again, or write to me directly.");
        setStatus("error");
        return;
      }
      setSentTo(String(data.get("name")));
      setStatus("sent");
      form.reset();
      setTopics([]);
    } catch {
      setProblem("No connection. Please try again, or write to me directly.");
      setStatus("error");
    }
  };

  return (
    <section id="talk" className={s.talk}>
      <div className={s.intro}>
        <p className="kicker" data-fx="up">SAY HELLO</p>
        <h2 data-fx="words"><Words text="Leave a note," /><br /><span className="outline"><Words text="I read all." from={3} /></span></h2>
        <p className={s.lead} data-fx="up">Got a project, a comment about this site, or just want to say hi? Write it here. It goes straight to my inbox and I will reply to your email.</p>
        <ul className={s.lines} data-fx="up">
          <li><small>EMAIL</small><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><small>LINKEDIN</small><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Saranga Lahiru</a></li>
          <li><small>GITHUB</small><a href={profile.github} target="_blank" rel="noopener noreferrer">SarangaLahiru</a></li>
          <li><small>BASE</small><span>{profile.location}</span></li>
        </ul>
      </div>

      {status === "sent" ? (
        <div className={s.card} role="status">
          <p className={s.done}>Thank you{sentTo ? `, ${sentTo}` : ""}.</p>
          <p className={s.lead}>Your message is on its way to me. I will reply to the email you gave.</p>
          <button type="button" className={s.again} onClick={() => setStatus("idle")}>Write another</button>
        </div>
      ) : (
        <form className={s.card} onSubmit={send} noValidate={false}>
          <fieldset className={s.kinds}>
            <legend>This is</legend>
            {KINDS.map(([value, label]) => (
              <button key={value} type="button" aria-pressed={kind === value} className={kind === value ? s.on : ""} onClick={() => setKind(value)}>{label}</button>
            ))}
          </fieldset>

          <div className={s.two}>
            <label>Your name<input name="name" type="text" required maxLength={80} autoComplete="name" placeholder="Your name" /></label>
            <label>Your email<input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@example.com" /></label>
          </div>

          {kind === "Project" && (
            <fieldset className={s.topics}>
              <legend>What do you need? <span>(optional)</span></legend>
              {tags.map((tag) => (
                <button key={tag} type="button" aria-pressed={topics.includes(tag)} className={topics.includes(tag) ? s.on : ""} onClick={() => toggle(tag)}>{tag}</button>
              ))}
            </fieldset>
          )}

          <label>Your message
            <textarea name="message" required minLength={5} maxLength={4000} rows={5}
              placeholder={kind === "Comment" ? "What do you think about the site?" : kind === "Say hi" ? "Say hi..." : "Tell me about your project"} />
          </label>

          {/* hidden from people; bots fill it in */}
          <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className={s.trap} />

          <div className={s.bottom}>
            <button type="submit" className={s.submit} disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send message →"}</button>
            {status === "error" && (
              <p className={s.problem} role="alert">{problem} <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
