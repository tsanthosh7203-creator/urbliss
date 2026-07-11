'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      localStorage.setItem('userEmail', email);
      router.push('/');
      router.refresh();
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <div style={{ marginBottom: '1.5rem' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 800 }}>UrbanBliss</span>
          </Link>
        </div>
        
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.subtitle}>Please enter your details to sign in.</p>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input} 
              placeholder="Enter your email" 
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input} 
              placeholder="••••••••" 
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#52525b', cursor: 'pointer' }}>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className={styles.link}>Forgot password?</a>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Sign In
          </button>
        </form>

        <div className={styles.divider}>or</div>

        <button 
          style={{ 
            width: '100%', 
            padding: '0.85rem', 
            background: 'white', 
            border: '1px solid #e4e4e7', 
            borderRadius: '10px',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            color: '#3f3f46'
          }}
        >
          <img src="https://www.google.com/favicon.ico" width="20" height="20" alt="Google" />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}
