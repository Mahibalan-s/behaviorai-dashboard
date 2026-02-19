import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Users, Sparkles, Settings, User } from "lucide-react";
import "../styles/Dashboard.css";

function Layout() {
  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          Behavior<span>AI</span>
        </div>

        <nav className="sidebar-menu">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/segments"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <Users size={18} />
            Segments
          </NavLink>

          <NavLink
            to="/copilot"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <Sparkles size={18} />
            AI Copilot
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <Settings size={18} />
            Settings
          </NavLink>

        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="dashboard-main">

        <div className="topbar">
          <div className="store-name">Urban Essentials Co.</div>

          <div className="topbar-right">
            <span>Last sync: 2 min ago</span>
            <div className="profile-circle">
              <User size={16} />
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default Layout;
