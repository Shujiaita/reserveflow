import type { FormEvent } from "react";
import ReservationForm from "../components/ReservationForm";
import type { ReservationStatus } from "../types/reservation";

interface NewReservationPageProps {
  form: {
    customer: string;
    service: string;
    time: string;
    status: ReservationStatus;
    notes: string;
  };
  editMode: boolean;
  loading: boolean;
  error: string | null;
  notification: string | null;
  onChange: (
    field: keyof NewReservationPageProps["form"],
    value: string,
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

const NewReservationPage = ({
  form,
  editMode,
  loading,
  error,
  onChange,
  onSubmit,
  onCancel,
  notification,
}: NewReservationPageProps) => {
  return (
    <div className="new-reservation-page">
      <section className="panel">
        <div className="section-heading">
          <p className="eyebrow">{editMode ? "予約編集" : "予約追加"}</p>
          <h2>{editMode ? "既存予約を更新" : "新しい予約を作成"}</h2>
        </div>

        {error ? <div className="status-banner error">{error}</div> : null}
        {notification ? (
          <div className="status-banner">{notification}</div>
        ) : null}
        {loading ? (
          <div className="status-banner">
            APIと同期中です。しばらくお待ちください。
          </div>
        ) : null}

        <p className="description">
          {editMode
            ? "編集内容はAPIに保存されます。変更を確定するには保存ボタンを押してください。"
            : "お客様の情報を入力して、予約を追加してください。"}
        </p>

        <ReservationForm
          form={form}
          editMode={editMode}
          disabled={loading}
          onChange={onChange}
          onSubmit={onSubmit}
          onCancel={onCancel}
        />
      </section>
    </div>
  );
};

export default NewReservationPage;
