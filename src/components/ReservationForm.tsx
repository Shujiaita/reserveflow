import type { FormEvent } from "react";
import type { ReservationStatus } from "../types/reservation";

const serviceOptions = [
  "カウンセリング",
  "美容施術",
  "相談予約",
  "メンテナンス",
  "体験セッション",
];

const timeOptions = [
  "09:00",
  "10:30",
  "12:00",
  "13:30",
  "15:00",
  "16:30",
  "18:00",
];

interface ReservationFormProps {
  form: {
    customer: string;
    service: string;
    time: string;
    status: ReservationStatus;
    notes: string;
  };
  editMode?: boolean;
  disabled?: boolean;
  onChange: (field: keyof ReservationFormProps["form"], value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel?: () => void;
}

const ReservationForm = ({
  form,
  editMode = false,
  disabled = false,
  onChange,
  onSubmit,
  onCancel,
}: ReservationFormProps) => {
  return (
    <form className="reservation-form" onSubmit={onSubmit}>
      <label>
        お客様名
        <input
          value={form.customer}
          disabled={disabled}
          onChange={(event) => onChange("customer", event.target.value)}
          placeholder="山田 太郎"
        />
      </label>
      <label>
        サービス内容
        <select
          value={form.service}
          disabled={disabled}
          onChange={(event) => onChange("service", event.target.value)}
        >
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        時間
        <select
          value={form.time}
          disabled={disabled}
          onChange={(event) => onChange("time", event.target.value)}
        >
          <option value="">選択してください</option>
          {timeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="full-width">
        備考
        <textarea
          value={form.notes}
          disabled={disabled}
          onChange={(event) => onChange("notes", event.target.value)}
          placeholder="必要な連絡事項や注意点を入力"
          rows={4}
        />
      </label>
      <label>
        ステータス
        <select
          value={form.status}
          disabled={disabled}
          onChange={(event) => onChange("status", event.target.value)}
        >
          <option value="pending">未対応</option>
          <option value="confirmed">確定</option>
          <option value="cancelled">キャンセル</option>
        </select>
      </label>
      <div className="form-actions">
        <button className="primary-btn" type="submit" disabled={disabled}>
          {editMode ? "変更を保存" : "予約を追加"}
        </button>
        {editMode && onCancel ? (
          <button
            className="delete-btn"
            type="button"
            onClick={onCancel}
            disabled={disabled}
          >
            編集をキャンセル
          </button>
        ) : null}
      </div>
    </form>
  );
};

export default ReservationForm;
