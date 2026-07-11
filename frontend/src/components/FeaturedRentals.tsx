'use client';

import { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard';
import PropertyDetailsModal from './PropertyDetailsModal';

interface FeaturedRentalsProps {
  properties: any[];
}

export default function FeaturedRentals({ properties }: FeaturedRentalsProps) {
  const [selectedProperty, setSelectedProperty] = useState<any | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('search') || params.get('location')) {
      const rentalsSection = document.getElementById('rentals');
      if (rentalsSection) {
        // Use requestAnimationFrame/setTimeout to ensure the DOM is fully rendered before scrolling
        setTimeout(() => {
          rentalsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-4">
        {properties.map((property) => (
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
            isSold={property.isSold}
            onClick={() => setSelectedProperty(property)}
          />
        ))}
      </div>

      <PropertyDetailsModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
}
