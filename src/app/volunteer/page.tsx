"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Send, Users } from "lucide-react";
import { images, quotes } from "@/lib/content";

export default function VolunteerPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    age: "",
    skills: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: form.age ? parseInt(form.age) : null,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Registration failed");
      }

      setStatus("success");
      setForm({ name: "", email: "", phone: "", city: "", age: "", skills: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>Join Our Team</h1>
          <p>Volunteer Registration — Be the change you wish to see</p>
        </div>
      </div>

      <section className="section">
        <div className="container grid-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Join our</p>
            <h2 className="section-title">TEAM</h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              {quotes.team}
            </p>
            <img
              src={images.happyGirl}
              alt="Volunteer with community"
              style={{ borderRadius: "1.5rem", boxShadow: "var(--shadow)" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="card" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                <Users size={24} style={{ color: "var(--teal)" }} />
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Volunteer Registration Form</h3>
              </div>

              {status === "success" ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <CheckCircle size={48} style={{ color: "var(--teal)", margin: "0 auto 1rem" }} />
                  <h3 style={{ marginBottom: "0.5rem" }}>Registration Successful!</h3>
                  <p style={{ color: "var(--text-muted)" }}>
                    Thank you for joining NayePankh Foundation. We&apos;ll contact you soon.
                  </p>
                  <button
                    className="btn btn-primary"
                    style={{ marginTop: "1.5rem" }}
                    onClick={() => setStatus("idle")}
                  >
                    Register Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input id="name" name="name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone *</label>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="city">City *</label>
                    <input id="city" name="city" value={form.city} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="age">Age</label>
                    <input id="age" name="age" type="number" min="14" max="80" value={form.age} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="skills">Skills / Interests</label>
                    <input id="skills" name="skills" placeholder="e.g. Teaching, Social Media, Event Management" value={form.skills} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Why do you want to join?</label>
                    <textarea id="message" name="message" rows={3} value={form.message} onChange={handleChange} />
                  </div>

                  {status === "error" && (
                    <p style={{ color: "#e74c3c", marginBottom: "1rem", fontSize: "0.9rem" }}>{errorMsg}</p>
                  )}

                  <button type="submit" className="btn btn-primary" disabled={status === "loading"} style={{ width: "100%", justifyContent: "center" }}>
                    <Send size={18} />
                    {status === "loading" ? "Submitting..." : "Submit Registration"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
