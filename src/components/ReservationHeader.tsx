import { NavLink } from "react-router-dom";

const ReservationHeader = () => {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">予約管理ダッシュボード</p>
        <div className="brand">ReserveFlow</div>
      </div>
      <nav className="nav-links">
        <NavLink to="/" end>
          ダッシュボード
        </NavLink>
        <NavLink to="/new">予約追加</NavLink>
        <NavLink to="/insights">分析</NavLink>
        <NavLink to="/settings">設定</NavLink>
      </nav>
    </header>
  );
};

export default ReservationHeader;
