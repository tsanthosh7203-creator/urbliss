export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  rating: number;
  imageUrl: string;
  additionalImages?: string[];
  beds: number;
  halls: number;
  baths: number;
  currency: string;
  period: string;
  description: string;
  amenities: string[];
  owner: {
    name: string;
    contact: string;
    avatar?: string;
  };
  createdAt: string;
}

export interface Enquiry {
  id: number;
  propertyName: string;
  guestName: string;
  email?: string;
  contact?: string;
  numPersons?: number;
  checkIn?: string;
  checkOut?: string;
  proof?: string;
  dates: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  price: string;
}
