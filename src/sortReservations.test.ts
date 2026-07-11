import { describe, expect, it } from "vitest";
import { sortReservations } from "./utils/sortReservations";

const reservations = [
  {
    id: 1,
    time: "14:00",
    customer: "A",
    service: "X",
    status: "pending" as const,
  },
  {
    id: 2,
    time: "09:30",
    customer: "B",
    service: "Y",
    status: "confirmed" as const,
  },
  {
    id: 3,
    time: "11:15",
    customer: "C",
    service: "Z",
    status: "cancelled" as const,
  },
];

describe("sortReservations", () => {
  it("sorts reservations by time ascending", () => {
    const result = sortReservations(reservations, "timeAsc");
    expect(result.map((item) => item.id)).toEqual([2, 3, 1]);
  });

  it("sorts reservations by time descending", () => {
    const result = sortReservations(reservations, "timeDesc");
    expect(result.map((item) => item.id)).toEqual([1, 3, 2]);
  });
});
