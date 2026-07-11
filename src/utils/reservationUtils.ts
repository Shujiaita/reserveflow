import type { Reservation, ReservationStatus } from "../types/reservation";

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
      [
        reservation.customer,
        reservation.service,
        reservation.time,
        reservation.notes ?? "",
      ].some((value) => normalize(value).includes(normalizedQuery));

    const matchesStatus = status === "all" || reservation.status === status;

    return matchesQuery && matchesStatus;
  });
}
