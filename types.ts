export interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  quote: string;
  role?: string;
  avatarUrl: string;
  rating: number;
}
