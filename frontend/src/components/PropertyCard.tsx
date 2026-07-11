'use client';
import { useState, useEffect } from 'react';
import styles from './PropertyCard.module.css';

interface PropertyCardProps {
  id: number;
  title: string;
  location: string;
  price: number;
  rating: number;
  imageUrl: string;
  beds: number;
  baths: number;
  halls?: number;
  period?: string;
  currency?: string;
  onClick?: () => void;
  onWishlistToggle?: (id: number, wishlisted: boolean) => void;
  isSold?: boolean;
}

export default function PropertyCard({
  id,
  title,
  location,
  price,
  rating,
  imageUrl,
  beds,
  baths,
  halls,
  period = ' / night',
  currency = '$',
  isSold = false,
  onClick,
  onWishlistToggle,
}: PropertyCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsWishlisted(wishlist.includes(id));
  }, [id]);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    let newWishlist;
    const nextWishlisted = !isWishlisted;
    if (isWishlisted) {
      newWishlist = wishlist.filter((itemId: number) => itemId !== id);
    } else {
      newWishlist = [...wishlist, id];
    }
    localStorage.setItem('wishlist', JSON.stringify(newWishlist));
    setIsWishlisted(nextWishlisted);
    if (onWishlistToggle) {
      onWishlistToggle(id, nextWishlisted);
    }
  };

  return (
    <div className={`glass-card ${styles.card}`} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className={styles.imageWrapper}>
        <img
          src={imageUrl}
          alt={title}
          className={styles.image}
        />
        <button 
          className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`}
          onClick={toggleWishlist}
          aria-label="Add to wishlist"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill={isWishlisted ? "currentColor" : "rgba(0, 0, 0, 0.4)"} 
            stroke={isWishlisted ? "currentColor" : "white"} 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        {isSold && (
          <div className={styles.soldBadge}>SOLD OUT</div>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <div className={styles.rating}>
            <span className={styles.star}>★</span>
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>
        <div className={styles.location}>{location}</div>
        
        <div className={styles.details}>
          <span>{beds} Beds</span>
          {halls !== undefined && (
            <>
              <span>•</span>
              <span>{halls} Hall{halls > 1 ? 's' : ''}</span>
            </>
          )}
          <span>•</span>
          <span>{baths} Baths</span>
        </div>

        <div className={styles.footer}>
          <div>
            <span className={styles.price}>{currency}{price.toLocaleString()}</span>
            <span className={styles.period}>{period}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
