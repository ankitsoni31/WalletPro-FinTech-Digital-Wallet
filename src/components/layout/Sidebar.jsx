import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Send,
  List,
  BarChart2,
  Settings,
  ChevronLeft,
  ChevronRight,
  Wallet,
  X,
} from "lucide-react";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/send", icon: Send, label: "Send Money" },
  { path: "/transactions", icon: List, label: "Transactions" },
  { path: "/analytics", icon: BarChart2, label: "Analytics" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-30
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          ${collapsed ? "lg:w-16" : "lg:w-64"}
          w-64 min-h-screen
          bg-gray-900 text-white flex flex-col
          transition-all duration-300
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-lg shrink-0">
              <Wallet size={20} />
            </div>
            {!collapsed && (
              <span className="font-bold text-lg tracking-wide">WalletPro</span>
            )}
          </div>
          {/* Mobile Close */}
          <button
            onClick={onMobileClose}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-1 p-3 flex-1">
          {navItems.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={onMobileClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 hover:bg-emerald-600 ${
                  isActive
                    ? "bg-emerald-600 text-white"
                    : "text-gray-400"
                }`
              }
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium">{label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Collapse Button — Desktop Only */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-9 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-1 shadow-md transition"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        {/* Bottom User */}
        <div className="border-t border-gray-700 p-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-sm font-bold shrink-0">
              A
            </div>
            {!collapsed && (
              <div>
                <p className="text-sm font-medium">Ankit</p>
                <p className="text-xs text-gray-400">Personal Account</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}