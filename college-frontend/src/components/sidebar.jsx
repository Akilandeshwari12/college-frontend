
import React from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Building2
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Teachers", icon: GraduationCap },
    { name: "Courses", icon: BookOpen },
    { name: "Departments", icon: Building2 }
  ];

  return (
    <div className="sidebar">
      <h2 className="logo">College<span>Hub</span></h2>

      <p className="menu-title">MAIN MENU</p>

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.name}
            className={`menu-item ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => setActivePage(item.name)}
          >
            <Icon size={19} />
            <span>{item.name}</span>
          </div>
        );
      })}
    </div>
  );
}

export default Sidebar;
