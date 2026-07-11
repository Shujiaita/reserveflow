import type { Reservation, ReservationStatus } from "../types/reservation";

interface ReservationListProps {
  reservations: readonly Reservation[];
  statusLabels: Record<ReservationStatus, string>;
  onStatusChange: (id: number, nextStatus: ReservationStatus) => void;
  onDelete: (id: number) => void;
  onEdit: (reservation: Reservation) => void;
}

const ReservationList = ({
  reservations,
  statusLabels,
  onStatusChange,
  onDelete,
  onEdit,
}: ReservationListProps) => {
  return (
    <div className="reservation-list">
      {reservations.map((reservation) => (
        <article className="reservation-card" key={reservation.id}>
          <div className="reservation-main">
            <div className="time-badge">{reservation.time}</div>
            <div>
              <h3>{reservation.customer}</h3>
              <p>{reservation.service}</p>
              {reservation.notes ? (
                <p className="reservation-notes">{reservation.notes}</p>
              ) : null}
            </div>
          </div>

          <div className="reservation-actions">
            <span className={`status-pill ${reservation.status}`}>
              {statusLabels[reservation.status]}
            </span>
            <div className="action-buttons">
              <button
                type="button"
                onClick={() => onStatusChange(reservation.id, "pending")}
              >
                未対応
              </button>
              <button
                type="button"
                onClick={() => onStatusChange(reservation.id, "confirmed")}
              >
                確定
              </button>
              <button
                type="button"
                onClick={() => onStatusChange(reservation.id, "cancelled")}
              >
                キャンセル
              </button>
              <button type="button" onClick={() => onEdit(reservation)}>
                編集
              </button>
              <button
                type="button"
                className="delete-btn"
                onClick={() => onDelete(reservation.id)}
              >
                削除
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ReservationList;
