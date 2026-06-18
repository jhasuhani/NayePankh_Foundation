"use client";

import { motion } from "framer-motion";
import { images, quotes } from "@/lib/content";

export default function AboutPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>Who we are — Badalte Bharat Ki Nayi Tasveer</p>
        </div>
      </div>

      <section className="section">
        <div className="container grid-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Who we are</p>
            <h2 className="section-title">How it started?</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "1rem", lineHeight: 1.8 }}>
              {quotes.howItStarted}
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
              We started off as a group of bunch of highschoolers but now are a team of numerous
              people from different parts of the city and state! 28th March 2021, the day we
              officially landed on the ground to serve our duties as the youth of the most rapidly
              progressing nation — the main hope of a nation lies in the arms of its youth.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={images.team}
              alt="NayePankh volunteers"
              style={{ borderRadius: "1.5rem", boxShadow: "var(--shadow)" }}
            />
          </motion.div>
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
              src={images.villageWork}
              alt="Community work"
              style={{ borderRadius: "1.5rem", boxShadow: "var(--shadow)" }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Our Story</p>
            <h2 className="section-title">What is NayePankh?</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "1rem", lineHeight: 1.8 }}>
              {quotes.whatIsNayePankh}
            </p>
            <p style={{ color: "var(--text-muted)", marginBottom: "1rem", lineHeight: 1.8 }}>
              NayePankh is one of the eminent NGOs espoused in providing food, sanitary napkins,
              clothes, educating underprivileged sectors of our society for the better future. We
              make efforts to solve daily problems faced by people of India.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
              Till date we have helped more than two lakhs of people. Although this seems quite a
              big achievement, but our goal is still not complete, therefore we&apos;re continuing
              more with hustle.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid-3">
            {[
              {
                title: "Youth Leadership",
                desc: "Completely led by youths of our country, many still in colleges and schools.",
                img: images.team,
              },
              {
                title: "Community First",
                desc: "Uplifting underprivileged sections through direct on-ground action.",
                img: images.happyFood,
              },
              {
                title: "Transparency",
                desc: "12A and 80G certified NGO — 50% tax relief on donations.",
                img: images.cert80g,
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="card"
                style={{ padding: "1.5rem" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: 180,
                    objectFit: "cover",
                    borderRadius: "1rem",
                    marginBottom: "1rem",
                  }}
                />
                <h3 style={{ color: "var(--teal)", marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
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
          <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem" }}>
            {quotes.mission}
          </h2>
          <p style={{ opacity: 0.9 }}>
            We are on a mission to make this earth a better place to live for all creatures.
          </p>
        </div>
      </section>
    </>
  );
}
