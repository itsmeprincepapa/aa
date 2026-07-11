// src/types/review.types.ts

export interface Review {
  id: string;
  nom: string;
  pays?: string;
  note: number; // 1 à 5
  commentaire: string;
  date: string; // ex: "Juin 2026"
}
