import { describe, expect, it } from "vitest";
import { filterReservations } from "./reservationUtils";

const reservations = [
  {
    id: 1,
    time: "10:00",
    customer: "山田 太郎",
    service: "カウンセリング",
    status: "pending" as const,
  },
  {
    id: 2,
    time: "13:30",
    customer: "佐藤 花子",
    service: "美容施術",
    status: "confirmed" as const,
  },
  {
    id: 3,
    time: "16:00",
    customer: "鈴木 次郎",
    service: "相談予約",
    status: "cancelled" as const,
  },
];

describe("filterReservations", () => {
  it("returns matching reservations for the selected search and status", () => {
    const result = filterReservations(reservations, "山田", "pending");

    expect(result).toEqual([reservations[0]]);
  });

  it("returns all reservations when no filters are applied", () => {
    const result = filterReservations(reservations, "", "all");

    expect(result).toHaveLength(3);
  });
});
