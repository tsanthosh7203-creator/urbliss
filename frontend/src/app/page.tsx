import { Suspense } from 'react';
import Hero from '@/components/Hero';
import FeaturedRentals from '@/components/FeaturedRentals';
import PreferredCities from '@/components/PreferredCities';
import PropertyFilter from '@/components/PropertyFilter';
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
  },
  {
    id: 10,
    title: 'Marine Drive Penthouse',
    location: 'Mumbai, India',
    price: 90000,
    rating: 4.9,
    imageUrl: 'https://i.pinimg.com/736x/55/7c/49/557c49b6b7a5c5553e1a0b388b1cc9b2.jpg',
    beds: 3,
    halls: 1,
    baths: 3,
    currency: '₹',
    period: ' / month',
  }
];

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function getLevenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          Math.min(
            matrix[i][j - 1] + 1, // insertion
            matrix[i - 1][j] + 1  // deletion
          )
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

const CITIES = ['chennai', 'bengaluru', 'kochi', 'coimbatore', 'palakkad', 'pollachi', 'tirupur', 'mumbai'];

function correctTypo(term: string): string {
  const t = term.toLowerCase().trim();
  if (!t) return term;

  // Synonyms and common misspellings
  if (t === 'bangalore' || t === 'banglore' || t === 'bengalooru') return 'bengaluru';
  if (t === 'madras') return 'chennai';
  if (t === 'cochin') return 'kochi';
  if (t === 'cheenai' || t === 'chenai') return 'chennai';
  if (t === 'coimbator' || t === 'covai') return 'coimbatore';
  if (t === 'palakad') return 'palakkad';
  if (t === 'polachi') return 'pollachi';
  if (t === 'tirupoor') return 'tirupur';

  // Levenshtein fuzzy distance matching
  let bestMatch = '';
  let minDistance = 3; // Allow max distance of 2 errors
  for (const city of CITIES) {
    const dist = getLevenshteinDistance(t, city);
    if (dist < minDistance) {
      minDistance = dist;
      bestMatch = city;
    }
  }
  return bestMatch ? bestMatch : term;
}

async function getProperties(location?: string, search?: string, minPrice?: string, maxPrice?: string) {
  try {
    const queryParams = new URLSearchParams();
    if (location) queryParams.set('location', location);
    if (search) queryParams.set('search', search);
    if (minPrice) queryParams.set('minPrice', minPrice);
    if (maxPrice) queryParams.set('maxPrice', maxPrice);
    
    const url = `http://127.0.0.1:5000/api/rentals?${queryParams.toString()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch from backend');
    return await res.json();
  } catch (err) {
    console.warn('Backend database is not set up yet, falling back to static data.');
    return PROPERTIES;
  }
}

export default async function Home(props: any) {
  const searchParams = await props.searchParams;
  const location = searchParams?.location as string | undefined;
  const search = searchParams?.search as string | undefined;
  const minPrice = searchParams?.minPrice as string | undefined;
  const maxPrice = searchParams?.maxPrice as string | undefined;
  let properties = await getProperties(location, search, minPrice, maxPrice);

  // Fallback static filtering if backend is offline and returned all properties
  if (properties === PROPERTIES) {
    if (location) {
      const correctedLocation = correctTypo(location).toLowerCase();
      properties = properties.filter((p: any) => 
        p.location.toLowerCase().includes(location.toLowerCase()) ||
        p.location.toLowerCase().includes(correctedLocation)
      );
    }
    if (search) {
      const term = search.toLowerCase();
      const correctedSearch = correctTypo(search).toLowerCase();
      properties = properties.filter((p: any) => 
        p.title.toLowerCase().includes(term) || 
        p.location.toLowerCase().includes(term) || 
        (p.description && p.description.toLowerCase().includes(term)) ||
        p.title.toLowerCase().includes(correctedSearch) ||
        p.location.toLowerCase().includes(correctedSearch) ||
        (p.description && p.description.toLowerCase().includes(correctedSearch))
      );
    }
    if (minPrice && !isNaN(Number(minPrice))) {
      const min = Number(minPrice);
      properties = properties.filter((p: any) => p.price >= min);
    }
    if (maxPrice && !isNaN(Number(maxPrice))) {
      const max = Number(maxPrice);
      properties = properties.filter((p: any) => p.price <= max);
    }
  }

  return (
    <>
      <Hero />
      <Suspense fallback={<div>Loading cities...</div>}>
        <PreferredCities activeLocation={location} />
      </Suspense>
      
      <section id="rentals" className={styles.section}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className={styles.title} style={{ marginBottom: 0 }}>
              {search 
                ? `Search results for "${search}"` 
                : location 
                  ? `Rentals in ${location}` 
                  : 'Featured Rentals'}
            </h2>
            <Suspense fallback={<div>Loading filters...</div>}>
              <PropertyFilter />
            </Suspense>
          </div>
          <FeaturedRentals properties={properties} />
        </div>
      </section>
    </>
  );
}
