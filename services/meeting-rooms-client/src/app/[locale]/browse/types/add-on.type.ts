export type AddOnType = {
  name: string;
  image: string;
  description: string;
  price: number;
  currency: string;
  priceType: 'per-person' | 'per-space';
  availability: 'half-day' | 'full-day' | 'both';
};
