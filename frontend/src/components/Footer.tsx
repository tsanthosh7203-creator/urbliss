'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Footer.module.css';

export default function Footer() {
  const pathname = usePathname();

  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.column}>
            <div className={styles.brand}>
              <span className="text-gradient">UrbanBliss</span>
            </div>
            <p className={styles.description}>
              Curated premium homes for unforgettable experiences and comfortable stays anywhere in the world.
            </p>
            <div style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem' }}>📧</span>
                <a href="mailto:hello@urbanbliss.com" className={styles.link} style={{ display: 'inline' }}>hello@urbanbliss.com</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem' }}>📞</span>
                <a href="tel:+919876543210" className={styles.link} style={{ display: 'inline' }}>+91 98765 43210</a>
              </div>
            </div>
          </div>

          <div className={styles.column}>
            <h4 className={styles.title}>Company</h4>
            <Link href="/about" className={styles.link}>About Us</Link>
            <Link href="/careers" className={styles.link}>Careers</Link>
            <Link href="/press" className={styles.link}>Press</Link>
            <Link href="/contact" className={styles.link}>Contact</Link>
          </div>

          <div className={styles.column}>
            <h4 className={styles.title}>Explore</h4>
            <Link href="/destinations" className={styles.link}>Destinations</Link>
            <Link href="/rentals" className={styles.link}>Rentals</Link>
            <Link href="/experiences" className={styles.link}>Experiences</Link>
            <Link href="/guides" className={styles.link}>City Guides</Link>
          </div>

          <div className={styles.column}>
            <h4 className={styles.title}>Support</h4>
            <Link href="/help" className={styles.link}>Help Center</Link>
            <Link href="/cancellation" className={styles.link}>Cancellation Options</Link>
            <Link href="/safety" className={styles.link}>Safety Information</Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} UrbanBliss, Inc. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/privacy" className={styles.link}>Privacy</Link>
            <Link href="/terms" className={styles.link}>Terms</Link>
            <Link href="/sitemap" className={styles.link}>Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
