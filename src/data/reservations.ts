import type { Reservation } from "../types/reservation";

export const initialReservations: Reservation[] = [
  {
    id: 1,
    time: "10:00",
    customer: "山田 太郎",
    service: "カウンセリング",
    status: "pending",
    notes: "初回相談。フォーム送付予定。",
  },
  {
    id: 2,
    time: "13:30",
    customer: "佐藤 花子",
    service: "美容施術",
    status: "confirmed",
    notes: "リピート顧客。前回と同じメニュー。",
  },
  {
    id: 3,
    time: "16:00",
    customer: "鈴木 次郎",
    service: "相談予約",
    status: "cancelled",
    notes: "体調不良でキャンセル。再調整予定。",
  },
];
