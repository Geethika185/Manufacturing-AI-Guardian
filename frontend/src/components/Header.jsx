
import { Search, Bell, UserCircle } from "lucide-react";

function Header({ title }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1>{title || "Dashboard"}</h1>
        <p>Manufacturing AI Guardian</p>
      </div>

      <div className="header-actions">
        <button aria-label="Search">
          <Search size={20} />
        </button>

        <button aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="profile">
          <UserCircle size={28} />
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
