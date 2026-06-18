"use client";

import { motion } from "framer-motion";
import { Newspaper } from "lucide-react";
import { images } from "@/lib/content";

const pressItems = [
  {
    outlet: "Dainik Jagran",
    headline: "नए पंख ने जरूरतमंदों तक पहुंचाया भोजन",
    desc: "Coverage of NayePankh's food distribution drive for the needy in Kanpur.",
  },
  {
    outlet: "Hindustan",
    headline: "गरीबों को भोजन मुहैया करा रहा 12वीं का स्टूडेंट",
    desc: "Highlighting youth-led initiative providing food to the poor during COVID-19.",
  },
  {
    outlet: "The Pioneer",
    headline: "Class XII student Prashant founded NayePankh to help the needy",
    desc: "English coverage of founder Prashant Shukla's journey starting the NGO.",
  },
  {
    outlet: "Jan Samna",
    headline: "टीकाकरण को लेकर नए पंख ने किया जागरूक",
    desc: "Vaccination awareness campaign organized by NayePankh Foundation.",
  },
];

export default function NewspaperPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>NewsPaper Recognition</h1>
          <p>Media coverage celebrating our impact across India</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginBottom: "3rem" }}
          >
            <img
              src={images.mediaCoverage}
              alt="Media Coverage Collage"
              style={{
                width: "100%",
                borderRadius: "1.5rem",
                boxShadow: "var(--shadow)",
              }}
            />
          </motion.div>

          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p className="section-label">As Seen In</p>
            <h2 className="section-title">Media Coverage</h2>
          </div>

          <div className="grid-2" style={{ alignItems: "stretch" }}>
            {pressItems.map((item, i) => (
              <motion.div
                key={item.outlet}
                className="card"
                style={{ padding: "1.75rem", display: "flex", gap: "1rem" }}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div
                  style={{
                    background: "var(--gradient-hero)",
                    color: "white",
                    width: 48,
                    height: 48,
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Newspaper size={22} />
                </div>
                <div>
                  <span className="badge">{item.outlet}</span>
                  <h3 style={{ margin: "0.5rem 0", fontSize: "1.1rem" }}>{item.headline}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
