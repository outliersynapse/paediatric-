import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { email, navigation } from "@/data/content";
import { FooterArt } from "./footer-art";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.enquiry}>
          <div className={styles.enquiryCopy}>
            <h2>Let’s talk about<br />your <em>training needs.</em></h2>
            <Link href="/#contact" className={styles.enquiryLink}>
              Make an enquiry <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <FooterArt />
        </div>
      </div>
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
