// src/services/clientService.ts
import { Client } from '../types/client.types';
import { mockClients } from '../data/mockClients';

const STORAGE_KEY = 'buur_sine_clients';

function loadClients(): Client[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as Client[];
    } catch {
      // données corrompues -> on repart des mock data
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockClients));
  return mockClients;
}

function saveClients(clients: Client[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
}

export function getClients(): Client[] {
  return loadClients();
}

export function getClientById(id: string): Client | undefined {
  return loadClients().find((c) => c.id === id);
}

export function addClient(client: Omit<Client, 'id' | 'historique'>): Client[] {
  const nouveauClient: Client = {
    ...client,
    id: `c_${Date.now()}`,
    historique: [],
  };
  const clients = [...loadClients(), nouveauClient];
  saveClients(clients);
  return clients;
}

export function updateClient(id: string, updates: Partial<Client>): Client[] {
  const clients = loadClients().map((c) => (c.id === id ? { ...c, ...updates } : c));
  saveClients(clients);
  return clients;
}

export function deleteClient(id: string): Client[] {
  const clients = loadClients().filter((c) => c.id !== id);
  saveClients(clients);
  return clients;
}
