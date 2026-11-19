import Image from "next/image";
import Link from "next/link";
import { email, navigation } from "@/data/content";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.main}`}>
        <div>
          <Link href="/" aria-label="Paediatric Training Solutions home">
            <Image
              className={styles.logo}
              sizes="148px"
              src="/assets/home-0.webp"
              width={1906}
              height={825}
              alt="Paediatric Training Solutions Ltd"
            />
          </Link>
          <p>Clinical training. Confident practice.</p>
          <a className={styles.email} href={`mailto:${email}`}>
            {email}
          </a>
        </div>
        <nav aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.accreditation}>
          <Image
            src="/assets/home-13.jpeg"
            alt="C-CAF Accredited Consultant — Membership #100173"
            width={1983}
            height={454}
            sizes="165px"
          />
          <p>
            Individual consultant accreditation
            <br />
            Caroline McKnight
          </p>
        </div>
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>© 2026 Paediatric Training Solutions Ltd. All rights reserved.</p>
        <p>Phase 1 · Private review prototype</p>
      </div>
    </footer>
  );
}
