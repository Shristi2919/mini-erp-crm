import { NavLink } from "react-router-dom";
import {
  FaUsers,
  FaBox,
  FaWarehouse,
  FaClipboardList,
  FaChartPie,
} from "react-icons/fa";

function Sidebar() {
  const menus = [
    { name: "Dashboard", path: "/dashboard", icon: <FaChartPie /> },
    { name: "Customers", path: "/customers", icon: <FaUsers /> },
    { name: "Products", path: "/products", icon: <FaBox /> },
    { name: "Inventory", path: "/inventory", icon: <FaWarehouse /> },
    { name: "Challans", path: "/challans", icon: <FaClipboardList /> },
  ];

  return (
    <aside className="fixed h-screen w-64 bg-slate-950 border-r border-slate-800">

      <div className="text-3xl font-bold text-center py-8 text-blue-400">
        ERP CRM
      </div>

      <nav className="px-4">

        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-4 rounded-xl mb-2 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-slate-800"
              }`
            }
          >
            {menu.icon}
            {menu.name}
          </NavLink>
        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;