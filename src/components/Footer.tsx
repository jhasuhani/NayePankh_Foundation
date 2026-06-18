"use client";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { contact, images, navLinks } from "@/lib/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <img src={images.logo} alt="NayePankh Foundation" />
            <p>
              UP GOVT. | 80G & 12A Registered NGO. Uplifting underprivileged
              people across Kanpur, Ghaziabad and beyond. Service to mankind is
              service to god.
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FaYoutube size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Mail size={14} style={{ display: "inline", marginRight: 6 }} />
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phone}`}>
                  <Phone size={14} style={{ display: "inline", marginRight: 6 }} />
                  {contact.phone}
                </a>
              </li>
              <li style={{ marginTop: "0.75rem", opacity: 0.8 }}>{contact.address}</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          © {new Date().getFullYear()} NayePankh Foundation. All rights reserved. | PAN: {contact.pan}
        </div>
      </div>
    </footer>
  );
}
