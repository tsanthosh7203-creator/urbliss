'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PropertyCard from '@/components/PropertyCard';
import PropertyDetailsModal from '@/components/PropertyDetailsModal';
import styles from './page.module.css';

// Fallback static data in case backend is offline
const PROPERTIES = [
  {
    id: 2,
    title: 'Madras House',
    location: 'Chennai, India',
    price: 50000,
    rating: 5.0,
    imageUrl: '/chennai-house.jpg',
    beds: 4,
    halls: 1,
    baths: 3,
    currency: '₹',
    period: ' / month',
  },
  {
    id: 3,
    title: 'Sun House',
    location: 'Tirupur, India',
    price: 5000,
    rating: 4.5,
    imageUrl: 'https://i.pinimg.com/736x/c6/dc/c2/c6dcc2f4bae3a00b749cb928d3fa3925.jpg',
    beds: 2,
    halls: 1,
    baths: 2,
    currency: '₹',
    period: ' / month',
  },
  {
    id: 4,
    title: 'wavy house',
    location: 'Kochi, Kerala',
    price: 8000,
    rating: 4.5,
    imageUrl: 'https://i.pinimg.com/736x/9f/2c/ce/9f2cce1d793944f460871a0ea41762d5.jpg',
    beds: 3,
    halls: 1,
    baths: 2,
    currency: '₹',
    period: ' / month',
  },
  {
    id: 5,
    title: 'Staynest House',
    location: 'Palakkad, Kerala',
    price: 15000,
    rating: 4.7,
    imageUrl: 'https://i.pinimg.com/736x/0b/3e/95/0b3e958c3a47f5ebf58e40ca284c1ce4.jpg',
    beds: 4,
    halls: 1,
    baths: 3,
    currency: '₹',
    period: ' / month',
  },
  {
    id: 6,
    title: 'staysharp',
    location: 'Coimbatore, India',
    price: 7000,
    rating: 4.6,
    imageUrl: 'https://i.pinimg.com/736x/26/7a/b4/267ab405de9154b71a5c547803b57f4a.jpg',
    beds: 2,
    halls: 1,
    baths: 1,
    currency: '₹',
    period: ' / month',
  },
  {
    id: 7,
    title: 'leasepeak house',
    location: 'Pollachi, India',
    price: 10000,
    rating: 5.0,
    imageUrl: 'https://i.pinimg.com/736x/d0/0c/d1/d00cd1303b8e3ea9a5cc2a7860a80a71.jpg',
    beds: 3,
    halls: 1,
    baths: 2,
    currency: '₹',
    period: ' / month',
  },
  {
    id: 8,
    title: 'civic house',
    location: 'Chennai, India',
    price: 9500,
    rating: 4.3,
    imageUrl: 'https://i.pinimg.com/736x/b7/15/d7/b715d72314abaa49be3cf8880459d3f3.jpg',
    beds: 3,
    halls: 1,
    baths: 2,
    currency: '₹',
    period: ' / month',
  },
  {
    id: 9,
    title: 'stay brick',
    location: 'Bengaluru, India',
    price: 25000,
    rating: 4.8,
    imageUrl: 'https://i.pinimg.com/736x/1b/0a/67/1b0a6761fa2e659dd6f1aa5494fd25e7.jpg',
    beds: 4,
    halls: 1,
    baths: 3,
    currency: '₹',
    period: ' / month',
  }
];

export default function WishlistPage() {
  const [wishlistProperties, setWishlistProperties] = useState<any[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWishlist() {
      const savedWishlistIds: number[] = JSON.parse(localStorage.getItem('wishlist') || '[]');

      if (savedWishlistIds.length === 0) {
        setWishlistProperties([]);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/rentals');
        if (!res.ok) throw new Error('API server down');
        const data = await res.json();
        const filtered = data.filter((p: any) => savedWishlistIds.includes(p.id));
        setWishlistProperties(filtered);
      } catch (err) {
        console.warn('Falling back to static PROPERTIES list for wishlist filtering:', err);
        const filtered = PROPERTIES.filter((p: any) => savedWishlistIds.includes(p.id));
        setWishlistProperties(filtered);
      } finally {
        setLoading(false);
      }
    }

    loadWishlist();
  }, []);

  const handleWishlistToggle = (id: number, wishlisted: boolean) => {
    if (!wishlisted) {
      setWishlistProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className={styles.container}>
      <div className="container">
        <h1 className={styles.title}>My Wishlist</h1>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', fontSize: '1.2rem', color: '#71717a' }}>
            Loading properties...
          </div>
        ) : wishlistProperties.length > 0 ? (
          <div className={styles.grid}>
            {wishlistProperties.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                title={property.title}
                location={property.location}
                price={property.price}
                rating={property.rating}
                imageUrl={property.imageUrl}
                beds={property.beds}
                baths={property.baths}
                halls={property.halls}
                currency={property.currency}
                period={property.period}
                onClick={() => setSelectedProperty(property)}
                onWishlistToggle={handleWishlistToggle}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>♥</span>
            <h2 className={styles.emptyTitle}>Your wishlist is empty</h2>
            <p className={styles.emptyText}>
              Explore our premium home rentals and save your favorites to your wishlist to view them here.
            </p>
            <Link href="/#rentals">
              <button className={styles.exploreBtn}>Explore Rentals</button>
            </Link>
          </div>
        )}
      </div>

      <PropertyDetailsModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
