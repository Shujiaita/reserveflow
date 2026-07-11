import type { Reservation } from "../types/reservation";
import { initialReservations } from "../data/reservations";

const STORAGE_KEY = "reserveflow-api-reservations";
const API_DELAY = 300;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const readStorage = (): Reservation[] | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Reservation[]) : null;
  } catch {
    return null;
  }
};

const writeStorage = (reservations: Reservation[]) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
  } catch {
    // ignore storage failures in mock API
  }
};

export const fetchReservations = async (): Promise<Reservation[]> => {
  const stored = readStorage();
  const reservations = stored ?? initialReservations;

  if (!stored) {
    writeStorage(reservations);
  }

  await delay(API_DELAY);
  return [...reservations];
};

export const createReservation = async (
  reservation: Omit<Reservation, "id">,
): Promise<Reservation> => {
  const current = await fetchReservations();
  const nextReservation: Reservation = {
    ...reservation,
    id: Date.now(),
  };
  const updated = [nextReservation, ...current];
  writeStorage(updated);
  await delay(API_DELAY);
  return nextReservation;
};

export const updateReservation = async (
  id: number,
  patch: Partial<Omit<Reservation, "id">>,
): Promise<Reservation> => {
  const current = await fetchReservations();
  const updated = current.map((reservation) =>
    reservation.id === id ? { ...reservation, ...patch } : reservation,
  );
  const target = updated.find((reservation) => reservation.id === id);
  if (!target) {
    throw new Error("指定された予約が見つかりませんでした。");
  }
  writeStorage(updated);
  await delay(API_DELAY);
  return target;
};

export const deleteReservation = async (id: number): Promise<number> => {
  const current = await fetchReservations();
  const updated = current.filter((reservation) => reservation.id !== id);
  writeStorage(updated);
  await delay(API_DELAY);
  return id;
};
