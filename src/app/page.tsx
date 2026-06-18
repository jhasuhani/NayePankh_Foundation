"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Users, HandHeart, ArrowRight } from "lucide-react";
import { images, quotes } from "@/lib/content";
import styles from "./page.module.css";

const services = [
  {
    title: "Food Distribution",
    desc: "Fighting hunger by distributing food to underprivileged communities and stray animals.",
    img: images.food,
  },
  {
    title: "Women's Hygiene",
    desc: "Awareness campaigns and sanitary napkin distribution for young women.",
    img: images.missionPad,
  },
  {
    title: "Clothing Drive",
    desc: "Providing clothes to poor families across Kanpur and surrounding areas.",
    img: images.services,
  },
  {
    title: "Education Support",
    desc: "Educating underprivileged sectors of society for a better future.",
    img: images.happy,
  },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <img src={images.heroBanner} alt="NayePankh volunteers" className={styles.bgImage} />
        <div className={styles.overlay} />
        <div className={`container ${styles.content}`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className={styles.badge}>UP GOVERNMENT, 80G & 12A Registered NGO</span>
            <h1 className={styles.title}>{quotes.hero}</h1>
            <p className={styles.subtitle}>{quotes.heroSub}</p>
            <div className={styles.ctas}>
              <Link href="/donate" className="btn btn-secondary">
                <Heart size={18} /> Donate Now
              </Link>
              <Link href="/volunteer" className="btn btn-outline" style={{ color: "white", borderColor: "white" }}>
                <Users size={18} /> Join Our Team
              </Link>
            </div>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <strong>2L+</strong>
                <span>People Helped</span>
              </div>
              <div className={styles.stat}>
                <strong>#1</strong>
                <span>Student-Led NGO</span>
              </div>
              <div className={styles.stat}>
                <strong>80G</strong>
                <span>Tax Exempt Donations</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={`section ${styles.aboutSection}`}>
        <div className="container grid-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">About us</p>
            <h2 className="section-title">{quotes.aboutTagline}</h2>
            <p className="section-subtitle" style={{ marginBottom: "1.5rem" }}>
              {quotes.aboutIntro}
            </p>
            <Link href="/about" className="btn btn-primary">
              Learn More <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div
            className={styles.aboutImage}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src={images.missionPad} alt="NayePankh mission" />
          </motion.div>
        </div>
      </section>

      <section className={styles.quoteBlock}>
        <div className="container">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            &ldquo;{quotes.vision}&rdquo;
          </motion.blockquote>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="section-label">Welcome to NayePankh Foundation</p>
            <h2 className="section-title">{quotes.welcome}</h2>
            <span className="badge" style={{ marginTop: "1rem" }}>
              UP GOVT. | 80G & 12A Registered
            </span>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                className={`card ${styles.serviceCard}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <img src={s.img} alt={s.title} />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.teamSection}`}>
        <div className="container grid-2">
          <motion.div
            className={styles.teamImageWrap}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <img src={images.teamWork} alt="NayePankh team" />
            <div className={styles.teamOverlay}>
              <p style={{ fontSize: "0.85rem", opacity: 0.9 }}>An initiative by NayePankh Foundation</p>
              <h3>&ldquo;{quotes.together}&rdquo;</h3>
              <p style={{ fontSize: "0.85rem" }}>UP GOVT || 80G || 12A Registered</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Join our</p>
            <h2 className="section-title">TEAM</h2>
            <p className="section-subtitle" style={{ marginBottom: "1.5rem" }}>
              {quotes.team}
            </p>
            <Link href="/volunteer" className="btn btn-primary">
              <HandHeart size={18} /> Register as Volunteer
            </Link>
          </motion.div>
        </div>
      </section>

      <section className={styles.quoteBlock}>
        <div className="container">
          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            &ldquo;{quotes.founderQuote}&rdquo;
          </motion.blockquote>
          <cite>{quotes.founderName}</cite>
          <span>{quotes.founderTitle}</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p className="section-label">Our Impact</p>
            <h2 className="section-title">Smiles We&apos;ve Created</h2>
          </div>
          <div className={styles.gallery}>
            {images.gallery.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt={`Impact ${i + 1}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>{quotes.donationNote.split(".")[0]}.</h2>
            <p>{quotes.donationNote}</p>
            <Link href="/donate" className="btn btn-secondary">
              <Heart size={18} /> Donate Today
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
