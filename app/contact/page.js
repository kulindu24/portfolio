"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import { profile, social, availability } from "@/data/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          to_email: profile.email,
        },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.header}>
          <span className="mono-label">Get In Touch</span>
          <h1 className={`display ${styles.pageTitle}`}>Let&apos;s Work Together</h1>
          <p className={styles.pageSubtitle}>
            Have a project in mind, a question, or just want to say hi? My inbox is always open.
            I&apos;ll get back to you as soon as possible.
          </p>
        </section>

        <section className={styles.contentGrid}>
          <div className={`panel ${styles.infoCard}`}>
            <h2 className={styles.infoTitle}>Contact Information</h2>
            <p className={styles.infoSubtitle}>Reach out through any of these channels. I&apos;m usually available Monday–Friday, 9am–6pm IST.</p>

            <div className={styles.infoItems}>
              <a href={`mailto:${profile.email}`} className={styles.infoItem}>
                <span className="mono-label">Email</span>
                <span className={styles.infoValue}>{profile.email}</span>
              </a>
              <a href={profile.phoneHref} className={styles.infoItem}>
                <span className="mono-label">Phone</span>
                <span className={styles.infoValue}>{profile.phone}</span>
              </a>
              <div className={styles.infoItem}>
                <span className="mono-label">Current Location</span>
                <span className={styles.infoValue}>{profile.location}</span>
              </div>
              <div className={styles.infoItem}>
                <span className="mono-label">Residential</span>
                <span className={styles.infoValue}>{profile.residentialLocation}</span>
              </div>
              <a href={social.github} target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                <span className="mono-label">GitHub</span>
                <span className={styles.infoValue}>{social.github.replace("https://", "")}</span>
              </a>
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                <span className="mono-label">LinkedIn</span>
                <span className={styles.infoValue}>{profile.name}</span>
              </a>
            </div>

            <div className={styles.availBadge}>
              <span className="mono-label" style={{ color: availability.isAvailable ? "var(--accent)" : "var(--ink-dim)", fontWeight: 700 }}>
                ● {availability.isAvailable ? availability.contactAvailableTitle : availability.contactUnavailableTitle}
              </span>
              <p className={styles.availSub}>{availability.contactSub}</p>
            </div>
          </div>

          <div className={`panel ${styles.formCard}`}>
            <h2 className={styles.formTitle}>Send a Message</h2>
            <p className={styles.formSubtitle}>I&apos;ll reply within 24 hours.</p>

            {status === "success" ? (
              <div className={styles.successMsg}>
                <span className="mono-label" style={{ color: "var(--accent)" }}>Message Sent</span>
                <p>Thank you for reaching out. I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <div className={styles.fieldGroup}>
                    <label className="mono-label" htmlFor="name">Your Name</label>
                    <input id="name" name="name" type="text" required placeholder="John Doe" value={form.name} onChange={handleChange} className={styles.input} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label className="mono-label" htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" required placeholder="john@example.com" value={form.email} onChange={handleChange} className={styles.input} />
                  </div>
                </div>
                <div className={styles.fieldGroup}>
                  <label className="mono-label" htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" type="text" required placeholder="Project Collaboration / Job Opportunity / General Inquiry" value={form.subject} onChange={handleChange} className={styles.input} />
                </div>
                <div className={styles.fieldGroup}>
                  <label className="mono-label" htmlFor="message">Message</label>
                  <textarea id="message" name="message" required rows={6} placeholder="Tell me about your project, timeline, and how I can help..." value={form.message} onChange={handleChange} className={styles.textarea} />
                </div>
                <button type="submit" className={`btn-primary ${styles.submitBtn}`} disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Send Message →"}
                </button>
                {status === "error" && (
                  <p className={styles.errorMsg}>
                    Something went wrong sending your message. Please email me directly at{" "}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </p>
                )}
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer sheetNo="06" />
    </div>
  );
}
