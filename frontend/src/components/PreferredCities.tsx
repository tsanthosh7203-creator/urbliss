'use client';

import Link from 'next/link';
import styles from './PreferredCities.module.css';

const CITIES = [
  {
    name: 'Chennai',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    count: '2+ Properties'
  },
  {
    name: 'Bengaluru',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=80',
    count: '1+ Property'
  },
  {
    name: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80',
    count: '1+ Property'
  },
  {
    name: 'Kochi',
    image: 'https://images.unsplash.com/photo-1512757776214-26d36777b513?auto=format&fit=crop&w=600&q=80',
    count: '1+ Property'
  },
  {
    name: 'Coimbatore',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    count: '1+ Property'
  },
  {
    name: 'Tirupur',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    count: '1+ Property'
  }
];

interface PreferredCitiesProps {
  activeLocation?: string;
}

export default function PreferredCities({ activeLocation }: PreferredCitiesProps) {
  const currentActive = activeLocation?.toLowerCase() || '';

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>Find Your Property in Your Preferred City</h2>
        
        <div className={styles.grid}>
          {CITIES.map((city) => {
            const isActive = currentActive === city.name.toLowerCase();
            return (
              <Link 
                key={city.name} 
                href={isActive ? '/' : `/?location=${encodeURIComponent(city.name)}#rentals`}
                className={`${styles.cityCard} ${isActive ? styles.cityCardActive : ''}`}
              >
                <div className={styles.imageContainer}>
                  <img src={city.image} alt={city.name} className={styles.image} />
                </div>
                <div className={styles.name}>{city.name}</div>
                <div className={styles.count}>{city.count}</div>
              </Link>
            );
          })}
        </div>

        {activeLocation && (
          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link href="/" className={styles.clearBtn}>
              Show All Cities
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
