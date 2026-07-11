import type { SortOrder } from "../types/reservation";
import type { AppSettings } from "../hooks/useAppSettings";

interface SettingsPageProps {
  settings: AppSettings;
  onDefaultSortOrderChange: (value: SortOrder) => void;
  onAutoSyncChange: (value: boolean) => void;
  onThemeChange: (value: "light" | "dark") => void;
}

const SettingsPage = ({
  settings,
  onDefaultSortOrderChange,
  onAutoSyncChange,
  onThemeChange,
}: SettingsPageProps) => {
  return (
    <div className="settings-page">
      <section className="panel">
        <div className="section-heading">
          <p className="eyebrow">設定</p>
          <h2>予約管理の設定</h2>
        </div>

        <p className="description">
          ここから通知や表示設定をカスタマイズできます。設定は自動的に保存されます。
        </p>

        <div className="settings-grid">
          <div className="settings-card">
            <h3>デフォルトのソート順</h3>
            <p className="card-copy">
              ダッシュボード表示で最初に適用されるソート順を選択します。
            </p>
            <select
              value={settings.defaultSortOrder}
              onChange={(event) =>
                onDefaultSortOrderChange(event.target.value as SortOrder)
              }
            >
              <option value="timeAsc">時間順（昇順）</option>
              <option value="timeDesc">時間順（降順）</option>
            </select>
          </div>

          <div className="settings-card">
            <h3>自動同期</h3>
            <p className="card-copy">
              変更を行うたびにAPIと同期するかどうかを切り替えます。
            </p>
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.autoSync}
                onChange={(event) => onAutoSyncChange(event.target.checked)}
              />
              <span>API同期を有効にする</span>
            </label>
          </div>

          <div className="settings-card">
            <h3>テーマ</h3>
            <p className="card-copy">
              ダッシュボードの配色をライト / ダークで切り替えます。
            </p>
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.theme === "dark"}
                onChange={(event) =>
                  onThemeChange(event.target.checked ? "dark" : "light")
                }
              />
              <span>ダークモードを有効にする</span>
            </label>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SettingsPage;
