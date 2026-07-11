import type { Reservation, SortOrder } from "../types/reservation";

const parseTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export function sortReservations(
  reservations: Reservation[],
  sortOrder: SortOrder,
) {
  return [...reservations].sort((a, b) => {
    const aMinutes = parseTime(a.time);
    const bMinutes = parseTime(b.time);

    if (sortOrder === "timeAsc") {
      return aMinutes - bMinutes;
    }

    return bMinutes - aMinutes;
  });
}
