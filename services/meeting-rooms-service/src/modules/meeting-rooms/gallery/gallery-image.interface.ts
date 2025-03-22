import { GalleryImageCategory } from './gallery-image-category.enum.js';

export interface GalleryImage {
  image: string;
  title?: string;
  subtitle?: string;
  description?: string;
  category: GalleryImageCategory;
}
