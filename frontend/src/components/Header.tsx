'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Get current email from localStorage
    const email = localStorage.getItem('userEmail');
    if (email) {
      setUserEmail(email);
    }

    // Support fallback in case they logged in via GET parameters
    const params = new URLSearchParams(window.location.search);
    const queryEmail = params.get('email');
    if (queryEmail) {
      localStorage.setItem('userEmail', queryEmail);
      setUserEmail(queryEmail);

      // Clean up URL parameters
      const url = new URL(window.location.href);
      url.searchParams.delete('email');
      url.searchParams.delete('password');
      window.history.replaceState({}, '', url.pathname + url.search);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    setUserEmail(null);
    router.push('/');
    router.refresh();
  };

  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <div className={styles.logo}>
          <Link href="/">
            <span className="text-gradient" style={{ cursor: 'pointer' }}>UrbanBliss</span>
          </Link>
        </div>
        
        <nav className={styles.links}>
          <a href="/" className={styles.link}>
            Home
          </a>
          <Link href="/#rentals" className={styles.link}>
            Rentals
          </Link>
          <Link href="/destinations" className={styles.link}>
            Destinations
          </Link>
          <Link href="/about" className={styles.link}>
            About Us
          </Link>
        </nav>

        <div className={styles.actions} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/wishlist">
            <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ef4444' }}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              Wishlist
            </button>
          </Link>

          {userEmail ? (
            <button 
              className="btn btn-secondary" 
              style={{ color: 'red', fontWeight: 900 }}
              onClick={handleLogout}
            >
              Log Out
            </button>
          ) : (
            <Link href="/login">
              <button className="btn btn-secondary" style={{ color: 'red', fontWeight: 900 }}>Log In</button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
