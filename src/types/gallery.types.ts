// src/types/gallery.types.ts

export type GalleryCategorie = 'Chambres' | 'Restaurant & Bar' | 'Activités' | 'Extérieur';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  categorie: GalleryCategorie;
}
