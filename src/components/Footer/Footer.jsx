import React from "react";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className={styles.footer}> {year} | ©All Right Reserved</footer>
  );
};

export default Footer;