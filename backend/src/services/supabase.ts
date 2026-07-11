import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_KEY || '';

const isMockMode = !supabaseUrl || !supabaseKey || 
  supabaseUrl.includes('YOUR_SUPABASE') || 
  supabaseUrl.includes('your_supabase');

// Mock data store
const mockDatabase: { [key: string]: any[] } = {
  properties: [
    {
      id: 2,
      title: 'Madras House',
      location: 'Chennai, India',
      price: 50000,
      rating: 5.0,
      imageUrl: '/uploads/chennai-house.jpg',
      beds: 4,
      halls: 1,
      baths: 3,
      currency: '₹',
      period: ' / month',
      description: 'A beautiful historic home in Chennai offering modern premium living spaces with rich aesthetics.',
      amenities: ['Wifi', 'Air Conditioning', 'Kitchen', 'Parking'],
      owner: { name: 'Aditya Raman', contact: 'aditya@urbanbliss.com' },
      isSold: false
    },
    {
      id: 3,
      title: 'Sun House',
      location: 'Tirupur, India',
      price: 5000,
      rating: 4.5,
      imageUrl: '/uploads/sun-house.png',
      beds: 2,
      halls: 1,
      baths: 2,
      currency: '₹',
      period: ' / month',
      description: 'Cozy and bright residential property located in Tirupur, perfect for couples or small families.',
      amenities: ['Wifi', 'Kitchen'],
      owner: { name: 'Karthik Raja', contact: 'karthik@urbanbliss.com' },
      isSold: false
    },
    {
      id: 4,
      title: 'wavy house',
      location: 'Kochi, Kerala',
      price: 8000,
      rating: 4.5,
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      beds: 3,
      halls: 1,
      baths: 2,
      currency: '₹',
      period: ' / month',
      description: 'Stunning modern architecture with wave-inspired design curves situated near the water in Kochi.',
      amenities: ['Wifi', 'Air Conditioning', 'Balcony'],
      owner: { name: 'Ananya Nair', contact: 'ananya@urbanbliss.com' },
      isSold: false
    },
    {
      id: 5,
      title: 'Staynest House',
      location: 'Palakkad, Kerala',
      price: 15000,
      rating: 4.7,
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      beds: 4,
      halls: 1,
      baths: 3,
      currency: '₹',
      period: ' / month',
      description: 'Spacious traditional Kerala style home nestled in the serene greens of Palakkad.',
      amenities: ['Wifi', 'Air Conditioning', 'Kitchen', 'Garden'],
      owner: { name: 'Ravi Menon', contact: 'ravi@urbanbliss.com' },
      isSold: false
    },
    {
      id: 6,
      title: 'staysharp',
      location: 'Coimbatore, India',
      price: 7000,
      rating: 4.6,
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      beds: 2,
      halls: 1,
      baths: 1,
      currency: '₹',
      period: ' / month',
      description: 'A minimalist apartment ideal for professionals, centrally located in the vibrant city of Coimbatore.',
      amenities: ['Wifi', 'Air Conditioning', 'Workstation'],
      owner: { name: 'Senthil Kumar', contact: 'senthil@urbanbliss.com' },
      isSold: false
    },
    {
      id: 7,
      title: 'leasepeak house',
      location: 'Pollachi, India',
      price: 10000,
      rating: 5.0,
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
      beds: 3,
      halls: 1,
      baths: 2,
      currency: '₹',
      period: ' / month',
      description: 'Surrounded by coconut groves, this scenic property in Pollachi provides an escape into nature.',
      amenities: ['Wifi', 'Kitchen', 'Parking', 'Pool'],
      owner: { name: 'Manoj Dev', contact: 'manoj@urbanbliss.com' },
      isSold: false
    },
    {
      id: 8,
      title: 'civic house',
      location: 'Chennai, India',
      price: 9500,
      rating: 4.3,
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      beds: 3,
      halls: 1,
      baths: 2,
      currency: '₹',
      period: ' / month',
      description: 'Conveniently located home in Chennai, close to public transport, shopping centers, and restaurants.',
      amenities: ['Wifi', 'Kitchen', 'Parking'],
      owner: { name: 'Vijay Shankar', contact: 'vijay@urbanbliss.com' },
      isSold: false
    },
    {
      id: 9,
      title: 'stay brick',
      location: 'Bengaluru, India',
      price: 25000,
      rating: 4.8,
      imageUrl: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=80',
      beds: 4,
      halls: 1,
      baths: 3,
      currency: '₹',
      period: ' / month',
      description: 'Charming brick facade townhouse in Bengaluru, blending industrial style with cozy furnishings.',
      amenities: ['Wifi', 'Air Conditioning', 'Kitchen', 'Gym'],
      owner: { name: 'Rahul Rao', contact: 'rahul@urbanbliss.com' },
      isSold: false
    },
    {
      id: 10,
      title: 'Marine Drive Penthouse',
      location: 'Mumbai, India',
      price: 90000,
      rating: 4.9,
      imageUrl: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80',
      beds: 3,
      halls: 1,
      baths: 3,
      currency: '₹',
      period: ' / month',
      description: 'Exclusive premium penthouse overlooking Marine Drive with breathtaking views of the Arabian Sea.',
      amenities: ['Wifi', 'Air Conditioning', 'Kitchen', 'Balcony', 'Gym'],
      owner: { name: 'Priya Sharma', contact: 'priya@urbanbliss.com' },
      isSold: false
    }
  ],
  enquiries: []
};

