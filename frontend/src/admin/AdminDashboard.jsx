import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarDays, LogOut, Images, Car } from "lucide-react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const admin = JSON.parse(sessionStorage.getItem("admin") || "{}");

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          JAWAI SAFARI
          <span>ADMIN PANEL</span>
        </div>

        <nav>
          <NavLink to="/admin/dashboard" end>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/dashboard/bookings">
            <CalendarDays size={18} />
            Bookings
          </NavLink>

          <NavLink to="/admin/dashboard/safaris">
            <Car size={18} />
            Safari Packages
          </NavLink>

          <NavLink to="/admin/dashboard/gallery">
            <Images size={18} />
            Gallery
          </NavLink>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h2>Admin Dashboard</h2>
            <p>Manage your Jawai Safari business</p>
          </div>

          <div className="admin-user">
            <span>Welcome, {admin.name || "Admin"}</span>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
