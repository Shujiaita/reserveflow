export type ReservationStatus = "pending" | "confirmed" | "cancelled";
export type SortOrder = "timeAsc" | "timeDesc";

export interface Reservation {
  id: number;
  time: string;
  customer: string;
  service: string;
  status: ReservationStatus;
  notes?: string;
}