// Dynamically populate additionalImages from local uploads folder (showing only the 5 most recently uploaded)
export function updateRecentImages() {
  try {
    const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
    if (fs.existsSync(uploadsDir)) {
      const files = fs.readdirSync(uploadsDir);
      const imagesByPropertyId: { [key: number]: { file: string; timestamp: number }[] } = {};

      files.forEach((file) => {
        const match = file.match(/^property-(\d+)-/);
        if (match) {
          const id = parseInt(match[1], 10);
          let timestamp = 0;
          
          // Try parsing the timestamp from the filename
          const tsMatch = file.match(/^property-\d+-(\d+)-/);
          if (tsMatch) {
            timestamp = parseInt(tsMatch[1], 10);
          } else {
            try {
              const stat = fs.statSync(path.join(uploadsDir, file));
              timestamp = stat.mtimeMs;
            } catch (e) {}
          }

          if (!imagesByPropertyId[id]) {
            imagesByPropertyId[id] = [];
          }
          imagesByPropertyId[id].push({ file, timestamp });
        }
      });

      mockDatabase.properties.forEach((prop) => {
        const id = prop.id;
        if (imagesByPropertyId[id]) {
          // Sort by timestamp DESC (most recent first) to select the newest ones
          imagesByPropertyId[id].sort((a, b) => b.timestamp - a.timestamp);
          
          // Keep only the top 5 most recent uploads
          const recentItems = imagesByPropertyId[id].slice(0, 5);
          
          prop.additionalImages = recentItems.map(item => `http://localhost:5000/uploads/${item.file}`);
        } else {
          prop.additionalImages = [];
        }
      });
    }
  } catch (err) {
    console.error('Error scanning uploads folder for additional images:', err);
  }
}

// Initialize on startup
updateRecentImages();

class MockQueryBuilder {
  private table: string;
  private filters: ((item: any) => boolean)[] = [];
  private orderCol: string | null = null;
  private orderAsc: boolean = true;
  private isSingle: boolean = false;
  private updateData: any = null;
  private insertData: any[] | null = null;
  private isDelete: boolean = false;

  constructor(table: string) {
    this.table = table;
  }

  select(_columns?: string) {
    return this;
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orderCol = column;
    this.orderAsc = options?.ascending !== false;
    return this;
  }

  eq(column: string, value: any) {
    this.filters.push((item) => {
      if (typeof item[column] === 'string' && typeof value === 'string') {
        return item[column].toLowerCase() === value.toLowerCase();
      }
      return item[column] == value;
    });
    return this;
  }

