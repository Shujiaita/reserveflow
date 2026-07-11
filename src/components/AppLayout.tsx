import { Outlet } from "react-router-dom";
import ReservationHeader from "./ReservationHeader";

const AppLayout = () => {
  return (
    <div className="app-shell">
      <ReservationHeader />
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
