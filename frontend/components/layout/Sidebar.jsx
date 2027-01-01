"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: "▦",
  },
  {
    name: "Find Jobs",
    href: "/jobs",
    icon: "⌕",
  },
  {
    name: "Applications",
    href: "/applications",
    icon: "▤",
  },
  {
    name: "My Profile",
    href: "/profile",
    icon: "◉",
  },
  {
    name: "Settings",
    href: "/settings",
    icon: "⚙",
  },
  {
  name: "API Documentation",
  href: "/api-docs",
  icon: "⌘",
},
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="border-b border-gray-100 px-6 py-6">
        <h1 className="text-xl font-bold text-blue-600">
          SmartApply
        </h1>
        <p className="mt-1 text-xs text-gray-500">
          Job Application Assistant
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Menu
        </p>

        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-100 p-4">
        <p className="text-xs text-gray-500">
          Smart Job Apply
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Version 1.0.0
        </p>
      </div>
    </aside>
  );
}