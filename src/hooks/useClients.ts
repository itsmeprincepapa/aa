// src/hooks/useClients.ts
import { useState, useEffect, useCallback } from 'react';
import { Client } from '../types/client.types';
import * as clientService from '../services/clientService';

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);

  const refresh = useCallback(() => {
    setClients(clientService.getClients());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addClient = (client: Omit<Client, 'id' | 'historique'>): void => {
    setClients(clientService.addClient(client));
  };

  const updateClient = (id: string, updates: Partial<Client>): void => {
    setClients(clientService.updateClient(id, updates));
  };

  const deleteClient = (id: string): void => {
    setClients(clientService.deleteClient(id));
  };

  return { clients, addClient, updateClient, deleteClient, refresh };
}
