import { GalleryImageCategory } from './gallery-image-category.enum.js';

export interface GalleryImage {
  image: string;

  category: GalleryImageCategory;
}