  ilike(column: string, value: string) {
    const val = value.replace(/%/g, '').toLowerCase();
    this.filters.push((item) => String(item[column] || '').toLowerCase().includes(val));
    return this;
  }

  or(filterStr: string) {
    // format is "title.ilike.%search%,description.ilike.%search%"
    const conditions = filterStr.split(',');
    this.filters.push((item) => {
      return conditions.some(cond => {
        const parts = cond.split('.');
        const col = parts[0];
        const val = parts[2].replace(/%/g, '').toLowerCase();
        return String(item[col] || '').toLowerCase().includes(val);
      });
    });
    return this;
  }

  gte(column: string, value: any) {
    this.filters.push((item) => Number(item[column]) >= Number(value));
    return this;
  }

  lte(column: string, value: any) {
    this.filters.push((item) => Number(item[column]) <= Number(value));
    return this;
  }

  single() {
    this.isSingle = true;
    return this;
  }

  insert(records: any[]) {
    this.insertData = records;
    return this;
  }

  update(record: any) {
    this.updateData = record;
    return this;
  }

  delete() {
    this.isDelete = true;
    return this;
  }

  async then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any) {
    try {
      if (this.table === 'properties') {
        updateRecentImages();
      }
      let result = [...(mockDatabase[this.table] || [])];

      // Apply filters
      for (const filter of this.filters) {
        result = result.filter(filter);
      }

      // Handle operations
      if (this.insertData) {
        const newRecords = this.insertData.map((rec) => {
          const id = rec.id || Date.now() + Math.floor(Math.random() * 1000);
          const newRec = { ...rec, id, created_at: new Date().toISOString() };
          mockDatabase[this.table].push(newRec);
          return newRec;
        });
        result = newRecords;
      } else if (this.updateData) {
        const updated = result.map((item) => {
          const idx = mockDatabase[this.table].findIndex((x: any) => x.id === item.id);
          if (idx !== -1) {
            mockDatabase[this.table][idx] = { ...mockDatabase[this.table][idx], ...this.updateData };
            return mockDatabase[this.table][idx];
          }
          return item;
        });
        result = updated;
      } else if (this.isDelete) {
        result.forEach((item) => {
          const idx = mockDatabase[this.table].findIndex((x: any) => x.id === item.id);
          if (idx !== -1) {
            mockDatabase[this.table].splice(idx, 1);
          }
        });
        result = [];
      }

      // Apply ordering
      if (this.orderCol && Array.isArray(result)) {
        result.sort((a, b) => {
          const valA = a[this.orderCol!];
          const valB = b[this.orderCol!];
          if (valA < valB) return this.orderAsc ? -1 : 1;
          if (valA > valB) return this.orderAsc ? 1 : -1;
          return 0;
        });
      }

      // Handle single row
      let finalData: any = result;
      if (this.isSingle) {
        finalData = result[0] || null;
      }

      const response = { data: finalData, error: null };
      return onfulfilled ? onfulfilled(response) : response;
    } catch (err: any) {
      const response = { data: null, error: err };
      return onrejected ? onrejected(response) : response;
    }
  }
}

// Custom mock Supabase Client matching the subset of the SDK we use
const mockSupabaseClient = {
  from(table: string) {
    return new MockQueryBuilder(table);
  }
};

let supabaseClientInstance: any;

if (isMockMode) {
  console.log('🤖 Supabase URL/Key not configured. Initializing Local In-Memory Mock Database mode.');
  supabaseClientInstance = mockSupabaseClient;
} else {
  try {
    supabaseClientInstance = createClient(supabaseUrl, supabaseKey);
  } catch (err: any) {
    console.error('❌ Failed to initialize Supabase client:', err.message);
    console.log('🤖 Falling back to Local In-Memory Mock Database mode.');
    supabaseClientInstance = mockSupabaseClient;
  }
}

export const supabase = supabaseClientInstance;

