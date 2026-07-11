import { useEffect, useMemo, useState } from "react";
import type {
  Reservation,
  ReservationStatus,
  SortOrder,
} from "../types/reservation";
import { filterReservations } from "../utils/reservationUtils";
import { sortReservations } from "../utils/sortReservations";
import {
  createReservation as createReservationApi,
  deleteReservation as deleteReservationApi,
  fetchReservations as fetchReservationsApi,
  updateReservation as updateReservationApi,
} from "../api/mockReservationApi";

export const useReservations = (
  initialReservations: Reservation[],
  defaultSortOrder: SortOrder = "timeAsc",
  autoSync = true,
) => {
  const [reservations, setReservations] =
    useState<Reservation[]>(initialReservations);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ReservationStatus | "all">(
    "all",
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>(defaultSortOrder);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    customer: "",
    service: "カウンセリング",
    time: "09:00",
    status: "pending" as ReservationStatus,
    notes: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadReservations = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchReservationsApi();
        if (active) {
          setReservations(data);
        }
      } catch {
        if (active) {
          setError("予約データの取得に失敗しました。もう一度お試しください。");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadReservations();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setSortOrder(defaultSortOrder);
  }, [defaultSortOrder]);

  useEffect(() => {
    if (!notification) {
      return;
    }

    const timer = window.setTimeout(() => {
      setNotification(null);
    }, 5000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [notification]);

  const filteredReservations = useMemo(() => {
    const filtered = filterReservations(reservations, query, statusFilter);
    return sortReservations(filtered, sortOrder);
  }, [reservations, query, statusFilter, sortOrder]);

  const summary = {
    total: reservations.length,
    pending: reservations.filter((item) => item.status === "pending").length,
    confirmed: reservations.filter((item) => item.status === "confirmed")
      .length,
    cancelled: reservations.filter((item) => item.status === "cancelled")
      .length,
  };

  const updateStatus = async (id: number, nextStatus: ReservationStatus) => {
    setLoading(true);
    setError(null);

    try {
      if (autoSync) {
        await updateReservationApi(id, { status: nextStatus });
      }
      setReservations((current) =>
        current.map((reservation) =>
          reservation.id === id
            ? { ...reservation, status: nextStatus }
            : reservation,
        ),
      );
    } catch {
      setError("ステータスの更新に失敗しました。再度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const deleteReservation = async (id: number) => {
    setLoading(true);
    setError(null);

    try {
      if (autoSync) {
        await deleteReservationApi(id);
      }
      setReservations((current) =>
        current.filter((reservation) => reservation.id !== id),
      );

      if (editingId === id) {
        setEditingId(null);
        setForm({
          customer: "",
          service: "カウンセリング",
          time: "09:00",
          status: "pending",
          notes: "",
        });
      }
    } catch {
      setError("予約の削除に失敗しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (reservation: Reservation) => {
    setEditingId(reservation.id);
    setForm({
      customer: reservation.customer,
      service: reservation.service,
      time: reservation.time,
      status: reservation.status,
      notes: reservation.notes ?? "",
    });
    setNotification(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setForm({
      customer: "",
      service: "カウンセリング",
      time: "09:00",
      status: "pending",
      notes: "",
    });
    setNotification(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.customer || !form.service || !form.time) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (editingId !== null) {
        if (autoSync) {
          await updateReservationApi(editingId, form);
        }
        setReservations((current) =>
          current.map((reservation) =>
            reservation.id === editingId
              ? { ...reservation, ...form }
              : reservation,
          ),
        );
        setEditingId(null);
        setNotification(
          "予約が更新されました。リマインダー設定を確認してください。",
        );
      } else {
        const created = autoSync
          ? await createReservationApi(form)
          : { id: Date.now(), ...form };
        setReservations((current) => [created, ...current]);
        setNotification(
          "予約が作成されました。予約日の前日にリマインダーをお送りします。",
        );
      }

      setForm({
        customer: "",
        service: "カウンセリング",
        time: "09:00",
        status: "pending",
        notes: "",
      });
    } catch {
      setError("予約の保存に失敗しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return {
    reservations,
    query,
    statusFilter,
    sortOrder,
    editingId,
    form,
    filteredReservations,
    summary,
    loading,
    error,
    notification,
    setQuery,
    setStatusFilter,
    setSortOrder,
    handleFormChange,
    handleSubmit,
    updateStatus,
    deleteReservation,
    startEditing,
    cancelEditing,
  };
};
