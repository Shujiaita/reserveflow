export type ReservationStatus = "pending" | "confirmed" | "cancelled";

export interface Reservation {
  id: number;
  time: string;
  customer: string;
  service: string;
  status: ReservationStatus;
}

const normalize = (value: string) => value.trim().toLowerCase();

export function filterReservations(
  reservations: Reservation[],
  query: string,
  status: ReservationStatus | "all",
) {
  const normalizedQuery = normalize(query);

  return reservations.filter((reservation) => {
    const matchesQuery =
      !normalizedQuery ||
      [reservation.customer, reservation.service, reservation.time].some(
        (value) => normalize(value).includes(normalizedQuery),
      );

    const matchesStatus = status === "all" || reservation.status === status;

    return matchesQuery && matchesStatus;
  });
}
