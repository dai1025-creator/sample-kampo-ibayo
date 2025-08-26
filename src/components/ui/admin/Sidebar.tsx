"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, CalendarDays, Users, Settings } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/", icon: <Home size={18} /> },
    { name: "Bookings", href: "/bookings", icon: <CalendarDays size={18} /> },
    { name: "Guest", href: "/guest", icon: <Users size={18} /> },
    { name: "Settings", href: "/settings", icon: <Settings size={18} /> },
  ];

  return (
    <div className="w-64 h-screen bg-gray-800 text-white flex flex-col">
      <div className="p-4 text-2xl font-bold">
        <span className="text-red-500">Kampo</span> Ibayo
      </div>
      <nav className="flex-1 px-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-2 px-4 py-2 rounded-md mb-1 ${
              pathname === item.href ? "bg-gray-700" : "hover:bg-gray-700"
            }`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-700">👤 Admin</div>
    </div>
  );
}
