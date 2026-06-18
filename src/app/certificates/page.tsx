"use client";

import { motion } from "framer-motion";
import { Shield, FileCheck, Award } from "lucide-react";
import { contact, images } from "@/lib/content";

const certificates = [
  {
    title: "80G Certificate",
    desc: "Tax exemption under Section 80G of the Income Tax Act. Donors get 50% relief in income tax.",
    img: images.cert80g,
    icon: Shield,
  },
  {
    title: "12A Registration",
    desc: "Registered under Section 12A for income tax exemption as a charitable organization.",
    img: images.cert12a,
    icon: FileCheck,
  },
  {
    title: "Income Tax Approval",
    desc: "Provisional approval granted by Commissioner of Income Tax. PAN: " + contact.pan,
    img: images.certIncomeTax,
    icon: Award,
  },
];

export default function CertificatesPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>Our Certificates</h1>
          <p>UP GOVT. | 80G & 12A Registered — Verified & Transparent</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="section-label">Legal & Compliance</p>
            <h2 className="section-title">Registered & Certified NGO</h2>
            <p className="section-subtitle" style={{ margin: "1rem auto 0" }}>
              NayePankh Foundation is a fully registered non-governmental organization. Your
              donations are tax exempted under 80G of the Indian Income Tax Act.
            </p>
          </div>

          <div className="grid-3">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.title}
                className="card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div style={{ padding: "1.25rem", background: "var(--gradient-hero)", color: "white" }}>
                  <cert.icon size={28} style={{ marginBottom: "0.5rem" }} />
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>{cert.title}</h3>
                </div>
                <img
                  src={cert.img}
                  alt={cert.title}
                  style={{ width: "100%", objectFit: "contain", background: "#f5f5f5" }}
                />
                <p style={{ padding: "1.25rem", color: "var(--text-muted)", fontSize: "0.95rem" }}>
                  {cert.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--warm-white)" }}>
        <div className="container">
          <div className="grid-4">
            {[
              { label: "Registration", value: "UP Govt." },
              { label: "80G Status", value: "Active" },
              { label: "12A Status", value: "Active" },
              { label: "PAN", value: contact.pan },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="card stat-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 style={{ fontSize: "1.5rem" }}>{item.value}</h3>
                <p>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
