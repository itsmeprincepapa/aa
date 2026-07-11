// src/types/client.types.ts

export interface SejourHistorique {
  reservationId: string;
  dateArrivee: string;
  dateDepart: string;
  montant: number;
}

export interface Client {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  historique: SejourHistorique[];
}
