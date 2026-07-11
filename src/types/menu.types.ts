// src/types/menu.types.ts

export type MenuCategorie = 'Entrées' | 'Plats' | 'Desserts' | 'Boissons' | 'Cocktails';

export interface MenuItem {
  id: string;
  nom: string;
  description: string;
  prix: number; // FCFA
  categorie: MenuCategorie;
}

export interface Menu {
  nomEtablissement: string;
  items: MenuItem[];
}
