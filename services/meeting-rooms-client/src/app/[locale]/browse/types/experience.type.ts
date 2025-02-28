export type ExperienceType = {
  name: string;
  image: string;
  description: string;
  price: number;
  currency: string;
  priceType: 'per-person' | 'per-day';
  availability: 'half-day' | 'full-day' | 'both';
};
