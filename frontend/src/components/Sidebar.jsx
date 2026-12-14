
import {
  LayoutDashboard,
  Factory,
  Monitor,
  Brain,
  Bell,
  Settings
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Production Monitoring", icon: Factory },
  { name: "Machine Monitoring", icon: Monitor },
  { name: "AI Risk Prediction", icon: Brain },
  { name: "Alerts & Recommendations", icon: Bell },
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <h2>AI Guardian</h2>
      <p>Manufacturing Intelligence</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={
                activePage === item.name ? "active" : ""
              }
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={18} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <button className="settings-button">
        <Settings size={18} />
        Settings
      </button>
    </aside>
  );
}

export default Sidebar;
