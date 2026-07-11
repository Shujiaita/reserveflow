import { useEffect } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import { initialReservations } from "./data/reservations";
import { useReservations } from "./hooks/useReservations";
import { useAppSettings } from "./hooks/useAppSettings";
import type { Reservation, ReservationStatus } from "./types/reservation";
import DashboardPage from "./pages/DashboardPage";
import NewReservationPage from "./pages/NewReservationPage";
import InsightsPage from "./pages/InsightsPage";
import SettingsPage from "./pages/SettingsPage";
import NotFoundPage from "./pages/NotFoundPage";

const statusLabels: Record<ReservationStatus, string> = {
  pending: "未対応",
  confirmed: "確定",
  cancelled: "キャンセル",
};

function App() {
  const navigate = useNavigate();
  const { settings, setDefaultSortOrder, setAutoSync, setTheme } =
    useAppSettings();
  const {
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
  } = useReservations(
    initialReservations,
    settings.defaultSortOrder,
    settings.autoSync,
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = settings.theme;
    }
  }, [settings.theme]);

  const handleEdit = (reservation: Reservation) => {
    startEditing(reservation);
    navigate("/new");
  };

  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route
          index
          element={
            <DashboardPage
              summary={summary}
              query={query}
              statusFilter={statusFilter}
              sortOrder={sortOrder}
              filteredReservations={filteredReservations}
              statusLabels={statusLabels}
              loading={loading}
              error={error}
              setQuery={setQuery}
              setStatusFilter={setStatusFilter}
              setSortOrder={setSortOrder}
              updateStatus={updateStatus}
              deleteReservation={deleteReservation}
              startEditing={handleEdit}
            />
          }
        />
        <Route
          path="new"
          element={
            <NewReservationPage
              form={form}
              editMode={editingId !== null}
              loading={loading}
              error={error}
              notification={notification}
              onChange={handleFormChange}
              onSubmit={handleSubmit}
              onCancel={cancelEditing}
            />
          }
        />
        <Route path="insights" element={<InsightsPage summary={summary} />} />
        <Route
          path="settings"
          element={
            <SettingsPage
              settings={settings}
              onDefaultSortOrderChange={setDefaultSortOrder}
              onAutoSyncChange={setAutoSync}
              onThemeChange={setTheme}
            />
          }
        />
        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
