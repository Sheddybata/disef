import type { FormEvent } from "react";
import { CONTACT, contactWhatsAppLink } from "@/data/site";

const TOPIC_LABELS: Record<string, string> = {
  general: "General inquiry",
  donate: "Donation",
  volunteer: "Volunteer",
  partner: "Partnership",
  press: "Press",
};

export function ContactPage() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const topicKey = String(fd.get("topic") ?? "general");
    const message = String(fd.get("message") ?? "").trim();
    const topicLabel = TOPIC_LABELS[topicKey] ?? topicKey;

    const lines = [
      "Hello Dr. Isa El-Buba Foundation,",
      "",
      `*Name:* ${name || "—"}`,
      `*Email:* ${email || "—"}`,
      `*Topic:* ${topicLabel}`,
      "",
      "*Message:*",
      message || "—",
    ];

    const url = contactWhatsAppLink(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="page">
      <section className="page-hero band-gold">
        <div className="container narrow">
          <p className="eyebrow">Contact</p>
          <h1>Reach out to us</h1>
          <p className="lead">
            We respond to messages about programs, volunteering, partnerships, and general inquiries. Send a message and
            we&apos;ll open WhatsApp with your details so you can chat with us on the line{" "}
            <a className="text-link" href={`tel:${CONTACT.phoneTel}`}>
              {CONTACT.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <form className="contact-form" aria-labelledby="contact-heading" onSubmit={onSubmit}>
            <h2 id="contact-heading">Send a message</h2>
            <p className="muted small">
              Your message opens in{" "}
              <strong>WhatsApp</strong> (app or web) addressed to our office number—no data is stored on this site.
            </p>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              Topic
              <select name="topic" defaultValue="general">
                <option value="general">General inquiry</option>
                <option value="donate">Donation</option>
                <option value="volunteer">Volunteer</option>
                <option value="partner">Partnership</option>
                <option value="press">Press</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows={5} placeholder="How can we help?" required />
            </label>
            <button type="submit" className="btn btn-primary">
              Send via WhatsApp
            </button>
          </form>

          <aside className="contact-aside">
            <h2>Office</h2>
            <ul className="contact-list">
              <li>
                <strong>Phone</strong>
                <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <strong>Email</strong>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <strong>Address</strong>
                {CONTACT.addressLines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </li>
              <li>
                <strong>Hours</strong>
                {CONTACT.hours.map((h) => (
                  <span key={h}>
                    {h}
                    <br />
                  </span>
                ))}
              </li>
            </ul>
            <div className="map-placeholder">
              <img
                src="/mapimage.jpg"
                alt={`Map showing office location: ${CONTACT.addressLines.join(", ")}`}
                loading="lazy"
                decoding="async"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
