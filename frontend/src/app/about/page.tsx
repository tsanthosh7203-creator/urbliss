import Link from 'next/link';
import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={`${styles.hero} animate-fade-in`}>
        <span className={styles.heroSubtitle}>Our Story</span>
        <h1 className={styles.heroTitle}>
          Crafting Premium Living<br />
          <span className="text-gradient">Experiences</span>
        </h1>
        <p className={styles.heroDescription}>
          At UrbanBliss, we believe that travel is not just about the destination, but the spaces that shelter your memories. We curate the finest architectural masterpieces and provide elite concierge services for a truly sublime stay.
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className={styles.section}>
        <div className={styles.mvGrid}>
          <div className={styles.mvCard}>
            <div className={styles.cardIcon}>🎯</div>
            <h2 className={styles.cardTitle}>Our Mission</h2>
            <p className={styles.cardText}>
              To redefine luxury home rentals by bridging the gap between bespoke architecture, exquisite design, and flawless five-star hospitality. We hand-select each property to meet our uncompromising standards of comfort, aesthetics, and privacy.
            </p>
          </div>

          <div className={styles.mvCard}>
            <div className={styles.cardIcon}>👁️‍🗨️</div>
            <h2 className={styles.cardTitle}>Our Vision</h2>
            <p className={styles.cardText}>
              To become the global gold standard for luxury lodging, where discerning travelers find a perfect sense of belonging, and home owners trust us as guardians of their most valuable architectural investments.
            </p>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What Defines Us</h2>
        <div className={styles.pillarsGrid}>
          <div className={styles.pillarCard}>
            <div className={styles.pillarIcon}>✨</div>
            <h3 className={styles.pillarTitle}>Curated Excellence</h3>
            <p className={styles.pillarText}>
              We do not list average homes. Every villa, estate, and penthouse undergoes a rigorous multi-point curation process covering architectural integrity, unique interiors, and scenic value.
            </p>
          </div>

          <div className={styles.pillarCard}>
            <div className={styles.pillarIcon}>🛎️</div>
            <h3 className={styles.pillarTitle}>Seamless Hospitality</h3>
            <p className={styles.pillarText}>
              From personalized pre-arrival requests and keyless smartphone check-in, to 24/7 on-demand local assistance and optional private chef bookings, we handle every detail.
            </p>
          </div>

          <div className={styles.pillarCard}>
            <div className={styles.pillarIcon}>🛡️</div>
            <h3 className={styles.pillarTitle}>Verified Comfort</h3>
            <p className={styles.pillarText}>
              High-speed secure Wi-Fi, premium designer linens, spa-grade bath amenities, and top-tier security systems are standard in every single UrbanBliss home.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership / Founders */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Meet the Founders</h2>
        <div className={styles.teamGrid}>
          <div className={styles.teamCard}>
            <div className={styles.teamImageWrapper}>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                alt="Aria Chen" 
                className={styles.teamImage} 
              />
            </div>
            <div className={styles.teamInfo}>
              <h3 className={styles.teamName}>Aria Chen</h3>
              <p className={styles.teamRole}>Co-Founder & CEO</p>
              <p className={styles.teamBio}>
                A former luxury hospitality executive with 15+ years experience running premium boutique resorts across Asia and Europe.
              </p>
            </div>
          </div>

          <div className={styles.teamCard}>
            <div className={styles.teamImageWrapper}>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" 
                alt="Vikram Malhotra" 
                className={styles.teamImage} 
              />
            </div>
            <div className={styles.teamInfo}>
              <h3 className={styles.teamName}>Vikram Malhotra</h3>
              <p className={styles.teamRole}>Co-Founder & Chief Architect</p>
              <p className={styles.teamBio}>
                Award-winning interior designer and architect obsessed with creating properties that blend local heritage with contemporary luxury.
              </p>
            </div>
          </div>

          <div className={styles.teamCard}>
            <div className={styles.teamImageWrapper}>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" 
                alt="Sarah Jenkins" 
                className={styles.teamImage} 
              />
            </div>
            <div className={styles.teamInfo}>
              <h3 className={styles.teamName}>Sarah Jenkins</h3>
              <p className={styles.teamRole}>Chief Operating Officer</p>
              <p className={styles.teamBio}>
                Operations mastermind ensuring our concierge, local cleaning hosts, and verification systems function with absolute precision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>Experience the Bliss</h2>
        <p className={styles.ctaText}>
          Your next luxury escape awaits. Explore our premium collection of handpicked rental properties and discover the art of refined living.
        </p>
        <Link href="/">
          <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '12px', fontWeight: 700 }}>
            Browse Properties
          </button>
        </Link>
      </section>
    </div>
  );
}
