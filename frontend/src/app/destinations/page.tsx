import Link from 'next/link';
import styles from './page.module.css';

interface Destination {
  name: string;
  state: string;
  image: string;
  propertiesCount: number;
}

const DESTINATIONS: Destination[] = [
  {
    name: 'Chennai',
    state: 'Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 2,
  },
  {
    name: 'Bengaluru',
    state: 'Karnataka',
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 1,
  },
  {
    name: 'Kochi',
    state: 'Kerala',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 1,
  },
  {
    name: 'Coimbatore',
    state: 'Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 1,
  },
  {
    name: 'Palakkad',
    state: 'Kerala',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 1,
  },
  {
    name: 'Pollachi',
    state: 'Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 1,
  },
];

export default function DestinationsPage() {
  return (
    <div className={styles.container}>
      {/* Header section */}
      <section className={styles.header}>
        <span className={styles.subtitle}>Explore Places</span>
        <h1 className={styles.title}>
          Discover Our Premium<br />
          <span className="text-gradient">Destinations</span>
        </h1>
        <p className={styles.description}>
          Browse curated retreats and city spaces across Southern India’s most gorgeous locations. Click on any city to instantly view all matching properties.
        </p>
      </section>

      {/* Grid of destinations */}
      <section className={styles.grid}>
        {DESTINATIONS.map((dest) => (
          <Link
            key={dest.name}
            href={`/?location=${encodeURIComponent(dest.name)}#rentals`}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
              <img
                src={dest.image}
                alt={`${dest.name}, ${dest.state}`}
                className={styles.image}
              />
            </div>
            <div className={styles.overlay}>
              <div className={styles.cardContent}>
                <span className={styles.destState}>{dest.state}</span>
                <h3 className={styles.destTitle}>{dest.name}</h3>
                <div className={styles.destStats}>
                  <span className={styles.statsIcon}>🏠</span>
                  <span>{dest.propertiesCount} {dest.propertiesCount === 1 ? 'Property' : 'Properties'} Available</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Call to Action */}
      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>Not Sure Where to Go?</h2>
        <p className={styles.ctaText}>
          Let us help you find the perfect luxury accommodation tailored to your holiday plans. Browse all properties or contact our concierge support.
        </p>
        <Link href="/">
          <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '12px', fontWeight: 700 }}>
            Show All Rentals
          </button>
        </Link>
      </section>
    </div>
  );
}
