import ReservationList from "../components/ReservationList";
import type {
  Reservation,
  ReservationStatus,
  SortOrder,
} from "../types/reservation";

const buildCsv = (reservations: readonly Reservation[]) => {
  const header = ["id", "時間", "お客様", "サービス", "ステータス", "備考"];
  const escape = (value: string | number) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const rows = reservations.map((reservation) => [
    reservation.id,
    reservation.time,
    reservation.customer,
    reservation.service,
    reservation.status,
    reservation.notes ?? "",
  ]);

  return [header, ...rows]
    .map((row) => row.map((cell) => escape(cell)).join(","))
    .join("\n");
};

const downloadCsv = (reservations: readonly Reservation[]) => {
  const csv = buildCsv(reservations);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `reserveflow-reservations-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

interface DashboardPageProps {
  summary: {
    total: number;
    pending: number;
    confirmed: number;
    cancelled: number;
  };
  query: string;
  statusFilter: ReservationStatus | "all";
  sortOrder: SortOrder;
  filteredReservations: readonly Reservation[];
  statusLabels: Record<ReservationStatus, string>;
  loading: boolean;
  error: string | null;
  setQuery: (value: string) => void;
  setStatusFilter: (value: ReservationStatus | "all") => void;
  setSortOrder: (value: SortOrder) => void;
  updateStatus: (id: number, nextStatus: ReservationStatus) => void;
  deleteReservation: (id: number) => void;
  startEditing: (reservation: Reservation) => void;
}

const DashboardPage = ({
  summary,
  query,
  statusFilter,
  sortOrder,
  filteredReservations,
  statusLabels,
  loading,
  error,
  setQuery,
  setStatusFilter,
  setSortOrder,
  updateStatus,
  deleteReservation,
  startEditing,
}: DashboardPageProps) => {
  return (
    <div className="dashboard-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <h1>予約の全体像をすばやく把握</h1>
          <p className="description">
            ダッシュボードで予約数・対応状況・最新の予約を一覧できます。
          </p>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <span>合計予約</span>
            <strong>{summary.total}</strong>
          </div>
          <div className="summary-card">
            <span>未対応</span>
            <strong>{summary.pending}</strong>
          </div>
          <div className="summary-card">
            <span>確定</span>
            <strong>{summary.confirmed}</strong>
          </div>
          <div className="summary-card">
            <span>キャンセル</span>
            <strong>{summary.cancelled}</strong>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <p className="eyebrow">予約一覧</p>
          <h2>現在の予約を管理</h2>
        </div>

        {error ? <div className="status-banner error">{error}</div> : null}
        {loading ? (
          <div className="status-banner">予約データを読み込み中です...</div>
        ) : null}

        <div className="status-tabs">
          {[
            { key: "all", label: "すべて", count: summary.total },
            { key: "pending", label: "未対応", count: summary.pending },
            { key: "confirmed", label: "確定", count: summary.confirmed },
            { key: "cancelled", label: "キャンセル", count: summary.cancelled },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              className={`status-tab ${statusFilter === item.key ? "active" : ""}`}
              onClick={() =>
                setStatusFilter(item.key as ReservationStatus | "all")
              }
            >
              {item.label} ({item.count})
            </button>
          ))}
        </div>

        <div className="toolbar">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="名前・サービス・備考で検索"
          />
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value as SortOrder)}
          >
            <option value="timeAsc">時間順（昇順）</option>
            <option value="timeDesc">時間順（降順）</option>
          </select>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => downloadCsv(filteredReservations)}
          >
            CSVエクスポート
          </button>
        </div>

        {filteredReservations.length === 0 && !loading ? (
          <div className="status-banner">該当する予約がありません。</div>
        ) : null}

        <ReservationList
          reservations={filteredReservations}
          statusLabels={statusLabels}
          onStatusChange={updateStatus}
          onDelete={deleteReservation}
          onEdit={startEditing}
        />
      </section>
    </div>
  );
};

export default DashboardPage;
