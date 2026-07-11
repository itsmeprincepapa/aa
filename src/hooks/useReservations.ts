// src/hooks/useReservations.ts
import { useState, useEffect, useCallback } from 'react';
import { Reservation, ReservationFormData } from '../types/reservation.types';
import * as reservationService from '../services/reservationService';

export function useReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  const refresh = useCallback(() => {
    setReservations(reservationService.getReservations());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const soumettreReservation = (formData: ReservationFormData): string => {
    const { reservations: nouvellesReservations, reference } = reservationService.addReservation(formData);
    setReservations(nouvellesReservations);
    return reference;
  };

  const accepter = (id: string): void => {
    setReservations(reservationService.accepterReservation(id));
  };

  const refuser = (id: string): void => {
    setReservations(reservationService.refuserReservation(id));
  };

  const faireCheckIn = (id: string): void => {
    setReservations(reservationService.checkIn(id));
  };

  const faireCheckOut = (id: string): void => {
    setReservations(reservationService.checkOut(id));
  };

  return { reservations, soumettreReservation, accepter, refuser, faireCheckIn, faireCheckOut, refresh };
}
