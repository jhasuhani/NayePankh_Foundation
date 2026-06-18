"use client";

import { motion } from "framer-motion";
import { Heart, CreditCard, Building2, Phone, Mail } from "lucide-react";
import { contact, images, quotes } from "@/lib/content";

export default function DonatePage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>Donate</h1>
          <p>Your support brings smiles to thousands of faces</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <p className="section-label">Dear Supporters and Friends</p>
            <h2 className="section-title">&ldquo;{quotes.donateTitle}&rdquo;</h2>
          </motion.div>

          <div className="grid-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="card" style={{ padding: "2rem" }}>
                <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
                  {quotes.donateLetter}
                </p>
                <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
                  We have been working relentlessly towards this goal, but we need your support to
                  continue our efforts and make a lasting impact. With your support, we can continue
                  to provide education, healthcare, and other basic amenities to those in need.
                </p>
                <p style={{ color: "var(--text-muted)", lineHeight: 1.9 }}>
                  {quotes.donateClosing}
                </p>
                <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border)" }}>
                  <p style={{ fontWeight: 700, color: "var(--teal)" }}>With heartfelt gratitude,</p>
                  <p style={{ fontWeight: 600 }}>{quotes.founderName}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{quotes.founderTitle}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="section-label">Make a Difference</p>
              <h2 className="section-title">Support Our Mission</h2>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                {quotes.donationNote}
              </p>

              <div className="card" style={{ padding: "1.75rem", marginBottom: "1.5rem" }}>
                <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", color: "var(--teal)" }}>
                  <Building2 size={20} /> Bank Details
                </h3>
                <div style={{ display: "grid", gap: "0.75rem", fontSize: "0.95rem" }}>
                  <p><strong>Account Name:</strong> Naye Pankh Foundation</p>
                  <p><strong>PAN:</strong> {contact.pan}</p>
                  <p><strong>Address:</strong> {contact.address}</p>
                  <p><strong>Registration:</strong> UP Govt. | 80G | 12A</p>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <a href={`mailto:${contact.email}`} className="btn btn-outline" style={{ justifyContent: "center" }}>
                  <Mail size={18} /> {contact.email}
                </a>
                <a href={`tel:${contact.phone}`} className="btn btn-primary" style={{ justifyContent: "center" }}>
                  <Phone size={18} /> {contact.phone}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--warm-white)" }}>
        <div className="container grid-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <img
              src={images.impactGirl}
              alt="Happy beneficiary"
              style={{ borderRadius: "1.5rem", boxShadow: "var(--shadow)" }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Your Impact</p>
            <h2 className="section-title">Every Contribution Counts</h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              Be it Money, Skill or Your Time — help us bring a smile on their faces.
            </p>
            <div className="grid-3" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              {[
                { amount: "₹500", impact: "Feeds 5 people" },
                { amount: "₹1000", impact: "Hygiene kits for 10" },
                { amount: "₹5000", impact: "Clothes for a family" },
              ].map((tier, i) => (
                <motion.div
                  key={tier.amount}
                  className="card stat-card"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ padding: "1.25rem" }}
                >
                  <h3 style={{ fontSize: "1.25rem" }}>{tier.amount}</h3>
                  <p style={{ fontSize: "0.8rem" }}>{tier.impact}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section
        style={{
          background: "var(--gradient-hero)",
          color: "white",
          padding: "4rem 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <Heart size={40} style={{ margin: "0 auto 1rem", color: "var(--gold)" }} />
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.75rem" }}>
            Every Contribution Counts
          </h2>
          <p style={{ opacity: 0.9, maxWidth: 500, margin: "0 auto" }}>
            Be it Money, Skill or Your Time — help us bring a smile on their faces.
          </p>
          <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <span className="badge" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
              <CreditCard size={14} style={{ display: "inline", marginRight: 4 }} />
              80G Tax Exempt
            </span>
            <span className="badge" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
              50% Tax Relief
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
