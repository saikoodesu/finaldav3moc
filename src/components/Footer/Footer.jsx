
import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

const Footer = () => {
  return (
  <footer className={styles.footer}>
    <p>{year} | © All Rights Reserved</p>

<nav className={styles.nav}>
    <Link href="/privacy">Privacy Policy</Link>
    <Link href="/about">About Us</Link>
    <a href="https://web.telegram.org/k/" target="_blank" rel="noopener noreferrer">
          Telegram
        </a>
      </nav>
    </footer>
  );
};

export default Footer;
